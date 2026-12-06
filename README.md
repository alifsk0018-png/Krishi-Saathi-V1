# Krishi-Saathi-V1
Krishi Saathi: Multilingual (6 Indian languages), voice-enabled &amp; E2E encrypted (ECDH + AES-256-GCM) smart farm &amp; procurement platform. Includes MSP/mandi prices, slot booking, weather advisories, crop care checklists, Farm Hisab ledger &amp; automated tests.

## Netlify deployment

Netlify uses `KRISHI SATHI` as the base directory and publishes its `public` folder directly. The frontend uses plain HTML, CSS, and JavaScript, so leave the build command blank. The Node.js app requires Node 22.5 or later; the project's configured Node 24 meets that requirement.

Publishing the frontend does not run `server.js`. The `/api/*` rewrite in `netlify.toml` still points to a placeholder. Login and other API-backed features need a deployed backend and a rewrite that points to it.
