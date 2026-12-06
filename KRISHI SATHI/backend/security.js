'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const DATA_DIR = path.join(__dirname, '..', 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const KEY_FILE = path.join(DATA_DIR, '.master.key');

function loadOrCreateMasterKey() {
  if (process.env.KS_MASTER_KEY) {
    return crypto.scryptSync(process.env.KS_MASTER_KEY, 'krishi-saathi-master-salt-v1', 32);
  }
  if (fs.existsSync(KEY_FILE)) {
    const raw = fs.readFileSync(KEY_FILE, 'utf8').trim();
    if (/^[0-9a-f]{64}$/i.test(raw)) {
      return Buffer.from(raw, 'hex');
    }
  }
  const generated = crypto.randomBytes(32);
  fs.writeFileSync(KEY_FILE, generated.toString('hex'), { mode: 0o600 });
  return generated;
}

const MASTER_KEY = loadOrCreateMasterKey();
const COOKIE_KEY = crypto.hkdfSync
  ? Buffer.from(crypto.hkdfSync('sha256', MASTER_KEY, Buffer.from('ks-cookie-salt'), Buffer.from('session-hmac'), 32))
  : crypto.createHmac('sha256', MASTER_KEY).update('session-hmac').digest();
const CSRF_KEY = crypto.hkdfSync
  ? Buffer.from(crypto.hkdfSync('sha256', MASTER_KEY, Buffer.from('ks-csrf-salt'), Buffer.from('csrf-hmac'), 32))
  : crypto.createHmac('sha256', MASTER_KEY).update('csrf-hmac').digest();
const BLIND_INDEX_KEY = crypto.hkdfSync
  ? Buffer.from(crypto.hkdfSync('sha256', MASTER_KEY, Buffer.from('ks-blind-index-salt'), Buffer.from('lookup-hmac'), 32))
  : crypto.createHmac('sha256', MASTER_KEY).update('lookup-hmac').digest();

/**
 * Deterministic keyed lookup hash (blind index) so encrypted values such as
 * mobile numbers can be found without storing them in plain text.
 */
function blindIndex(value) {
  return crypto.createHmac('sha256', BLIND_INDEX_KEY).update(String(value || '')).digest('hex');
}

/* ==========================================================================
   AES-256-GCM Field Encryption at Rest
   ========================================================================== */
const ENC_PREFIX = 'enc:v1:';

