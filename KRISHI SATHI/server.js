'use strict';

const http = require('node:http');
const https = require('node:https');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const zlib = require('node:zlib');
const { URL } = require('node:url');

const {
  CROPS,
  DISTRICTS,
  PROCUREMENT_CENTRES,
  WB_MARKETS,
  SYMPTOM_GUIDE,
  getChecklistForCrop,
  haversineKm
} = require('./backend/agronomy-data');

const {
  VALID_CROPS,
  cleanText,
  todayIsoDate,
  validateProfilePayload,
  validateBookingPayload,
  validateHisabPayload,
  validateSupportPayload,
  validateCropCheckPayload,
  validateRegisterPayload,
  validateLoginPayload
} = require('./backend/validators');

const {
  signSessionId,
  verifySignedSession,
  generateCsrfToken,
  verifyCsrfToken,
  createTransportHandshake,
  decryptTransportEnvelope,
  encryptTransportPayload,
  dropTransportKey,
  checkRateLimit,
  applySecurityHeaders
} = require('./backend/security');

const { generateAccurateSaathiReply } = require('./backend/saathi-ai');
const dbStore = require('./backend/db');
const auth = require('./backend/auth');

const PUBLIC_DIR = path.join(__dirname, 'public');
const PORT = Number(process.env.PORT || 3000);
const HTTPS_PORT = Number(process.env.HTTPS_PORT || 3443);
const HOST = process.env.HOST || (process.env.PORT ? '0.0.0.0' : '127.0.0.1');

const APP_ROUTES = new Set([
  '/',
  '/index.html',
  '/procurement',
  '/markets',
  '/weather',
  '/crop-care',
  '/hisab',
  '/saathi',
  '/profile',
  '/help'
]);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

const weatherCache = new Map();
const staticAssetCache = new Map();

function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader) return out;
  for (const pair of cookieHeader.split(';')) {
    const idx = pair.indexOf('=');
    if (idx === -1) continue;
    const key = pair.slice(0, idx).trim();
    const val = pair.slice(idx + 1).trim();
    try {
      out[key] = decodeURIComponent(val);
    } catch {
      out[key] = val;
    }
  }
  return out;
}

const SESSION_COOKIE_MAX_AGE = 60 * 60 * 24 * 180;

function issueNewSession(res, isHttps = false) {
  const sid = crypto.randomBytes(16).toString('hex');
  const secureAttr = isHttps ? '; Secure' : '';
  res.setHeader(
    'Set-Cookie',
    `ks_session=${encodeURIComponent(signSessionId(sid))}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${SESSION_COOKIE_MAX_AGE}${secureAttr}`
  );
  return sid;
}

function ensureSignedSession(req, res, isHttps = false) {
  const cookies = parseCookies(req.headers.cookie);
  return verifySignedSession(cookies.ks_session) || issueNewSession(res, isHttps);
}

function startAuthenticatedSession(res, previousSessionId, accountId, isHttps) {
  // Rotate the session identifier on every login to prevent session fixation
  auth.destroyAuthSession(previousSessionId);
  const freshSessionId = issueNewSession(res, isHttps);
  auth.createAuthSession(freshSessionId, accountId);
  return freshSessionId;
}

function redirectTo(res, location) {
  res.writeHead(302, { Location: location, 'Cache-Control': 'no-store' });
  res.end();
}

function compressBuffer(buf, acceptEncoding) {
  if (buf.length <= 512) return { encoding: null, data: buf };
  if (acceptEncoding.includes('br')) {
    return {
      encoding: 'br',
      data: zlib.brotliCompressSync(buf, {
        params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 }
      })
    };
  }
  if (acceptEncoding.includes('gzip')) {
    return { encoding: 'gzip', data: zlib.gzipSync(buf, { level: 6 }) };
  }
  return { encoding: null, data: buf };
}

function sendJson(req, res, statusCode, payload, sessionId = null) {
  let finalObj = payload;
  if (
    sessionId &&
    req.headers['x-ks-encrypted'] === 'v1' &&
    req.url !== '/api/handshake' &&
    statusCode < 500
  ) {
    const enc = encryptTransportPayload(sessionId, payload);
    if (enc) {
      finalObj = enc;
      res.setHeader('X-KS-Encrypted', 'v1');
    }
  }

  const rawBuf = Buffer.from(JSON.stringify(finalObj));
  const acceptEnc = String(req.headers['accept-encoding'] || '');
  const { encoding, data } = compressBuffer(rawBuf, acceptEnc);

  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (encoding) {
    res.setHeader('Content-Encoding', encoding);
    res.setHeader('Vary', 'Accept-Encoding');
  }
  res.setHeader('Content-Length', data.length);
  res.writeHead(statusCode);
  res.end(data);
}

