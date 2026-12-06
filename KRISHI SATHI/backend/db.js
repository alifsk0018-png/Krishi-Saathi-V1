'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');
const { CROPS } = require('./agronomy-data');
const { encryptField, decryptField } = require('./security');

const DATA_DIR = path.join(__dirname, '..', 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const DB_PATH = process.env.KS_DB_PATH || path.join(DATA_DIR, 'krishi_saathi.db');
const db = new DatabaseSync(DB_PATH);

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS farmers (
    session_id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    mobile TEXT NOT NULL,
    village TEXT NOT NULL,
    land_acres REAL NOT NULL,
    crop TEXT NOT NULL DEFAULT 'rice',
    language TEXT NOT NULL DEFAULT 'en',
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    token TEXT NOT NULL UNIQUE,
    session_id TEXT NOT NULL,
    farmer_name TEXT NOT NULL,
    mobile TEXT NOT NULL,
    centre_id TEXT NOT NULL,
    centre_name TEXT NOT NULL,
    crop TEXT NOT NULL,
    visit_date TEXT NOT NULL,
    slot_time TEXT NOT NULL,
    quantity_quintals REAL NOT NULL,
    estimated_value REAL NOT NULL,
    status TEXT NOT NULL DEFAULT 'Booked',
    created_at TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_bookings_session ON bookings(session_id);
  CREATE INDEX IF NOT EXISTS idx_bookings_centre_date ON bookings(centre_id, visit_date);

  CREATE TABLE IF NOT EXISTS hisab_entries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id TEXT NOT NULL,
    entry_type TEXT NOT NULL CHECK(entry_type IN ('expense', 'sale')),
    item TEXT NOT NULL,
    category TEXT NOT NULL,
    amount REAL NOT NULL,
    entry_date TEXT NOT NULL,
    notes TEXT DEFAULT '',
    created_at TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_hisab_session ON hisab_entries(session_id);

  CREATE TABLE IF NOT EXISTS checklist_progress (
    session_id TEXT NOT NULL,
    task_id TEXT NOT NULL,
    completed INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL,
    PRIMARY KEY (session_id, task_id)
  );

  CREATE TABLE IF NOT EXISTS support_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ref_code TEXT NOT NULL UNIQUE,
    session_id TEXT NOT NULL,
    name TEXT NOT NULL,
    mobile TEXT NOT NULL,
    email TEXT DEFAULT '',
    token_ref TEXT DEFAULT '',
    topic TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Open',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS crop_checks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id TEXT NOT NULL,
    crop TEXT NOT NULL,
    symptom TEXT NOT NULL,
    issue_title TEXT NOT NULL,
    has_photo INTEGER NOT NULL DEFAULT 0,
    notes TEXT DEFAULT '',
    created_at TEXT NOT NULL
  );
`);

const stmts = {
  getFarmer: db.prepare('SELECT * FROM farmers WHERE session_id = ?'),
  upsertFarmer: db.prepare(`
    INSERT INTO farmers (session_id, name, mobile, village, land_acres, crop, language, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(session_id) DO UPDATE SET
      name = excluded.name,
      mobile = excluded.mobile,
      village = excluded.village,
      land_acres = excluded.land_acres,
      crop = excluded.crop,
      language = excluded.language,
      updated_at = excluded.updated_at
  `),
  listBookings: db.prepare('SELECT * FROM bookings WHERE session_id = ? ORDER BY visit_date ASC, id DESC'),
  getBookingById: db.prepare('SELECT * FROM bookings WHERE id = ? AND session_id = ?'),
  countCentreDateBookings: db.prepare("SELECT COUNT(*) AS cnt FROM bookings WHERE centre_id = ? AND visit_date = ? AND status != 'Cancelled'"),
  insertBooking: db.prepare(`
    INSERT INTO bookings (
      token, session_id, farmer_name, mobile, centre_id, centre_name,
      crop, visit_date, slot_time, quantity_quintals, estimated_value, status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Booked', ?)
  `),
  updateBookingStatus: db.prepare('UPDATE bookings SET status = ? WHERE id = ? AND session_id = ?'),
  listHisab: db.prepare('SELECT * FROM hisab_entries WHERE session_id = ? ORDER BY entry_date DESC, id DESC LIMIT 100'),
  insertHisab: db.prepare(`
    INSERT INTO hisab_entries (session_id, entry_type, item, category, amount, entry_date, notes, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `),
  deleteHisab: db.prepare('DELETE FROM hisab_entries WHERE id = ? AND session_id = ?'),
  getChecklistProgress: db.prepare('SELECT task_id, completed FROM checklist_progress WHERE session_id = ?'),
  upsertChecklistTask: db.prepare(`
    INSERT INTO checklist_progress (session_id, task_id, completed, updated_at)
    VALUES (?, ?, ?, ?)
    ON CONFLICT(session_id, task_id) DO UPDATE SET
      completed = excluded.completed,
      updated_at = excluded.updated_at
  `),
  insertSupport: db.prepare(`
    INSERT INTO support_requests (ref_code, session_id, name, mobile, email, token_ref, topic, message, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Open', ?)
  `),
  listSupport: db.prepare('SELECT * FROM support_requests WHERE session_id = ? ORDER BY id DESC LIMIT 20'),
  insertCropCheck: db.prepare(`
    INSERT INTO crop_checks (session_id, crop, symptom, issue_title, has_photo, notes, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `),
  listCropChecks: db.prepare('SELECT * FROM crop_checks WHERE session_id = ? ORDER BY id DESC LIMIT 10')
};

function generateToken(prefix = 'KS') {
  const num = crypto.randomInt(1000, 9999);
  const alpha = String.fromCharCode(65 + crypto.randomInt(0, 26));
  return `${prefix}-${alpha}${num}`;
}

function getProfile(sessionId) {
  const row = stmts.getFarmer.get(sessionId);
  if (!row) return null;
  return {
    name: decryptField(row.name),
    mobile: decryptField(row.mobile),
    village: decryptField(row.village),
    landAcres: row.land_acres,
    crop: row.crop,
    language: row.language,
    updatedAt: row.updated_at
  };
}

function saveProfile(sessionId, data) {
  const now = new Date().toISOString();
  stmts.upsertFarmer.run(
    sessionId,
    encryptField(data.name),
    encryptField(data.mobile),
    encryptField(data.village),
    data.landAcres,
    data.crop,
    data.language,
    now
  );
  return getProfile(sessionId);
}

function getCentreBookedCount(centreId, visitDate) {
  const row = stmts.countCentreDateBookings.get(centreId, visitDate);
  return Number(row?.cnt || 0);
}

function createBooking(sessionId, data) {
  const cropInfo = CROPS.find((c) => c.id === data.crop) || CROPS[0];
  const unitRate = cropInfo.msp || cropInfo.baseMarketPrice;
  const estimatedValue = Math.round(unitRate * data.quantityQuintals);
  const now = new Date().toISOString();
  let token = generateToken('KS');
  for (let i = 0; i < 5; i++) {
    try {
      const res = stmts.insertBooking.run(
        token,
        sessionId,
        encryptField(data.farmerName),
        encryptField(data.mobile),
        data.centreId,
        data.centreName,
        data.crop,
        data.visitDate,
        data.slotTime,
        data.quantityQuintals,
        estimatedValue,
        now
      );
      return formatBooking(stmts.getBookingById.get(res.lastInsertRowid, sessionId));
    } catch (err) {
      if (String(err.message).includes('UNIQUE')) {
        token = generateToken('KS');
        continue;
      }
      throw err;
    }
  }
  throw new Error('Could not generate a unique booking token.');
}

function formatBooking(row) {
  if (!row) return null;
  return {
    id: row.id,
    token: row.token,
    farmerName: decryptField(row.farmer_name),
    mobile: decryptField(row.mobile),
    centreId: row.centre_id,
    centreName: row.centre_name,
    crop: row.crop,
    visitDate: row.visit_date,
    slotTime: row.slot_time,
    quantityQuintals: row.quantity_quintals,
    estimatedValue: row.estimated_value,
    status: row.status,
    createdAt: row.created_at
  };
}

function listBookings(sessionId) {
  return stmts.listBookings.all(sessionId).map(formatBooking);
}

function cancelBooking(sessionId, bookingId) {
  const existing = stmts.getBookingById.get(bookingId, sessionId);
  if (!existing) return null;
  stmts.updateBookingStatus.run('Cancelled', bookingId, sessionId);
  return formatBooking(stmts.getBookingById.get(bookingId, sessionId));
}

function listHisab(sessionId) {
  const entries = stmts.listHisab.all(sessionId).map((r) => ({
    id: r.id,
    entryType: r.entry_type,
    item: decryptField(r.item),
    category: r.category,
    amount: r.amount,
    entryDate: r.entry_date,
    notes: decryptField(r.notes),
    createdAt: r.created_at
  }));
  let totalExpense = 0;
  let totalSale = 0;
  for (const e of entries) {
    if (e.entryType === 'sale') totalSale += e.amount;
    else totalExpense += e.amount;
  }
  return {
    entries,
    summary: {
      totalExpense: Math.round(totalExpense * 100) / 100,
      totalSale: Math.round(totalSale * 100) / 100,
      netBalance: Math.round((totalSale - totalExpense) * 100) / 100
    }
  };
}

function addHisabEntry(sessionId, data) {
  const now = new Date().toISOString();
  stmts.insertHisab.run(
    sessionId,
    data.entryType,
    encryptField(data.item),
    data.category,
    data.amount,
    data.entryDate,
    encryptField(data.notes),
    now
  );
  return listHisab(sessionId);
}

function removeHisabEntry(sessionId, id) {
  const res = stmts.deleteHisab.run(id, sessionId);
  return { deleted: res.changes > 0, ...listHisab(sessionId) };
}

function getChecklistMap(sessionId) {
  const rows = stmts.getChecklistProgress.all(sessionId);
  const out = {};
  for (const r of rows) {
    out[r.task_id] = Boolean(r.completed);
  }
  return out;
}

function setChecklistTask(sessionId, taskId, completed) {
  const now = new Date().toISOString();
  stmts.upsertChecklistTask.run(sessionId, taskId, completed ? 1 : 0, now);
  return getChecklistMap(sessionId);
}

function createSupportRequest(sessionId, data) {
  const now = new Date().toISOString();
  const refCode = generateToken('SUP');
  stmts.insertSupport.run(
    refCode,
    sessionId,
    encryptField(data.name),
    encryptField(data.mobile),
    encryptField(data.email),
    data.tokenRef,
    data.topic,
    encryptField(data.message),
    now
  );
  return {
    refCode,
    status: 'Open',
    createdAt: now
  };
}

function listSupportRequests(sessionId) {
  return stmts.listSupport.all(sessionId).map((r) => ({
    id: r.id,
    refCode: r.ref_code,
    name: decryptField(r.name),
    mobile: decryptField(r.mobile),
    email: decryptField(r.email),
    tokenRef: r.token_ref,
    topic: r.topic,
    message: decryptField(r.message),
    status: r.status,
    createdAt: r.created_at
  }));
}

function recordCropCheck(sessionId, data, issueTitle) {
  const now = new Date().toISOString();
  stmts.insertCropCheck.run(
    sessionId,
    data.crop,
    data.symptom,
    issueTitle,
    data.hasPhoto ? 1 : 0,
    encryptField(data.notes || ''),
    now
  );
  return listCropChecks(sessionId);
}

function listCropChecks(sessionId) {
  return stmts.listCropChecks.all(sessionId).map((r) => ({
    id: r.id,
    crop: r.crop,
    symptom: r.symptom,
    issueTitle: r.issue_title,
    hasPhoto: Boolean(r.has_photo),
    notes: decryptField(r.notes),
    createdAt: r.created_at
  }));
}

module.exports = {
  db,
  DB_PATH,
  getProfile,
  saveProfile,
  getCentreBookedCount,
  createBooking,
  listBookings,
  cancelBooking,
  listHisab,
  addHisabEntry,
  removeHisabEntry,
  getChecklistMap,
  setChecklistTask,
  createSupportRequest,
  listSupportRequests,
  recordCropCheck,
  listCropChecks
};
