'use strict';

const { describe, it, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const UNIT_DB = path.join(__dirname, '..', 'data', 'test_unit.db');
for (const suffix of ['', '-wal', '-shm']) {
  if (fs.existsSync(`${UNIT_DB}${suffix}`)) fs.unlinkSync(`${UNIT_DB}${suffix}`);
}
process.env.KS_DB_PATH = UNIT_DB;

const validators = require('../backend/validators');
const security = require('../backend/security');
const agronomy = require('../backend/agronomy-data');
const { generateAccurateSaathiReply } = require('../backend/saathi-ai');
const { db } = require('../backend/db');

after(() => {
  try {
    db.close();
    for (const suffix of ['', '-wal', '-shm']) {
      if (fs.existsSync(`${UNIT_DB}${suffix}`)) fs.unlinkSync(`${UNIT_DB}${suffix}`);
    }
  } catch {
    // Ignore Windows lock during teardown
  }
});

describe('Input Validators', () => {
  it('sanitizes control characters and truncates safely', () => {
    assert.equal(validators.cleanText('  hello\x00\nworld  ', 10), 'hello worl');
    assert.equal(validators.cleanText(null), '');
  });

  it('validates Indian 10-digit mobile numbers', () => {
    assert.equal(validators.isValidIndianMobile('+91 98765-43210'), '9876543210');
    assert.equal(validators.isValidIndianMobile('5123456789'), null);
    assert.equal(validators.isValidIndianMobile('98765'), null);
  });

  it('rejects weak or sequential PINs during registration', () => {
    assert.equal(validators.isWeakPin('1111'), true);
    assert.equal(validators.isWeakPin('1234'), true);
    assert.equal(validators.isWeakPin('6543'), true);
    assert.equal(validators.isWeakPin('4829'), false);

    const weak = validators.validateRegisterPayload({
      name: 'Ramesh',
      mobile: '9876543210',
      pin: '1234',
      confirmPin: '1234',
      language: 'en'
    });
    assert.equal(weak.ok, false);
    assert.ok(weak.errors.pin);

    const mismatch = validators.validateRegisterPayload({
      name: 'Ramesh',
      mobile: '9876543210',
      pin: '4829',
      confirmPin: '4820',
      language: 'en'
    });
    assert.equal(mismatch.ok, false);
    assert.ok(mismatch.errors.confirmPin);
  });

  it('validates farm profile, booking, hisab, and crop-check payloads', () => {
    const prof = validators.validateProfilePayload({
      name: 'Asha Devi',
      mobile: '9876543210',
      village: 'Nadia',
      landAcres: 2.5,
      crop: 'rice',
      language: 'bn'
    });
    assert.equal(prof.ok, true);

    const badBooking = validators.validateBookingPayload({
      farmerName: 'A',
      mobile: '123',
      centreId: 'invalid',
      crop: 'unknown',
      visitDate: '2020-01-01',
      slotTime: 'bad',
      quantityQuintals: 0
    });
    assert.equal(badBooking.ok, false);
    assert.ok(badBooking.errors.centreId);
    assert.ok(badBooking.errors.visitDate);

    const badHisab = validators.validateHisabPayload({ entryType: 'sale', item: 'Paddy', amount: -50 });
    assert.equal(badHisab.ok, false);

    const cropChk = validators.validateCropCheckPayload({ crop: 'rice', symptom: 'brown_spots', hasPhoto: true });
    assert.equal(cropChk.ok, true);
  });
});

describe('Cryptography, Sessions & Rate Limiting', () => {
  it('encrypts and decrypts fields with AES-256-GCM and rejects tampering', () => {
    const cipher = security.encryptField('Sensitive Farmer Name');
    assert.ok(cipher.startsWith('enc:v1:'));
    assert.equal(security.decryptField(cipher), 'Sensitive Farmer Name');
    const tampered = cipher.slice(0, -2) + (cipher.endsWith('aa') ? 'bb' : 'aa');
    assert.throws(() => security.decryptField(tampered));
  });

  it('signs and verifies session cookies and CSRF tokens in constant time', () => {
    const sid = '0123456789abcdef0123456789abcdef';
    const signed = security.signSessionId(sid);
    assert.equal(security.verifySignedSession(signed), sid);
    assert.equal(security.verifySignedSession(signed.replace('a', 'b')), null);

    const csrf = security.generateCsrfToken(sid);
    assert.equal(security.verifyCsrfToken(sid, csrf), true);
    assert.equal(security.verifyCsrfToken(sid, '0'.repeat(64)), false);
  });

  it('computes deterministic blind indexes and enforces rate limits', () => {
    assert.equal(security.blindIndex('9876543210'), security.blindIndex('9876543210'));
    assert.notEqual(security.blindIndex('9876543210'), security.blindIndex('9876543211'));
    const ip = 'test-ip-unit-1';
    for (let i = 0; i < 20; i++) {
      assert.equal(security.checkRateLimit(ip, 'auth').allowed, true);
    }
    assert.equal(security.checkRateLimit(ip, 'auth').allowed, false);
  });
});

describe('Agronomy Data & Multilingual Saathi AI', () => {
  it('provides 6-language crop names and checklists for every crop', () => {
    assert.ok(agronomy.CROPS.length >= 8);
    for (const crop of agronomy.CROPS) {
      for (const lang of ['en', 'hi', 'bn', 'mr', 'as', 'od']) {
        assert.ok(crop.names[lang], `Missing ${lang} name for ${crop.id}`);
      }
      const cl = agronomy.getChecklistForCrop(crop.id);
      assert.ok(cl.tasks.length >= 4);
    }
  });

  it('computes Haversine distances accurately', () => {
    const d = agronomy.haversineKm(23.471, 88.556, 23.471, 88.556);
    assert.equal(d, 0);
    const d2 = agronomy.haversineKm(22.5726, 88.3639, 23.471, 88.556);
    assert.ok(d2 > 80 && d2 < 120);
  });

  it('answers MSP, agronomy, weather, and booking queries accurately across languages', async () => {
    const mockContext = {
      profile: { crop: 'mustard', village: 'Nadia' },
      bookings: [{ token: 'KS-Z9001', centreName: 'Krishnagar Yard', visitDate: '2026-12-10', slotTime: '08:00 AM', quantityQuintals: 10, status: 'Booked' }],
      hisabSummary: { totalExpense: 5000, totalSale: 18000, netBalance: 13000 },
      weather: { current: { tempC: 25, windKmh: 9, humidity: 62 }, daily: { rainProb: [10, 75] }, advisory: { headline: 'Hold irrigation' } }
    };

    const mspRes = await generateAccurateSaathiReply({ question: 'MSP for 10 quintals mustard', lang: 'en', ...mockContext });
    assert.ok(mspRes.reply.includes('59,500'));

    const tokenRes = await generateAccurateSaathiReply({ question: 'What is my slot token?', lang: 'bn', ...mockContext });
    assert.ok(tokenRes.reply.includes('KS-Z9001'));
  });
});