function readJsonBody(req, sessionId, maxBytes = 256 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(Object.assign(new Error('Request payload exceeds maximum allowed size.'), { statusCode: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      let parsed;
      try {
        parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
      } catch {
        reject(Object.assign(new Error('Invalid JSON request body.'), { statusCode: 400 }));
        return;
      }

      if (req.headers['x-ks-encrypted'] === 'v1' && parsed && parsed.encrypted) {
        try {
          const decrypted = decryptTransportEnvelope(sessionId, parsed);
          resolve(decrypted && typeof decrypted === 'object' ? decrypted : {});
        } catch (err) {
          reject(err);
        }
        return;
      }

      resolve(parsed && typeof parsed === 'object' ? parsed : {});
    });
    req.on('error', reject);
  });
}

function buildUpcomingSchedule() {
  const days = [];
  const base = new Date();
  for (let i = 0; i < 6 && days.length < 5; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    if (d.getDay() === 0) continue; // Closed Sundays
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const label = d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    days.push({
      date: iso,
      label,
      hours: '08:00 AM – 04:30 PM',
      crops: 'Paddy, Wheat, Raw Jute, Mustard, Lentil',
      status: 'Open for booking'
    });
  }
  return days;
}

function getCentresResponse(lat, lon, dateStr) {
  const targetDate = /^\d{4}-\d{2}-\d{2}$/.test(dateStr || '') ? dateStr : todayIsoDate();
  const hasCoords = Number.isFinite(lat) && Number.isFinite(lon);

  const list = PROCUREMENT_CENTRES.map((c) => {
    const bookedCount = dbStore.getCentreBookedCount(c.id, targetDate);
    const remainingSlots = Math.max(0, c.dailySlotCapacity - bookedCount);
    const distanceKm = hasCoords
      ? Math.round(haversineKm(lat, lon, c.lat, c.lon) * 10) / 10
      : null;

    return {
      ...c,
      date: targetDate,
      bookedCount,
      remainingSlots,
      status: remainingSlots > 10 ? 'Slots available' : remainingSlots > 0 ? 'Limited slots' : 'Full for date',
      distanceKm
    };
  });

  if (hasCoords) {
    list.sort((a, b) => a.distanceKm - b.distanceKm);
  }
  return {
    date: targetDate,
    centres: list,
    schedule: buildUpcomingSchedule()
  };
}

function getMarketsResponse(cropId, lat, lon) {
  const crop = CROPS.find((c) => c.id === cropId) || CROPS[0];
  const hasCoords = Number.isFinite(lat) && Number.isFinite(lon);

  const markets = WB_MARKETS.map((m) => {
    const distanceKm = hasCoords
      ? Math.round(haversineKm(lat, lon, m.lat, m.lon) * 10) / 10
      : null;
    const modalPrice = Math.round((crop.baseMarketPrice * m.offsetFactor) / 5) * 5;
    return {
      id: m.id,
      name: m.name,
      district: m.district,
      marketType: m.type,
      distanceKm,
      modalPrice
    };
  });

  if (hasCoords) {
    markets.sort((a, b) => a.distanceKm - b.distanceKm);
  }

  const subset = markets.slice(0, 6);
  const highestPrice = Math.max(...subset.map((x) => x.modalPrice));
  for (const item of subset) {
    item.isHighest = item.modalPrice === highestPrice;
  }

  return {
    crop: {
      id: crop.id,
      names: crop.names,
      msp: crop.msp,
      priceType: crop.priceType,
      season: crop.season,
      moistureLimit: crop.moistureLimit
    },
    unit: 'INR / quintal',
    sourceNote:
      'Market yard names are official West Bengal e-NAM / Krishak Bazar yards. Modal prices shown are indicative reference benchmarks; confirm the day’s auction rate at the yard or e-NAM portal before dispatch.',
    markets: subset
  };
}

