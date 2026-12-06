'use strict';

/**
 * Krishi Saathi shared client core, used by both the login page and the app:
 *  - CSRF-aware JSON API client with ECDH P-256 + AES-256-GCM payload encryption
 *  - Accessible form validation helpers
 */
(() => {
  const core = { csrfToken: '', aesKey: null, onAuthRequired: null };
  const MUTATING = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

  function bytesToBase64(bytes) {
    const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    let bin = '';
    for (let i = 0; i < u8.length; i++) bin += String.fromCharCode(u8[i]);
    return btoa(bin);
  }

  function base64ToBytes(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function configure(options = {}) {
    if (typeof options.onAuthRequired === 'function') core.onAuthRequired = options.onAuthRequired;
  }

  function setCsrfToken(token) {
    core.csrfToken = token || '';
    core.aesKey = null;
  }

  /** Negotiates a per-session AES-256-GCM key with the server. Returns true when active. */
  async function initE2E() {
    if (!window.crypto?.subtle || !core.csrfToken) return false;
    try {
      const keyPair = await window.crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveBits']);
      const clientPubRaw = await window.crypto.subtle.exportKey('raw', keyPair.publicKey);
      const resp = await fetch('/api/handshake', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'X-CSRF-Token': core.csrfToken
        },
        body: JSON.stringify({ clientPublicKey: bytesToBase64(clientPubRaw) })
      });
      if (!resp.ok) return false;
      const hs = await resp.json();
      if (!hs.serverPublicKey) return false;

      const serverKey = await window.crypto.subtle.importKey(
        'raw',
        base64ToBytes(hs.serverPublicKey),
        { name: 'ECDH', namedCurve: 'P-256' },
        false,
        []
      );
      const sharedBits = await window.crypto.subtle.deriveBits({ name: 'ECDH', public: serverKey }, keyPair.privateKey, 256);
      const context = new TextEncoder().encode(`ks-e2e-${core.csrfToken}`);
      const combined = new Uint8Array(sharedBits.byteLength + context.byteLength);
      combined.set(new Uint8Array(sharedBits), 0);
      combined.set(context, sharedBits.byteLength);
      const digest = await window.crypto.subtle.digest('SHA-256', combined);
      core.aesKey = await window.crypto.subtle.importKey('raw', digest, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
      return true;
    } catch {
      core.aesKey = null;
      return false;
    }
  }

  async function encryptBody(obj) {
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const plain = new TextEncoder().encode(JSON.stringify(obj));
    const cipher = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, core.aesKey, plain);
    return { encrypted: true, iv: bytesToBase64(iv), payload: bytesToBase64(cipher) };
  }

  async function decryptBody(envelope) {
    const plain = await window.crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: base64ToBytes(envelope.iv) },
      core.aesKey,
      base64ToBytes(envelope.payload)
    );
    return JSON.parse(new TextDecoder().decode(plain));
  }

  async function apiJson(url, options = {}) {
    const method = (options.method || 'GET').toUpperCase();
    const headers = { Accept: 'application/json', ...(options.headers || {}) };
    if (core.csrfToken && MUTATING.has(method)) headers['X-CSRF-Token'] = core.csrfToken;

    const encrypt = Boolean(core.aesKey) && url !== '/api/handshake';
    if (encrypt) headers['X-KS-Encrypted'] = 'v1';

    let body = options.body;
    if (body && typeof body === 'object' && !(body instanceof FormData)) {
      headers['Content-Type'] = 'application/json';
      body = JSON.stringify(encrypt ? await encryptBody(body) : body);
    }

    let resp;
    try {
      resp = await fetch(url, { ...options, method, headers, body, credentials: 'same-origin' });
    } catch {
      const err = new Error('Could not reach the server. Check your connection and try again.');
      err.status = 0;
      throw err;
    }

    let data = await resp.json().catch(() => ({}));
    if (resp.headers.get('x-ks-encrypted') === 'v1' && data && data.encrypted && core.aesKey) {
      data = await decryptBody(data);
    }

    if (!resp.ok) {
      if (resp.status === 401 && data.authRequired && core.onAuthRequired) core.onAuthRequired();
      const err = new Error(data.error || 'Could not complete request.');
      err.fields = data.fields || null;
      err.status = resp.status;
      throw err;
    }
    return data;
  }

  /* ----------------------------------------------------------------------
     Accessible form validation
     ---------------------------------------------------------------------- */
  const forms = (() => {
    const touched = new WeakSet();
    const validators = new Map();
    let announceTimer = null;

    function registerValidator(name, fn) {
      validators.set(name, fn);
    }

    function linkErrorAria(input, show) {
      const errId = input.dataset.error;
      if (!errId) return;
      const errEl = document.getElementById(errId);
      if (errEl) errEl.hidden = !show;
      const ids = (input.getAttribute('aria-describedby') || '').split(/\s+/).filter((id) => id && id !== errId);
      if (show) ids.push(errId);
      if (ids.length) input.setAttribute('aria-describedby', ids.join(' '));
      else input.removeAttribute('aria-describedby');
    }

    function validateSingleControl(input, announce = false) {
      if (!input?.matches?.('input, select, textarea')) return true;
      if (['hidden', 'radio', 'checkbox'].includes(input.type)) return true;

      if ((input.tagName === 'TEXTAREA' || input.type === 'text') && input.required) {
        input.setCustomValidity(input.value.trim().length < Math.max(1, input.minLength) ? 'Required field' : '');
      } else if (input.type !== 'file') {
        input.setCustomValidity('');
      }

      if (input.dataset.match && input.value) {
        const other = document.getElementById(input.dataset.match);
        if (other && other.value !== input.value) input.setCustomValidity('Values do not match');
      }

      if (input.dataset.validator && input.value && input.validity.valid) {
        const check = validators.get(input.dataset.validator);
        const problem = check ? check(input.value) : '';
        if (problem) input.setCustomValidity(problem);
      }

      const valid = input.checkValidity();
      input.classList.toggle('is-invalid', !valid);
      input.classList.toggle('is-valid', valid && Boolean(input.value));
      input.setAttribute('aria-invalid', valid ? 'false' : 'true');
      linkErrorAria(input, !valid);

      const announcer = document.getElementById('sr-announcer');
      if (!valid && announce && announcer && input.dataset.error) {
        const errEl = document.getElementById(input.dataset.error);
        if (errEl) {
          clearTimeout(announceTimer);
          announcer.textContent = '';
          announceTimer = setTimeout(() => {
            announcer.textContent = errEl.textContent.trim();
          }, 350);
        }
      }
      return valid;
    }

    function clearFieldState(input) {
      if (!input) return;
      input.setCustomValidity('');
      input.classList.remove('is-invalid', 'is-valid');
      input.setAttribute('aria-invalid', 'false');
      linkErrorAria(input, false);
    }

    function validateWholeForm(form) {
      let firstInvalid = null;
      for (const ctrl of form.querySelectorAll('input, select, textarea')) {
        touched.add(ctrl);
        if (!validateSingleControl(ctrl, false) && !firstInvalid) firstInvalid = ctrl;
      }
      if (firstInvalid) {
        firstInvalid.focus();
        return false;
      }
      return true;
    }

    /** Marks fields the server rejected. keepText keeps the (translated) on-page messages. */
    function applyServerFieldErrors(form, fieldMap, { keepText = false } = {}) {
      if (!fieldMap) return;
      let firstEl = null;
      for (const [field, msg] of Object.entries(fieldMap)) {
        const input = form.querySelector(`[name="${field}"]`);
        if (!input) continue;
        input.classList.add('is-invalid');
        input.setAttribute('aria-invalid', 'true');
        if (!keepText && input.dataset.error) {
          const errEl = document.getElementById(input.dataset.error);
          if (errEl) errEl.textContent = msg;
        }
        linkErrorAria(input, true);
        if (!firstEl) firstEl = input;
      }
      if (firstEl) firstEl.focus();
    }

    function showFormFeedback(elId, message, isError = false) {
      const box = document.getElementById(elId);
      if (!box) return;
      box.textContent = message;
      box.className = `form-feedback ${isError ? 'is-error' : 'is-success'}`;
      box.hidden = false;
    }

    function hideFormFeedback(elId) {
      const box = document.getElementById(elId);
      if (box) box.hidden = true;
    }

    function init({ skipIds = [] } = {}) {
      const skip = new Set(skipIds);
      document.querySelectorAll('input, select, textarea').forEach((el) => el.setAttribute('aria-invalid', 'false'));

      document.addEventListener(
        'blur',
        (e) => {
          const el = e.target;
          if (!el.matches?.('input, select, textarea') || skip.has(el.id)) return;
          if (touched.has(el) || el.value !== '') {
            touched.add(el);
            validateSingleControl(el, true);
          }
        },
        true
      );

      document.addEventListener('input', (e) => {
        const el = e.target;
        if (!el.matches?.('input, select, textarea')) return;
        touched.add(el);
        if (el.classList.contains('is-invalid') || el.getAttribute('aria-invalid') === 'true') {
          validateSingleControl(el, false);
        }
      });

      document.addEventListener('change', (e) => {
        const el = e.target;
        if (!el.matches?.('input, select, textarea') || skip.has(el.id)) return;
        touched.add(el);
        validateSingleControl(el, true);
      });
    }

    return {
      init,
      registerValidator,
      validateSingleControl,
      clearFieldState,
      validateWholeForm,
      applyServerFieldErrors,
      showFormFeedback,
      hideFormFeedback
    };
  })();

  window.KSCore = Object.freeze({
    configure,
    setCsrfToken,
    initE2E,
    hasE2E: () => Boolean(core.aesKey),
    apiJson,
    forms
  });
})();
