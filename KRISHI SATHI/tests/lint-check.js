'use strict';

const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');

const ROOT = path.join(__dirname, '..');

function collectJsFiles(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'data' || entry.name === '.git') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectJsFiles(full, list);
    else if (entry.name.endsWith('.js')) list.push(full);
  }
  return list;
}

function run() {
  const jsFiles = collectJsFiles(ROOT);
  assert.ok(jsFiles.length >= 10, 'Expected modular JS files');

  for (const file of jsFiles) {
    execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
    if (file === __filename) continue;
    const src = fs.readFileSync(file, 'utf8');
    assert.ok(!/\beval\s*\(/.test(src), `Forbidden eval() in ${path.relative(ROOT, file)}`);
    assert.ok(!/\bnew\s+Function\s*\(/.test(src), `Forbidden new Function() in ${path.relative(ROOT, file)}`);
    assert.ok(!/AIza[0-9A-Za-z\-_]{35}/.test(src), `Hardcoded Google API key pattern in ${path.relative(ROOT, file)}`);
  }

  const publicDir = path.join(ROOT, 'public');
  for (const htmlName of ['index.html', 'login.html', '404.html']) {
    const html = fs.readFileSync(path.join(publicDir, htmlName), 'utf8');
    assert.ok(/<!DOCTYPE html>/i.test(html), `Missing DOCTYPE in ${htmlName}`);
    assert.ok(/<html[^>]+lang="en"/i.test(html), `Missing <html lang> in ${htmlName}`);
    assert.ok(/<title>[^<]+<\/title>/i.test(html), `Missing <title> in ${htmlName}`);
    assert.ok(/<header\b/i.test(html) && /<main\b/i.test(html) && /<footer\b/i.test(html), `Missing landmark tags in ${htmlName}`);
    assert.ok(!/\bstyle\s*=\s*["']/i.test(html), `Inline style found in ${htmlName}`);
    assert.ok(!/\bon(?:click|change|submit|load|error)\s*=/i.test(html), `Inline event handler in ${htmlName}`);

    const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
    for (const img of imgs) {
      assert.ok(/\balt="/i.test(img), `Image missing alt attribute in ${htmlName}: ${img}`);
    }
  }

  console.log(`PASS: Syntax, static security, and WCAG accessibility lint passed across ${jsFiles.length} JS files and 3 HTML pages.`);
}

run();