function buildFarmWeatherAdvice(current, daily) {
  const rainChance = Number(daily.rainProb?.[0] || 0);
  const tomorrowRain = Number(daily.rainProb?.[1] || 0);
  const wind = Number(current.windKmh || 0);
  const humidity = Number(current.humidity || 0);

  const tips = [];
  let headline = 'Field conditions are steady for routine farm work';
  let tone = 'good';

  if (rainChance >= 60 || tomorrowRain >= 65) {
    headline = 'Hold irrigation — rain is likely in the next 24 hours';
    tone = 'caution';
    tips.push('Delay canal or pump irrigation today and keep plot drainage channels clear.');
    tips.push('Postpone foliar fertiliser or pesticide sprays so rain does not wash them off.');
  } else {
    tips.push('No heavy rain signal in the next 24 hours; irrigate based on root-zone soil moisture.');
  }

  if (wind >= 18) {
    if (tone === 'good') tone = 'caution';
    tips.push('Afternoon wind is moderate to strong — avoid pesticide spraying during windy hours to prevent drift.');
  } else {
    tips.push('Light wind conditions are suitable for early-morning or late-afternoon foliar operations if needed.');
  }

  if (humidity >= 80) {
    tips.push('High humidity (>80%) favours fungal leaf spots and blight; scout lower leaves during morning rounds.');
  }

  return { headline, tone, tips };
}

function seasonalFallbackWeather(lat, lon, locationName) {
  const now = new Date();
  const month = now.getMonth();
  let baseHigh = 28;
  let baseLow = 16;
  let humidity = 62;
  let rainProb = 10;
  let code = 1;
  if (month >= 5 && month <= 8) {
    baseHigh = 33; baseLow = 26; humidity = 84; rainProb = 65; code = 61;
  } else if (month >= 2 && month <= 4) {
    baseHigh = 35; baseLow = 23; humidity = 55; rainProb = 20; code = 2;
  } else if (month === 10 || month === 11 || month === 0 || month === 1) {
    baseHigh = 26; baseLow = 14; humidity = 58; rainProb = 8; code = 1;
  }

  const dates = [];
  const hi = [];
  const lo = [];
  const codes = [];
  const rainProbs = [];
  for (let i = 0; i < 5; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    dates.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
    hi.push(baseHigh + ((i % 3) - 1));
    lo.push(baseLow + (i % 2));
    codes.push(i === 2 && rainProb > 40 ? 80 : code);
    rainProbs.push(Math.min(90, Math.max(5, rainProb + (i === 1 ? 10 : -5 * (i % 2)))));
  }

  const current = {
    tempC: baseHigh - 2,
    feelsLikeC: baseHigh - 2,
    humidity,
    windKmh: 11,
    weatherCode: code
  };
  const daily = { time: dates, maxTemp: hi, minTemp: lo, weatherCode: codes, rainProb: rainProbs };
  return {
    source: 'seasonal_estimate',
    sourceLabel: 'Regional seasonal weather estimate (offline fallback — live Open-Meteo feed unreachable)',
    location: { name: locationName || 'Nadia, West Bengal', lat, lon },
    updatedAt: now.toISOString(),
    current,
    daily,
    advisory: buildFarmWeatherAdvice(current, daily)
  };
}

async function fetchWeather(lat, lon, locationName) {
  const safeLat = Number.isFinite(lat) ? Math.max(-90, Math.min(90, lat)) : 23.471;
  const safeLon = Number.isFinite(lon) ? Math.max(-180, Math.min(180, lon)) : 88.556;
  const key = `${safeLat.toFixed(2)},${safeLon.toFixed(2)}`;
  const cached = weatherCache.get(key);
  if (cached && Date.now() - cached.ts < 5 * 60 * 1000) {
    return { ...cached.payload, location: { ...cached.payload.location, name: locationName || cached.payload.location.name } };
  }

  const apiUrl =
    `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(safeLat)}` +
    `&longitude=${encodeURIComponent(safeLon)}` +
    `&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max` +
    `&forecast_days=5&timezone=auto`;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const resp = await fetch(apiUrl, { signal: controller.signal, headers: { Accept: 'application/json' } });
    clearTimeout(timer);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    const current = {
      tempC: Math.round(Number(data.current?.temperature_2m ?? 26)),
      feelsLikeC: Math.round(Number(data.current?.apparent_temperature ?? 26)),
      humidity: Math.round(Number(data.current?.relative_humidity_2m ?? 60)),
      windKmh: Math.round(Number(data.current?.wind_speed_10m ?? 10)),
      weatherCode: Number(data.current?.weather_code ?? 1)
    };
    const daily = {
      time: (data.daily?.time || []).slice(0, 5),
      maxTemp: (data.daily?.temperature_2m_max || []).slice(0, 5).map((n) => Math.round(Number(n))),
      minTemp: (data.daily?.temperature_2m_min || []).slice(0, 5).map((n) => Math.round(Number(n))),
      weatherCode: (data.daily?.weather_code || []).slice(0, 5).map(Number),
      rainProb: (data.daily?.precipitation_probability_max || []).slice(0, 5).map((n) => Math.round(Number(n || 0)))
    };
    const payload = {
      source: 'open_meteo_live',
      sourceLabel: 'Live forecast via Open-Meteo',
      location: { name: locationName || 'Selected Farm Location', lat: safeLat, lon: safeLon },
      updatedAt: new Date().toISOString(),
      current,
      daily,
      advisory: buildFarmWeatherAdvice(current, daily)
    };
    weatherCache.set(key, { ts: Date.now(), payload });
    if (weatherCache.size > 500) {
      const oldestKey = weatherCache.keys().next().value;
      weatherCache.delete(oldestKey);
    }
    return payload;
  } catch {
    return seasonalFallbackWeather(safeLat, safeLon, locationName);
  }
}

