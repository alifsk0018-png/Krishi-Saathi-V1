'use strict';

/**
 * Farmer accounts & login sessions.
 * - Mobile numbers and names are AES-256-GCM encrypted; lookups use an HMAC blind index.
 * - PINs are never stored: only a salted scrypt hash (N=16384, r=8, p=1).
 * - 5 wrong PINs pause the account for 15 minutes.
 * - Only a SHA-256 hash of each session ID is stored, and sessions expire after 30 days.
 */

const crypto = require('node:crypto');
const { promisify } = require('node:util');
const { db } = require('./db');
const { encryptField, decryptField, blindIndex } = require('./security');

const scryptAsync = promisify(crypto.scrypt);
const SCRYPT_PARAMS = { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
const MAX_FAILED_ATTEMPTS = 5;
const LOCK_MINUTES = 15;
const SESSION_DAYS = 30;

db.exec(`
  CREATE TABLE IF NOT EXISTS accounts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    mobile_index TEXT NOT NULL UNIQUE,
    mobile_enc TEXT NOT NULL,
    name_enc TEXT NOT NULL,
    language TEXT NOT NULL DEFAULT 'en',
    pin_salt TEXT NOT NULL,
    pin_hash TEXT NOT NULL,
    failed_attempts INTEGER NOT NULL DEFAULT 0,
    locked_until INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    last_login_at TEXT
  );

  CREATE TABLE IF NOT EXISTS auth_sessions (
    session_hash TEXT PRIMARY KEY,
    account_id INTEGER NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
    created_at INTEGER NOT NULL,
    expires_at INTEGER NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_auth_sessions_expiry ON auth_sessions(expires_at);
`);

const stmts = {
  findByIndex: db.prepare('SELECT * FROM accounts WHERE mobile_index = ?'),
  findById: db.prepare('SELECT * FROM accounts WHERE id = ?'),
  insertAccount: db.prepare(`
    INSERT INTO accounts (mobile_index, mobile_enc, name_enc, language, pin_salt, pin_hash, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `),
  recordFailure: db.prepare('UPDATE accounts SET failed_attempts = ?, locked_until = ? WHERE id = ?'),
  recordSuccess: db.prepare('UPDATE accounts SET failed_attempts = 0, locked_until = 0, last_login_at = ? WHERE id = ?'),
  insertSession: db.prepare(`
    INSERT OR REPLACE INTO auth_sessions (session_hash, account_id, created_at, expires_at)
    VALUES (?, ?, ?, ?)
  `),
  getSession: db.prepare('SELECT account_id, expires_at FROM auth_sessions WHERE session_hash = ?'),
  deleteSession: db.prepare('DELETE FROM auth_sessions WHERE session_hash = ?'),
  purgeExpired: db.prepare('DELETE FROM auth_sessions WHERE expires_at < ?')
};

// Used to spend the same scrypt time for unknown numbers, so response timing does not reveal registered mobiles
const DUMMY_SALT = crypto.randomBytes(16).toString('hex');

function hashSessionId(sessionId) {
  return crypto.createHash('sha256').update(String(sessionId)).digest('hex');
}

async function derivePinHash(pin, saltHex) {
  const buf = await scryptAsync(String(pin), Buffer.from(saltHex, 'hex'), 64, SCRYPT_PARAMS);
  return buf.toString('hex');
}

function toPublicAccount(row) {
  return {
    id: row.id,
    name: decryptField(row.name_enc),
    mobile: decryptField(row.mobile_enc),
    language: row.language
  };
}

async function registerAccount({ name, mobile, pin, language }) {
  const mobileIndex = blindIndex(mobile);
  if (stmts.findByIndex.get(mobileIndex)) {
    return { ok: false, code: 'exists' };
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const pinHash = await derivePinHash(pin, salt);
  try {
    const res = stmts.insertAccount.run(
      mobileIndex,
      encryptField(mobile),
      encryptField(name),
      language,
      salt,
      pinHash,
      new Date().toISOString()
    );
    return { ok: true, account: toPublicAccount(stmts.findById.get(res.lastInsertRowid)) };
  } catch (err) {
    if (String(err.message).includes('UNIQUE')) {
      return { ok: false, code: 'exists' };
    }
    throw err;
  }
}

async function verifyLogin(mobile, pin) {
  const row = stmts.findByIndex.get(blindIndex(mobile));
  const now = Date.now();

  if (!row) {
    await derivePinHash(pin, DUMMY_SALT);
    return { ok: false, code: 'invalid' };
  }

  if (row.locked_until > now) {
    return { ok: false, code: 'locked', retryAfterMin: Math.ceil((row.locked_until - now) / 60000) };
  }

  const candidate = Buffer.from(await derivePinHash(pin, row.pin_salt), 'hex');
  const stored = Buffer.from(row.pin_hash, 'hex');
  const matches = candidate.length === stored.length && crypto.timingSafeEqual(candidate, stored);

  if (!matches) {
    const failures = row.failed_attempts + 1;
    const lockNow = failures >= MAX_FAILED_ATTEMPTS;
    stmts.recordFailure.run(lockNow ? 0 : failures, lockNow ? now + LOCK_MINUTES * 60000 : 0, row.id);
    return lockNow
      ? { ok: false, code: 'locked', retryAfterMin: LOCK_MINUTES }
      : { ok: false, code: 'invalid' };
  }

  stmts.recordSuccess.run(new Date().toISOString(), row.id);
  return { ok: true, account: toPublicAccount(row) };
}

function createAuthSession(sessionId, accountId) {
  const now = Date.now();
  stmts.purgeExpired.run(now);
  stmts.insertSession.run(hashSessionId(sessionId), accountId, now, now + SESSION_DAYS * 86400000);
}

function getAccountForSession(sessionId) {
  if (!sessionId) return null;
  const key = hashSessionId(sessionId);
  const session = stmts.getSession.get(key);
  if (!session) return null;
  if (session.expires_at < Date.now()) {
    stmts.deleteSession.run(key);
    return null;
  }
  const row = stmts.findById.get(session.account_id);
  return row ? toPublicAccount(row) : null;
}

function destroyAuthSession(sessionId) {
  if (sessionId) stmts.deleteSession.run(hashSessionId(sessionId));
}

module.exports = {
  MAX_FAILED_ATTEMPTS,
  LOCK_MINUTES,
  registerAccount,
  verifyLogin,
  createAuthSession,
  getAccountForSession,
  destroyAuthSession
};
