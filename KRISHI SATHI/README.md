# Krishi Saathi

An interactive 3D-styled, multilingual, voice-enabled, and end-to-end encrypted agricultural web platform for Indian farmers (SIH26032). Covers farmer PIN authentication, procurement centre queue visibility & slot booking with payment journey tracking, regulated mandi reference prices, local farm weather advisories, stage-wise crop care checklists, preliminary leaf symptom checks, Ask Saathi Voice AI (6 Indian languages), and an encrypted Farm Hisab ledger.

## Requirements

- **Node.js 22.5+** (uses built-in `node:http`, `node:https`, `node:crypto`, `node:zlib`, `node:sqlite`, and `node:test` — zero external npm dependencies required)

## Quick Start

```bash
npm start
```

- **HTTP Preview:** `http://127.0.0.1:3000`
- **HTTPS (TLS 1.2/1.3):** `https://127.0.0.1:3443` (automatically active when `data/certs/server.crt` and `server.key` exist)
- **Optional Environment Variables:**
  - `PORT` (default `3000`), `HTTPS_PORT` (default `3443`), `HOST` (default `127.0.0.1`)
  - `KS_MASTER_KEY` (optional passphrase for at-rest master key derivation)
  - `GEMINI_API_KEY` (optional server-side key for live Gemini responses in Ask Saathi; falls back to curated ICAR/KVK agronomy guidance)

## Running Tests & Quality Checks

```bash
npm test
```

Runs:
1. `node tests/lint-check.js` — Syntax checks all JS modules, verifies zero `eval`/`new Function`/hardcoded keys, zero inline `style="..."` or `on*=` handlers, and checks WCAG HTML landmarks and image `alt` attributes.
2. `node --test tests/unit.test.js` — Unit tests for input validators, weak-PIN checks, AES-256-GCM encryption/tamper rejection, signed sessions/CSRF, sliding-window rate limits, agronomy data, and multilingual Saathi AI replies.
3. `node tests/full-audit.js` — Full end-to-end integration, TLS/HSTS, auth registration/login/lockout/logout, session rotation, ECDH P-256 + AES-256-GCM transport encryption, raw SQLite at-rest ciphertext audit, CRUD flows, and all 6 languages.

## Architecture

- `server.js` — HTTP/HTTPS server, static asset compression (`br`/`gzip`) & `ETag` caching, API routing, rate limiting, and session/CSRF enforcement
- `backend/auth.js` — Salted `scrypt` PIN hashing, 5-attempt account lockout, HMAC blind-index mobile lookup, SHA-256 hashed auth sessions
- `backend/security.js` — `AES-256-GCM` field encryption, `ECDH P-256` transport handshake, timing-safe `HMAC-SHA256` cookie/CSRF verification, strict CSP headers
- `backend/db.js` — Prepared-statement SQLite persistence (`WAL` mode) with encrypted PII & ledger fields
- `backend/validators.js` — Schema validation & control-character sanitization for all mutations
- `backend/agronomy-data.js` & `backend/saathi-ai.js` — Regulated WB e-NAM/Krishak Bazar data, MSP benchmarks, and 6-language (`en`, `hi`, `bn`, `mr`, `as`, `od`) assistant
- `public/` — Modular WCAG-accessible frontend (`login.html`, `index.html`, `404.html`, `css/styles.css`, `js/ks-core.js`, `js/login.js`, `js/app.js`)

## Security, Efficiency & Accessibility Highlights

- **At-Rest Database Encryption (`AES-256-GCM`):** Sensitive farmer fields (name, mobile number, village, Farm Hisab descriptions/notes, and support messages) are encrypted on disk inside SQLite (`data/krishi_saathi.db`) with unique 96-bit IVs and 128-bit authentication tags.
- **End-to-End Payload Encryption (`ECDH P-256 + AES-256-GCM`):** Browser Web Crypto API negotiates an ephemeral ECDH session key via `/api/handshake` so sensitive request and response payloads travel encrypted in addition to TLS/HTTPS.
- **Session & CSRF Hardening:** `HMAC-SHA256` signed `HttpOnly; SameSite=Strict` cookies with session rotation on login, timing-safe `X-CSRF-Token` verification on all mutations, per-IP sliding-window rate limiting, and strict Content-Security-Policy (`default-src 'self'`, zero `unsafe-inline`).
- **Performance Optimization:** In-memory `ETag` (`304 Not Modified`) static caching, Brotli (`br`) and Gzip (`gzip`) compression, bounded weather response cache, visibility/IntersectionObserver-paused 3D `<canvas>` rendering, and client-side photo compression.
- **WCAG 2.1 Accessibility:** Skip links, semantic landmarks, `aria-live="polite"` validation and navigation announcements, `aria-invalid`/`aria-describedby` error linkage, keyboard-accessible controls, >= 44px touch targets, and `prefers-reduced-motion` support.