function encryptField(plainText) {
  const str = plainText == null ? '' : String(plainText);
  if (!str) return '';
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', MASTER_KEY, iv);
  const encrypted = Buffer.concat([cipher.update(str, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${ENC_PREFIX}${iv.toString('hex')}:${tag.toString('hex')}:${encrypted.toString('hex')}`;
}

function decryptField(storedValue) {
  const str = storedValue == null ? '' : String(storedValue);
  if (!str) return '';
  if (!str.startsWith(ENC_PREFIX)) return str;
  const parts = str.slice(ENC_PREFIX.length).split(':');
  if (parts.length !== 3) {
    throw new Error('Malformed encrypted field.');
  }
  const iv = Buffer.from(parts[0], 'hex');
  const tag = Buffer.from(parts[1], 'hex');
  const ciphertext = Buffer.from(parts[2], 'hex');
  const decipher = crypto.createDecipheriv('aes-256-gcm', MASTER_KEY, iv);
  decipher.setAuthTag(tag);
  const decrypted = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
  return decrypted.toString('utf8');
}

/* ==========================================================================
   Signed Session Cookie & Timing-Safe CSRF Token
   ========================================================================== */
function signSessionId(sessionId) {
  const mac = crypto.createHmac('sha256', COOKIE_KEY).update(sessionId).digest('hex');
  return `${sessionId}.${mac}`;
}

function verifySignedSession(cookieVal) {
  if (!cookieVal || typeof cookieVal !== 'string') return null;
  const parts = cookieVal.split('.');
  if (parts.length !== 2) return null;
  const [sid, providedHex] = parts;
  if (!/^[a-f0-9]{32}$/i.test(sid) || !/^[a-f0-9]{64}$/i.test(providedHex)) return null;
  const expected = crypto.createHmac('sha256', COOKIE_KEY).update(sid).digest();
  const provided = Buffer.from(providedHex, 'hex');
  if (expected.length !== provided.length) return null;
  return crypto.timingSafeEqual(expected, provided) ? sid : null;
}

function generateCsrfToken(sessionId) {
  return crypto.createHmac('sha256', CSRF_KEY).update(sessionId).digest('hex');
}

function verifyCsrfToken(sessionId, providedToken) {
  if (!sessionId || !providedToken || typeof providedToken !== 'string') return false;
  if (!/^[a-f0-9]{64}$/i.test(providedToken)) return false;
  const expected = Buffer.from(generateCsrfToken(sessionId), 'hex');
  const provided = Buffer.from(providedToken, 'hex');
  if (expected.length !== provided.length) return false;
  return crypto.timingSafeEqual(expected, provided);
}

/* ==========================================================================
   End-to-End Application Transport Encryption (ECDH P-256 + AES-256-GCM)
   Works seamlessly with Web Crypto API (window.crypto.subtle)
   ========================================================================== */
const sessionTransportKeys = new Map();

function createTransportHandshake(sessionId, clientPublicKeyBase64) {
  const ecdh = crypto.createECDH('prime256v1');
  ecdh.generateKeys();
  const clientPub = Buffer.from(clientPublicKeyBase64, 'base64');
  const sharedSecret = ecdh.computeSecret(clientPub);

  // Derive 256-bit AES-GCM key via SHA-256 over sharedSecret + per-session CSRF token context
  const csrfContext = generateCsrfToken(sessionId);
  const derivedKey = crypto
    .createHash('sha256')
    .update(Buffer.concat([sharedSecret, Buffer.from(`ks-e2e-${csrfContext}`, 'utf8')]))
    .digest();

  sessionTransportKeys.set(sessionId, {
    key: derivedKey,
    createdAt: Date.now()
  });

  // Bound map size to prevent memory leaks
  if (sessionTransportKeys.size > 2000) {
    const oldestKey = sessionTransportKeys.keys().next().value;
    sessionTransportKeys.delete(oldestKey);
  }

  return {
    serverPublicKey: ecdh.getPublicKey().toString('base64'),
    algorithm: 'ECDH-P256-SHA256-AES256GCM'
  };
}

function dropTransportKey(sessionId) {
  sessionTransportKeys.delete(sessionId);
}

function getTransportKey(sessionId) {
  const entry = sessionTransportKeys.get(sessionId);
  if (!entry) return null;
  if (Date.now() - entry.createdAt > 12 * 60 * 60 * 1000) {
    sessionTransportKeys.delete(sessionId);
    return null;
  }
  return entry.key;
}

function decryptTransportEnvelope(sessionId, envelope) {
  const key = getTransportKey(sessionId);
  if (!key) {
    const err = new Error('Encrypted channel key expired. Please refresh handshake.');
    err.statusCode = 401;
    throw err;
  }
  const iv = Buffer.from(String(envelope?.iv || ''), 'base64');
  const packed = Buffer.from(String(envelope?.payload || ''), 'base64');
  if (iv.length !== 12 || packed.length < 16) {
    const err = new Error('Invalid encrypted payload envelope.');
    err.statusCode = 400;
    throw err;
  }
  const ciphertext = packed.subarray(0, packed.length - 16);
  const authTag = packed.subarray(packed.length - 16);
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(authTag);
  const clearBuf = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
  return JSON.parse(clearBuf.toString('utf8'));
}

function encryptTransportPayload(sessionId, payloadObj) {
  const key = getTransportKey(sessionId);
  if (!key) return null;
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const plaintext = Buffer.from(JSON.stringify(payloadObj), 'utf8');
  const ciphertext = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const authTag = cipher.getAuthTag();
  const packed = Buffer.concat([ciphertext, authTag]);
  return {
    encrypted: true,
    iv: iv.toString('base64'),
    payload: packed.toString('base64')
  };
}

/* ==========================================================================
   Sliding-Window Rate Limiter & Security Headers
   ========================================================================== */
const rateBuckets = new Map();

function checkRateLimit(ip, bucketType = 'read') {
  const now = Date.now();
  const windowMs = 60 * 1000;
  const limit = bucketType === 'auth' ? 20 : bucketType === 'write' ? 45 : 180;
  const key = `${ip}:${bucketType}`;

  let hits = rateBuckets.get(key);
  if (!hits) {
    hits = [];
    rateBuckets.set(key, hits);
  }
  while (hits.length > 0 && now - hits[0] > windowMs) {
    hits.shift();
  }
  if (hits.length >= limit) {
    return { allowed: false, retryAfterSec: Math.ceil((windowMs - (now - hits[0])) / 1000) };
  }
  hits.push(now);

  if (rateBuckets.size > 5000) {
    for (const [k, arr] of rateBuckets.entries()) {
      if (arr.length === 0 || now - arr[arr.length - 1] > windowMs) {
        rateBuckets.delete(k);
      }
    }
  }
  return { allowed: true, remaining: limit - hits.length };
}

function applySecurityHeaders(res, isHttps = false) {
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data: blob:; connect-src 'self'; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"
  );
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(self), microphone=(self), geolocation=(self), payment=(), usb=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  if (isHttps) {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }
}

module.exports = {
  ENC_PREFIX,
  encryptField,
  decryptField,
  blindIndex,
  signSessionId,
  verifySignedSession,
  generateCsrfToken,
  verifyCsrfToken,
  createTransportHandshake,
  getTransportKey,
  dropTransportKey,
  decryptTransportEnvelope,
  encryptTransportPayload,
  checkRateLimit,
  applySecurityHeaders
};