function getCachedStaticAsset(filePath) {
  const stat = fs.statSync(filePath);
  const cached = staticAssetCache.get(filePath);
  if (cached && cached.mtimeMs === stat.mtimeMs) {
    return cached;
  }

  const raw = fs.readFileSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const compressible = ['.html', '.css', '.js', '.svg', '.json', '.webmanifest'].includes(ext);
  const etag = `"${crypto.createHash('sha1').update(raw).digest('hex').slice(0, 20)}"`;

  const entry = {
    mtimeMs: stat.mtimeMs,
    ext,
    etag,
    raw,
    br: compressible && raw.length > 512
      ? zlib.brotliCompressSync(raw, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 6 } })
      : null,
    gzip: compressible && raw.length > 512
      ? zlib.gzipSync(raw, { level: 6 })
      : null
  };
  staticAssetCache.set(filePath, entry);
  return entry;
}

function serveStaticFile(req, res, filePath, statusCode = 200) {
  try {
    if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
      const nfPath = path.join(PUBLIC_DIR, '404.html');
      const nfEntry = getCachedStaticAsset(nfPath);
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Content-Length', nfEntry.raw.length);
      res.writeHead(404);
      res.end(nfEntry.raw);
      return;
    }

    const entry = getCachedStaticAsset(filePath);
    const contentType = MIME_TYPES[entry.ext] || 'application/octet-stream';
    const isImmutable = ['.svg', '.png', '.webp', '.jpg', '.jpeg', '.ico'].includes(entry.ext);
    const cacheHeader = statusCode === 404 || entry.ext === '.html'
      ? 'no-cache'
      : isImmutable
        ? 'public, max-age=604800, stale-while-revalidate=86400'
        : 'public, no-cache';

    if (statusCode === 200 && req.headers['if-none-match'] === entry.etag) {
      res.setHeader('ETag', entry.etag);
      res.setHeader('Cache-Control', cacheHeader);
      res.writeHead(304);
      res.end();
      return;
    }

    const acceptEnc = String(req.headers['accept-encoding'] || '');
    let outBuf = entry.raw;
    if (entry.br && acceptEnc.includes('br')) {
      outBuf = entry.br;
      res.setHeader('Content-Encoding', 'br');
      res.setHeader('Vary', 'Accept-Encoding');
    } else if (entry.gzip && acceptEnc.includes('gzip')) {
      outBuf = entry.gzip;
      res.setHeader('Content-Encoding', 'gzip');
      res.setHeader('Vary', 'Accept-Encoding');
    }

    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', cacheHeader);
    res.setHeader('ETag', entry.etag);
    res.setHeader('Content-Length', outBuf.length);
    res.writeHead(statusCode);
    res.end(outBuf);
  } catch {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Internal Server Error');
  }
}

function parseOptionalCoords(urlObj, defaultLat = NaN, defaultLon = NaN) {
  const hasLat = urlObj.searchParams.has('lat');
  const hasLon = urlObj.searchParams.has('lon');
  if (!hasLat && !hasLon) return { ok: true, lat: defaultLat, lon: defaultLon };
  const lat = hasLat ? Number(urlObj.searchParams.get('lat')) : defaultLat;
  const lon = hasLon ? Number(urlObj.searchParams.get('lon')) : defaultLon;
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
    return { ok: false };
  }
  return { ok: true, lat, lon };
}

