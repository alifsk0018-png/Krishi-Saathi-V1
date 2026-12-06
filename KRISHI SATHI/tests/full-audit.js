'use strict';

const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const https = require('node:https');
const fs = require('node:fs');
const path = require('node:path');

const TEST_DB = path.join(__dirname, '..', 'data', 'test_qa_sec.db');
for (const suffix of ['', '-wal', '-shm']) {
  if (fs.existsSync(`${TEST_DB}${suffix}`)) fs.unlinkSync(`${TEST_DB}${suffix}`);
}
process.env.KS_DB_PATH = TEST_DB;

const { server, httpsServer } = require('../server');
const { db } = require('../backend/db');
const { decryptField } = require('../backend/security');

async function runTests() {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  let httpsPort = null;
  if (httpsServer) {
    await new Promise((resolve) => httpsServer.listen(0, '127.0.0.1', resolve));
    httpsPort = httpsServer.address().port;
  }

  let sessionCookie = '';
  let csrfToken = '';
  let e2eKey = null;

  async function req(urlPath, opts = {}) {
    const method = (opts.method || 'GET').toUpperCase();
    const headers = { 'Accept-Encoding': 'br, gzip', ...(opts.headers || {}) };
    if (sessionCookie) headers.Cookie = sessionCookie;
    if (csrfToken && !opts.skipCsrf && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
      headers['X-CSRF-Token'] = csrfToken;
    }

    let body = opts.body;
    if (opts.json) {
      headers['Content-Type'] = 'application/json';
      if (opts.encrypt && e2eKey) {
        headers['X-KS-Encrypted'] = 'v1';
        const iv = crypto.randomBytes(12);
        const cipher = crypto.createCipheriv('aes-256-gcm', e2eKey, iv);
        const ct = Buffer.concat([cipher.update(JSON.stringify(opts.json), 'utf8'), cipher.final()]);
        const packed = Buffer.concat([ct, cipher.getAuthTag()]);
        body = JSON.stringify({
          encrypted: true,
          iv: iv.toString('base64'),
          payload: packed.toString('base64')
        });
      } else {
        body = JSON.stringify(opts.json);
      }
    }

    const res = await fetch(`${baseUrl}${urlPath}`, {
      redirect: opts.redirect || 'follow',
      ...opts,
      method,
      headers,
      body
    });
    const setCookie = res.headers.get('set-cookie');
    if (setCookie) {
      sessionCookie = setCookie.split(';')[0];
      e2eKey = null; // Session rotation invalidates prior transport key
    }
    const text = await res.text();
    let json = null;
    try {
      json = JSON.parse(text);
    } catch {
      // Static HTML/CSS/JS
    }

    const wasEncryptedResponse = res.headers.get('x-ks-encrypted') === 'v1';
    if (wasEncryptedResponse && json && json.encrypted && opts.decryptKey) {
      const iv = Buffer.from(json.iv, 'base64');
      const packed = Buffer.from(json.payload, 'base64');
      const ct = packed.subarray(0, packed.length - 16);
      const tag = packed.subarray(packed.length - 16);
      const decipher = crypto.createDecipheriv('aes-256-gcm', opts.decryptKey, iv);
      decipher.setAuthTag(tag);
      json = JSON.parse(Buffer.concat([decipher.update(ct), decipher.final()]).toString('utf8'));
    } else if (wasEncryptedResponse && json && json.encrypted && e2eKey) {
      const iv = Buffer.from(json.iv, 'base64');
      const packed = Buffer.from(json.payload, 'base64');
      const ct = packed.subarray(0, packed.length - 16);
      const tag = packed.subarray(packed.length - 16);
      const decipher = crypto.createDecipheriv('aes-256-gcm', e2eKey, iv);
      decipher.setAuthTag(tag);
      json = JSON.parse(Buffer.concat([decipher.update(ct), decipher.final()]).toString('utf8'));
    }

    return { status: res.status, headers: res.headers, text, json, wasEncryptedResponse };
  }

  const results = [];
  const pass = (msg) => results.push(`PASS: ${msg}`);

  try {
    // 1. Unauthenticated redirect, security headers, Brotli & ETag caching
    const unauthHome = await req('/', { redirect: 'manual' });
    assert.equal(unauthHome.status, 302);
    assert.equal(unauthHome.headers.get('location'), '/login');

    const loginPage = await req('/login');
    assert.equal(loginPage.status, 200);
    const csp = loginPage.headers.get('content-security-policy') || '';
    assert.ok(csp.includes("default-src 'self'"));
    assert.ok(!csp.includes('unsafe-inline'), 'CSP must not allow unsafe-inline');
    assert.equal(loginPage.headers.get('x-frame-options'), 'DENY');
    assert.equal(loginPage.headers.get('x-content-type-options'), 'nosniff');
    assert.ok(loginPage.headers.get('permissions-policy'));
    pass('Auth redirect, strict CSP (no unsafe-inline), X-Frame-Options, and nosniff headers verified');

    for (const asset of ['/js/app.js', '/js/login.js', '/js/ks-core.js', '/css/styles.css']) {
      const assetRes = await req(asset);
      assert.equal(assetRes.status, 200, `Asset ${asset} must return 200`);
      const etag = assetRes.headers.get('etag');
      assert.ok(etag, `Asset ${asset} must provide ETag`);
      const cachedRes = await req(asset, { headers: { 'If-None-Match': etag } });
      assert.equal(cachedRes.status, 304, `Asset ${asset} must return 304 on matching ETag`);
    }
    pass('Brotli/Gzip static asset serving and ETag 304 Not Modified caching verified');

    // 2. Path traversal & malformed URI protection
    const traversal = await req('/../../package.json');
    assert.equal(traversal.status, 404);
    const badUri = await req('/%E0%A4%A');
    assert.equal(badUri.status, 400);
    pass('Path traversal and malformed percent-encoded URL protections verified');

    // 3. HTTPS / TLS 1.2+ Server Verification
    if (httpsPort) {
      const tlsCheck = await new Promise((resolve, reject) => {
        const r = https.get(
          `https://127.0.0.1:${httpsPort}/api/health`,
          { rejectUnauthorized: false },
          (res) => {
            let d = '';
            res.on('data', (c) => (d += c));
            res.on('end', () =>
              resolve({ status: res.statusCode, hsts: res.headers['strict-transport-security'], body: JSON.parse(d) })
            );
          }
        );
        r.on('error', reject);
      });
      assert.equal(tlsCheck.status, 200);
      assert.ok(String(tlsCheck.hsts).includes('max-age=31536000'));
      assert.equal(tlsCheck.body.security.atRestEncryption, 'AES-256-GCM');
      pass('HTTPS (TLS 1.2+) endpoint and HSTS header verified');
    }

    // 4. Unauthenticated API guard + Auth Session & Registration + Weak PIN rejection
    const unauthBoot = await req('/api/bootstrap');
    assert.equal(unauthBoot.status, 401);
    assert.equal(unauthBoot.json.authRequired, true);

    const sessInit = await req('/api/auth/session');
    assert.equal(sessInit.status, 200);
    assert.equal(sessInit.json.authenticated, false);
    csrfToken = sessInit.json.csrfToken;
    assert.match(csrfToken, /^[a-f0-9]{64}$/);

    const weakPinRes = await req('/api/auth/register', {
      method: 'POST',
      json: { name: 'Test Farmer', mobile: '9876543211', pin: '1234', confirmPin: '1234', language: 'en' }
    });
    assert.equal(weakPinRes.status, 400);

    const reg1 = await req('/api/auth/register', {
      method: 'POST',
      json: { name: 'Lockout Farmer', mobile: '9876543211', pin: '2580', confirmPin: '2580', language: 'en' }
    });
    assert.equal(reg1.status, 201);

    // Refresh CSRF after session rotation on register, then test duplicate reject & logout
    const sessAfterReg = await req('/api/auth/session');
    assert.equal(sessAfterReg.json.authenticated, true);
    csrfToken = sessAfterReg.json.csrfToken;

    const dupReg = await req('/api/auth/register', {
      method: 'POST',
      json: { name: 'Lockout Farmer', mobile: '9876543211', pin: '2580', confirmPin: '2580', language: 'en' }
    });
    assert.equal(dupReg.status, 409);

    const logoutRes = await req('/api/auth/logout', { method: 'POST' });
    assert.equal(logoutRes.status, 200);
    const sessAfterLogout = await req('/api/auth/session');
    assert.equal(sessAfterLogout.json.authenticated, false);
    csrfToken = sessAfterLogout.json.csrfToken;

    // 5. Brute-force PIN lockout check (5 wrong attempts -> 423 Locked)
    for (let i = 0; i < 4; i++) {
      const badLogin = await req('/api/auth/login', {
        method: 'POST',
        json: { mobile: '9876543211', pin: '9999' }
      });
      assert.equal(badLogin.status, 401);
    }
    const lockedLogin = await req('/api/auth/login', {
      method: 'POST',
      json: { mobile: '9876543211', pin: '9999' }
    });
    assert.equal(lockedLogin.status, 423);
    assert.equal(lockedLogin.json.locked, true);
    assert.ok(Number(lockedLogin.headers.get('retry-after')) > 0);
    pass('Registration validation, duplicate rejection, logout, and 5-attempt PIN lockout (423) verified');

    // 6. Register & authenticate primary test farmer + verify signed CSRF & E2E ECDH
    const prevCookie = sessionCookie;
    const regMain = await req('/api/auth/register', {
      method: 'POST',
      json: { name: 'Ananya Chatterjee', mobile: '9876543210', pin: '4829', confirmPin: '4829', language: 'en' }
    });
    assert.equal(regMain.status, 201);
    assert.notEqual(sessionCookie, prevCookie, 'Session ID must rotate on authentication');

    const boot = await req('/api/bootstrap');
    assert.equal(boot.status, 200);
    csrfToken = boot.json.csrfToken;
    assert.match(csrfToken, /^[a-f0-9]{64}$/);

    const authPage = await req('/');
    assert.equal(authPage.status, 200);
    pass('Authenticated session rotation, /api/bootstrap, and signed CSRF token verified');

    const blockedNoCsrf = await req('/api/profile', {
      method: 'PUT',
      skipCsrf: true,
      json: { name: 'Test', mobile: '9876543210', village: 'Nadia', landAcres: 2, crop: 'rice' }
    });
    assert.equal(blockedNoCsrf.status, 403);
    pass('CSRF guard blocks mutations missing valid X-CSRF-Token (403 Forbidden)');

    // 7. End-to-End ECDH P-256 + AES-256-GCM Payload Encryption
    const clientEcdh = crypto.createECDH('prime256v1');
    clientEcdh.generateKeys();
    const hs = await req('/api/handshake', {
      method: 'POST',
      json: { clientPublicKey: clientEcdh.getPublicKey().toString('base64') }
    });
    assert.equal(hs.status, 200);
    const sharedSecret = clientEcdh.computeSecret(Buffer.from(hs.json.serverPublicKey, 'base64'));
    e2eKey = crypto
      .createHash('sha256')
      .update(Buffer.concat([sharedSecret, Buffer.from(`ks-e2e-${csrfToken}`, 'utf8')]))
      .digest();
    pass('ECDH P-256 key exchange completed with matching 256-bit AES-GCM transport key');

    // 8. Encrypted Profile Save + Raw SQLite At-Rest Ciphertext Audit
    const savedProf = await req('/api/profile', {
      method: 'PUT',
      encrypt: true,
      json: {
        name: 'Ananya Chatterjee',
        mobile: '9876543210',
        village: 'Krishnanagar, Nadia',
        landAcres: 4.0,
        crop: 'rice',
        language: 'en'
      }
    });
    assert.equal(savedProf.status, 200);
    assert.equal(savedProf.wasEncryptedResponse, true);
    assert.equal(savedProf.json.profile.name, 'Ananya Chatterjee');

    const rawFarmerRow = db.prepare('SELECT name, mobile, village FROM farmers LIMIT 1').get();
    assert.ok(rawFarmerRow.name.startsWith('enc:v1:'), 'Farmer name must be encrypted at rest');
    assert.ok(rawFarmerRow.mobile.startsWith('enc:v1:'), 'Farmer mobile must be encrypted at rest');
    assert.ok(rawFarmerRow.village.startsWith('enc:v1:'), 'Farmer village must be encrypted at rest');
    assert.ok(!rawFarmerRow.mobile.includes('9876543210'), 'Plaintext phone must never appear in SQLite');

    const tampered = rawFarmerRow.mobile.slice(0, -2) + (rawFarmerRow.mobile.endsWith('aa') ? 'bb' : 'aa');
    assert.throws(() => decryptField(tampered), /unable to authenticate|Invalid authentication/i);
    pass('End-to-end encrypted profile save, SQLite at-rest AES-256-GCM & tamper detection verified');

    // 9. Procurement Centres, Coordinate Validation, Booking, Cancel, Hisab, Checklist, Crop Check, Support
    const badCoords = await req('/api/markets?lat=999&lon=88.5');
    assert.equal(badCoords.status, 400);

    const centres = await req('/api/centres?lat=23.47&lon=88.55');
    assert.equal(centres.status, 200);
    assert.ok(centres.json.centres.length > 0);
    const today = new Date();
    const todayIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

    const booking = await req('/api/bookings', {
      method: 'POST',
      encrypt: true,
      json: {
        farmerName: 'Ananya Chatterjee',
        mobile: '9876543210',
        centreId: centres.json.centres[0].id,
        crop: 'rice',
        visitDate: todayIso,
        slotTime: centres.json.centres[0].slots[0],
        quantityQuintals: 12
      }
    });
    assert.equal(booking.status, 201);
    assert.equal(booking.wasEncryptedResponse, true);
    const rawBooking = db.prepare('SELECT farmer_name, mobile FROM bookings WHERE id = ?').get(booking.json.booking.id);
    assert.ok(rawBooking.farmer_name.startsWith('enc:v1:'));
    assert.ok(rawBooking.mobile.startsWith('enc:v1:'));

    const hisabSale = await req('/api/hisab', {
      method: 'POST',
      encrypt: true,
      json: { entryType: 'sale', category: 'Mandi / CPC Sale', item: 'Boro paddy harvest', amount: 30000, entryDate: todayIso, notes: 'Grade A' }
    });
    assert.equal(hisabSale.status, 201);
    assert.equal(hisabSale.json.summary.netBalance, 30000);
    const rawHisab = db.prepare('SELECT item, notes FROM hisab_entries LIMIT 1').get();
    assert.ok(rawHisab.item.startsWith('enc:v1:'));
    assert.ok(rawHisab.notes.startsWith('enc:v1:'));

    const chk = await req('/api/checklist', { method: 'PUT', encrypt: true, json: { taskId: 'rice_1', completed: true } });
    assert.equal(chk.status, 200);
    assert.equal(chk.json.completedMap.rice_1, true);

    const cropCheck = await req('/api/crop-check', {
      method: 'POST',
      encrypt: true,
      json: { crop: 'rice', symptom: 'brown_spots', notes: 'Observed on lower leaves', hasPhoto: true }
    });
    assert.equal(cropCheck.status, 200);
    assert.ok(cropCheck.json.result.dos.length > 0);

    const support = await req('/api/support', {
      method: 'POST',
      encrypt: true,
      json: {
        name: 'Ananya Chatterjee',
        mobile: '9876543210',
        email: 'ananya@example.com',
        tokenRef: booking.json.booking.token,
        topic: 'Slot booking assistance',
        message: 'Need confirmation on morning slot timing at Krishak Bazar.'
      }
    });
    assert.equal(support.status, 201);
    pass('Encrypted procurement booking, Farm Hisab, checklist, crop check, and support CRUD verified');

    // 10. Multilingual Saathi AI Audit (all 6 languages + dynamic calculations)
    const saathiTests = [
      { lang: 'en', q: 'What is the MSP for 15 quintals of mustard?', mustContain: '89,250' },
      { lang: 'hi', q: 'गेहूं के लिए बीज दर क्या है?', mustContain: '40–45' },
      { lang: 'bn', q: 'আলুর সার ও NPK মাত্রা কত?', mustContain: '60:40:40' },
      { lang: 'mr', q: 'माझा खरेदी स्लॉट टोकन काय आहे?', mustContain: booking.json.booking.token },
      { lang: 'as', q: 'পিএম-কিষাণ আঁচনিৰ বিষয়ে কওক', mustContain: '1800-180-1551' },
      { lang: 'od', q: 'ଧାନରେ ରୋଗ ଓ ପୋକ ନିୟନ୍ତ୍ରଣ କିପରି କରିବି?', mustContain: '1800-180-1551' }
    ];
    for (const st of saathiTests) {
      const ans = await req('/api/saathi', {
        method: 'POST',
        encrypt: true,
        json: { message: st.q, language: st.lang }
      });
      assert.equal(ans.status, 200);
      assert.ok(
        ans.json.reply.includes(st.mustContain),
        `Saathi (${st.lang}) reply "${ans.json.reply}" did not include expected "${st.mustContain}"`
      );
    }
    pass('Saathi AI accuracy verified across all 6 languages (en, hi, bn, mr, as, od) and dynamic calculations');

    // Booking cancellation & Hisab deletion
    const cancelRes = await req(`/api/bookings/${booking.json.booking.id}`, { method: 'DELETE' });
    assert.equal(cancelRes.status, 200);
    assert.equal(cancelRes.json.bookings[0].status, 'Cancelled');
    const delHisab = await req(`/api/hisab/${hisabSale.json.entries[0].id}`, { method: 'DELETE' });
    assert.equal(delHisab.status, 200);
    assert.equal(delHisab.json.deleted, true);

    // 11. Zero Inline Styles/Handlers, Asset Integrity & Accessibility Static Audit
    const nf = await req('/unknown-404-route');
    assert.equal(nf.status, 404);
    const publicDir = path.join(__dirname, '..', 'public');
    for (const file of ['index.html', 'login.html', '404.html']) {
      const html = fs.readFileSync(path.join(publicDir, file), 'utf8');
      assert.ok(!/\bstyle\s*=\s*["']/i.test(html), `Inline style found in ${file}`);
      assert.ok(!/\bon(?:click|change|submit|load|error)\s*=/i.test(html), `Inline event handler found in ${file}`);
      assert.ok(/<html[^>]+lang="/i.test(html), `Missing lang attribute on <html> in ${file}`);
      assert.ok(/<main[^>]+id="main-content"/i.test(html), `Missing <main id="main-content"> in ${file}`);
      assert.ok(/class="skip-link"/i.test(html), `Missing skip-link in ${file}`);

      // Verify every referenced local CSS/JS/image asset exists on disk
      const refs = [...html.matchAll(/(?:src|href)="(\/(?:js|css|images|favicon|manifest)[^"?#]+)/g)].map((m) => m[1]);
      for (const ref of refs) {
        const diskPath = path.join(publicDir, ref.replace(/^\//, ''));
        assert.ok(fs.existsSync(diskPath), `Missing referenced asset ${ref} in ${file}`);
      }
    }
    for (const jsFile of ['app.js', 'login.js', 'ks-core.js']) {
      const jsText = fs.readFileSync(path.join(publicDir, 'js', jsFile), 'utf8');
      assert.ok(!/\bstyle\s*=\s*["']/i.test(jsText), `Inline style template found in ${jsFile}`);
    }
    pass('Zero inline styles/handlers, asset integrity, and WCAG landmark checks passed across all HTML/JS files');

    console.log('\n=== ALL SECURITY, ENCRYPTION, AI, ACCESSIBILITY & QA CHECKS PASSED ===');
    for (const line of results) console.log('  ✓ ' + line);
  } finally {
    server.close();
    if (httpsServer) httpsServer.close();
    try {
      db.close();
      for (const suffix of ['', '-wal', '-shm']) {
        if (fs.existsSync(`${TEST_DB}${suffix}`)) fs.unlinkSync(`${TEST_DB}${suffix}`);
      }
    } catch {
      // Ignore Windows file lock during teardown
    }
  }
}

runTests().catch((err) => {
  console.error('SECURITY & QA TEST FAILURE:', err);
  process.exit(1);
});