async function handleApi(req, res, urlObj, sessionId, account, isHttps) {
  const pathname = urlObj.pathname;
  const method = req.method || 'GET';
  const isMutation = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(method);

  const clientIp = req.socket?.remoteAddress || '127.0.0.1';
  const isAuthAttempt = method === 'POST' && (pathname === '/api/auth/login' || pathname === '/api/auth/register');
  const rate = checkRateLimit(clientIp, isAuthAttempt ? 'auth' : isMutation ? 'write' : 'read');
  if (!rate.allowed) {
    res.setHeader('Retry-After', String(rate.retryAfterSec));
    return sendJson(req, res, 429, { error: 'Too many requests. Please wait a moment and try again.' }, sessionId);
  }

  // Enforce timing-safe CSRF token verification on all state-changing API requests
  if (isMutation) {
    const providedCsrf = req.headers['x-csrf-token'];
    if (!verifyCsrfToken(sessionId, providedCsrf)) {
      return sendJson(req, res, 403, { error: 'Security token invalid or missing. Please reload the page.' }, sessionId);
    }
  }

  if (pathname === '/api/health' && method === 'GET') {
    return sendJson(req, res, 200, {
      status: 'ok',
      security: {
        atRestEncryption: 'AES-256-GCM',
        transportEncryption: 'ECDH-P256 + AES-256-GCM',
        sessionIntegrity: 'HMAC-SHA256 HttpOnly SameSite=Strict + session rotation on login',
        csrfProtection: 'Active'
      },
      timestamp: new Date().toISOString()
    });
  }

  if (pathname === '/api/handshake' && method === 'POST') {
    const body = await readJsonBody(req, sessionId, 16 * 1024);
    const clientPub = cleanText(body?.clientPublicKey, 400);
    if (!clientPub) {
      return sendJson(req, res, 400, { error: 'Missing client ECDH public key.' });
    }
    try {
      const hs = createTransportHandshake(sessionId, clientPub);
      return sendJson(req, res, 200, hs);
    } catch {
      return sendJson(req, res, 400, { error: 'Invalid ECDH key format.' });
    }
  }

  if (pathname === '/api/auth/session' && method === 'GET') {
    return sendJson(req, res, 200, {
      authenticated: Boolean(account),
      csrfToken: generateCsrfToken(sessionId),
      account: account ? { name: account.name, language: account.language } : null
    });
  }

  if (pathname === '/api/auth/register' && method === 'POST') {
    const body = await readJsonBody(req, sessionId, 16 * 1024);
    const check = validateRegisterPayload(body);
    if (!check.ok) {
      return sendJson(req, res, 400, { error: 'Please fix the highlighted details.', fields: check.errors }, sessionId);
    }
    const created = await auth.registerAccount(check.data);
    if (!created.ok) {
      return sendJson(req, res, 409, { error: 'An account with this mobile number already exists. Please log in.' }, sessionId);
    }
    startAuthenticatedSession(res, sessionId, created.account.id, isHttps);
    sendJson(
      req,
      res,
      201,
      {
        message: 'Account created.',
        redirect: '/',
        account: { name: created.account.name, language: created.account.language }
      },
      sessionId
    );
    dropTransportKey(sessionId);
    return;
  }

  if (pathname === '/api/auth/login' && method === 'POST') {
    const body = await readJsonBody(req, sessionId, 16 * 1024);
    const check = validateLoginPayload(body);
    if (!check.ok) {
      return sendJson(req, res, 400, { error: 'Please fix the highlighted details.', fields: check.errors }, sessionId);
    }
    const result = await auth.verifyLogin(check.data.mobile, check.data.pin);
    if (!result.ok) {
      if (result.code === 'locked') {
        res.setHeader('Retry-After', String(result.retryAfterMin * 60));
        return sendJson(
          req,
          res,
          423,
          { error: `Too many wrong attempts. Please try again in ${result.retryAfterMin} minutes.`, locked: true },
          sessionId
        );
      }
      return sendJson(req, res, 401, { error: 'Mobile number or PIN is incorrect.' }, sessionId);
    }
    startAuthenticatedSession(res, sessionId, result.account.id, isHttps);
    sendJson(
      req,
      res,
      200,
      {
        message: 'Logged in.',
        redirect: '/',
        account: { name: result.account.name, language: result.account.language }
      },
      sessionId
    );
    dropTransportKey(sessionId);
    return;
  }

  if (pathname === '/api/auth/logout' && method === 'POST') {
    auth.destroyAuthSession(sessionId);
    dropTransportKey(sessionId);
    issueNewSession(res, isHttps);
    return sendJson(req, res, 200, { message: 'Logged out.', redirect: '/login' });
  }

  // Everything below belongs to a logged-in farmer
  if (!account) {
    return sendJson(req, res, 401, { error: 'Please log in to continue.', authRequired: true });
  }
  const ownerId = `acct:${account.id}`;

  if (pathname === '/api/bootstrap' && method === 'GET') {
    const profile = dbStore.getProfile(ownerId);
    const activeCrop = profile?.crop || 'rice';
    const checklistData = getChecklistForCrop(activeCrop);
    return sendJson(
      req,
      res,
      200,
      {
        csrfToken: generateCsrfToken(sessionId),
        account: { name: account.name, mobile: account.mobile, language: account.language },
        securityStatus: {
          atRestCipher: 'AES-256-GCM',
          e2eSupported: true
        },
        crops: CROPS,
        districts: DISTRICTS,
        symptoms: Object.entries(SYMPTOM_GUIDE).map(([id, s]) => ({ id, label: s.label })),
        profile,
        bookings: dbStore.listBookings(ownerId),
        hisab: dbStore.listHisab(ownerId),
        checklist: {
          crop: activeCrop,
          ...checklistData,
          completedMap: dbStore.getChecklistMap(ownerId)
        },
        supportRequests: dbStore.listSupportRequests(ownerId),
        cropChecks: dbStore.listCropChecks(ownerId)
      },
      sessionId
    );
  }

  if (pathname === '/api/profile') {
    if (method === 'GET') {
      return sendJson(req, res, 200, { profile: dbStore.getProfile(ownerId) }, sessionId);
    }
    if (method === 'PUT' || method === 'POST') {
      const body = await readJsonBody(req, sessionId);
      const check = validateProfilePayload(body);
      if (!check.ok) {
        return sendJson(req, res, 400, { error: 'Please check the highlighted fields.', fields: check.errors }, sessionId);
      }
      const saved = dbStore.saveProfile(ownerId, check.data);
      return sendJson(req, res, 200, { message: 'Farm profile encrypted and saved.', profile: saved }, sessionId);
    }
  }

  if (pathname === '/api/centres' && method === 'GET') {
    const coords = parseOptionalCoords(urlObj);
    if (!coords.ok) {
      return sendJson(req, res, 400, { error: 'Invalid latitude or longitude coordinates.' }, sessionId);
    }
    const date = urlObj.searchParams.get('date') || todayIsoDate();
    return sendJson(req, res, 200, getCentresResponse(coords.lat, coords.lon, date), sessionId);
  }

  if (pathname === '/api/bookings') {
    if (method === 'GET') {
      return sendJson(req, res, 200, { bookings: dbStore.listBookings(ownerId) }, sessionId);
    }
    if (method === 'POST') {
      const body = await readJsonBody(req, sessionId);
      const check = validateBookingPayload(body);
      if (!check.ok) {
        return sendJson(req, res, 400, { error: 'Please fix the booking details below.', fields: check.errors }, sessionId);
      }
      const bookedCount = dbStore.getCentreBookedCount(check.data.centreId, check.data.visitDate);
      const centre = PROCUREMENT_CENTRES.find((c) => c.id === check.data.centreId);
      if (centre && bookedCount >= centre.dailySlotCapacity) {
        return sendJson(
          req,
          res,
          409,
          { error: 'Selected centre has no remaining slots on that date. Please pick another date or nearby centre.' },
          sessionId
        );
      }
      const booking = dbStore.createBooking(ownerId, check.data);
      return sendJson(
        req,
        res,
        201,
        {
          message: `Slot booked. Your token is ${booking.token}.`,
          booking,
          bookings: dbStore.listBookings(ownerId)
        },
        sessionId
      );
    }
  }

  const bookingMatch = pathname.match(/^\/api\/bookings\/(\d+)$/);
  if (bookingMatch && method === 'DELETE') {
    const id = Number(bookingMatch[1]);
    const updated = dbStore.cancelBooking(ownerId, id);
    if (!updated) {
      return sendJson(req, res, 404, { error: 'Booking not found.' }, sessionId);
    }
    return sendJson(
      req,
      res,
      200,
      {
        message: `Booking ${updated.token} has been cancelled.`,
        bookings: dbStore.listBookings(ownerId)
      },
      sessionId
    );
  }

  if (pathname === '/api/markets' && method === 'GET') {
    const crop = urlObj.searchParams.get('crop') || 'rice';
    const coords = parseOptionalCoords(urlObj);
    if (!coords.ok) {
      return sendJson(req, res, 400, { error: 'Invalid latitude or longitude coordinates.' }, sessionId);
    }
    return sendJson(req, res, 200, getMarketsResponse(crop, coords.lat, coords.lon), sessionId);
  }

  if (pathname === '/api/weather' && method === 'GET') {
    const coords = parseOptionalCoords(urlObj, 23.471, 88.556);
    if (!coords.ok) {
      return sendJson(req, res, 400, { error: 'Invalid latitude or longitude coordinates.' }, sessionId);
    }
    const name = cleanText(urlObj.searchParams.get('name'), 100) || 'Nadia, West Bengal';
    const weather = await fetchWeather(coords.lat, coords.lon, name);
    return sendJson(req, res, 200, weather, sessionId);
  }

  if (pathname === '/api/checklist') {
    if (method === 'GET') {
      const crop = VALID_CROPS.has(urlObj.searchParams.get('crop')) ? urlObj.searchParams.get('crop') : 'rice';
      return sendJson(
        req,
        res,
        200,
        {
          crop,
          ...getChecklistForCrop(crop),
          completedMap: dbStore.getChecklistMap(ownerId)
        },
        sessionId
      );
    }
    if (method === 'PUT' || method === 'POST') {
      const body = await readJsonBody(req, sessionId);
      const taskId = cleanText(body?.taskId, 60);
      if (!taskId) {
        return sendJson(req, res, 400, { error: 'Missing task identifier.' }, sessionId);
      }
      const completedMap = dbStore.setChecklistTask(ownerId, taskId, Boolean(body?.completed));
      return sendJson(req, res, 200, { completedMap }, sessionId);
    }
  }

  if (pathname === '/api/crop-check' && method === 'POST') {
    const body = await readJsonBody(req, sessionId, 512 * 1024);
    const check = validateCropCheckPayload(body);
    if (!check.ok) {
      return sendJson(req, res, 400, { error: 'Please select both crop and visible symptom.', fields: check.errors }, sessionId);
    }
    const guide = SYMPTOM_GUIDE[check.data.symptom];
    const cropObj = CROPS.find((c) => c.id === check.data.crop) || CROPS[0];
    const recent = dbStore.recordCropCheck(ownerId, check.data, guide.issue);
    return sendJson(
      req,
      res,
      200,
      {
        result: {
          cropName: cropObj.names.en,
          symptomLabel: guide.label,
          issue: guide.issue,
          why: guide.why,
          dos: guide.dos,
          donts: guide.donts,
          modeLabel: 'Symptom-based agronomy check — confirm chemical treatment with KVK or Kisan Call Centre (1800-180-1551)'
        },
        cropChecks: recent
      },
      sessionId
    );
  }

  if (pathname === '/api/hisab') {
    if (method === 'GET') {
      return sendJson(req, res, 200, dbStore.listHisab(ownerId), sessionId);
    }
    if (method === 'POST') {
      const body = await readJsonBody(req, sessionId);
      const check = validateHisabPayload(body);
      if (!check.ok) {
        return sendJson(req, res, 400, { error: 'Please check your ledger entry details.', fields: check.errors }, sessionId);
      }
      const updated = dbStore.addHisabEntry(ownerId, check.data);
      return sendJson(
        req,
        res,
        201,
        {
          message: check.data.entryType === 'sale' ? 'Crop sale encrypted and recorded.' : 'Farm expense encrypted and recorded.',
          ...updated
        },
        sessionId
      );
    }
  }

  const hisabMatch = pathname.match(/^\/api\/hisab\/(\d+)$/);
  if (hisabMatch && method === 'DELETE') {
    const id = Number(hisabMatch[1]);
    const resData = dbStore.removeHisabEntry(ownerId, id);
    if (!resData.deleted) {
      return sendJson(req, res, 404, { error: 'Entry not found.' }, sessionId);
    }
    return sendJson(req, res, 200, { message: 'Entry removed.', ...resData }, sessionId);
  }

  if (pathname === '/api/support') {
    if (method === 'GET') {
      return sendJson(req, res, 200, { requests: dbStore.listSupportRequests(ownerId) }, sessionId);
    }
    if (method === 'POST') {
      const body = await readJsonBody(req, sessionId);
      const check = validateSupportPayload(body);
      if (!check.ok) {
        return sendJson(req, res, 400, { error: 'Please check the form fields below.', fields: check.errors }, sessionId);
      }
      const created = dbStore.createSupportRequest(ownerId, check.data);
      return sendJson(
        req,
        res,
        201,
        {
          message: `Request encrypted and submitted. Reference ID: ${created.refCode}.`,
          request: created,
          requests: dbStore.listSupportRequests(ownerId)
        },
        sessionId
      );
    }
  }

  if (pathname === '/api/saathi' && method === 'POST') {
    const body = await readJsonBody(req, sessionId);
    const message = cleanText(body?.message, 500);
    const lang = cleanText(body?.language, 10) || 'en';
    const lat = Number.isFinite(Number(body?.lat)) ? Number(body.lat) : 23.471;
    const lon = Number.isFinite(Number(body?.lon)) ? Number(body.lon) : 88.556;
    const locName = cleanText(body?.locationName, 80) || 'Nadia, West Bengal';

    if (!message) {
      return sendJson(req, res, 400, { error: 'Please enter or speak a question for Saathi.' }, sessionId);
    }

    const profile = dbStore.getProfile(ownerId);
    const bookings = dbStore.listBookings(ownerId);
    const hisabSummary = dbStore.listHisab(ownerId).summary;
    const weather = await fetchWeather(lat, lon, profile?.village || locName);

    const out = await generateAccurateSaathiReply({
      question: message,
      lang,
      profile,
      bookings,
      hisabSummary,
      weather
    });

    return sendJson(req, res, 200, out, sessionId);
  }

  return sendJson(req, res, 404, { error: 'API endpoint not found.' }, sessionId);
}

function createRequestHandler(isHttps = false) {
  return async (req, res) => {
    try {
      const effectiveHttps = isHttps || (Boolean(process.env.PORT) && req.headers['x-forwarded-proto'] === 'https');
      applySecurityHeaders(res, effectiveHttps);
      const urlObj = new URL(req.url || '/', `${effectiveHttps ? 'https' : 'http'}://${req.headers.host || 'localhost'}`);
      const sessionId = ensureSignedSession(req, res, effectiveHttps);

      const account = auth.getAccountForSession(sessionId);

      if (urlObj.pathname.startsWith('/api/')) {
        await handleApi(req, res, urlObj, sessionId, account, effectiveHttps);
        return;
      }

      let pathname;
      try {
        pathname = decodeURIComponent(urlObj.pathname);
      } catch {
        res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Bad Request');
        return;
      }

      if (pathname === '/login' || pathname === '/login.html') {
        if (account) {
          redirectTo(res, '/');
          return;
        }
        serveStaticFile(req, res, path.join(PUBLIC_DIR, 'login.html'), 200);
        return;
      }

      if (APP_ROUTES.has(pathname)) {
        if (!account) {
          redirectTo(res, '/login');
          return;
        }
        serveStaticFile(req, res, path.join(PUBLIC_DIR, 'index.html'), 200);
        return;
      }

      if (pathname === '/404' || pathname === '/404.html') {
        serveStaticFile(req, res, path.join(PUBLIC_DIR, '404.html'), 404);
        return;
      }

      const resolvedPublic = path.resolve(PUBLIC_DIR);
      const safeRel = path.normalize(pathname).replace(/^(\.\.(\/|\\|$))+/, '').replace(/^[/\\]+/, '');
      const candidate = path.resolve(resolvedPublic, safeRel);
      if (candidate !== resolvedPublic && !candidate.startsWith(resolvedPublic + path.sep)) {
        serveStaticFile(req, res, path.join(PUBLIC_DIR, '404.html'), 404);
        return;
      }

      if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        serveStaticFile(req, res, candidate, 200);
        return;
      }

      serveStaticFile(req, res, path.join(PUBLIC_DIR, '404.html'), 404);
    } catch (err) {
      const code = err.statusCode || 500;
      const safeMsg = code >= 500 ? 'Unexpected server error.' : (err.message || 'Request could not be processed.');
      if ((req.url || '').startsWith('/api/')) {
        sendJson(req, res, code, { error: safeMsg });
      } else {
        res.writeHead(code, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(safeMsg);
      }
    }
  };
}

const server = http.createServer(createRequestHandler(false));

let httpsServer = null;
const certPath = process.env.SSL_CERT_PATH || path.join(__dirname, 'data', 'certs', 'server.crt');
const keyPath = process.env.SSL_KEY_PATH || path.join(__dirname, 'data', 'certs', 'server.key');
if (fs.existsSync(certPath) && fs.existsSync(keyPath)) {
  httpsServer = https.createServer(
    {
      cert: fs.readFileSync(certPath),
      key: fs.readFileSync(keyPath),
      minVersion: 'TLSv1.2'
    },
    createRequestHandler(true)
  );
}

if (require.main === module) {
  server.listen(PORT, HOST, () => {
    console.log(`Krishi Saathi HTTP server running at http://${HOST}:${PORT}`);
  });
  if (httpsServer) {
    httpsServer.listen(HTTPS_PORT, HOST, () => {
      console.log(`Krishi Saathi HTTPS (TLS) server running at https://${HOST}:${HTTPS_PORT}`);
    });
  }
}

module.exports = { server, httpsServer };
