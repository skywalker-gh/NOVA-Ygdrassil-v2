// P0 security regression tests: bridge containment & mandatory auth (v2).
// The old context/dashboard server was not carried into v2, so its S1 tests are gone.
// Run: npm test (cwd = repo root). Uses only node built-ins (node:test, node:assert).
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const bridge = require('../muse-spark-bridge.js');

const ROOT = path.resolve('.');
const CTX = path.join(ROOT, 'context');

// Guard: tests must run from repo root.
assert.ok(
  fs.existsSync(path.join(ROOT, 'index.html')),
  `run from repo root (missing ${path.join(ROOT, 'index.html')})`
);

// ---------- S2: bridge local reader ----------

test('S2: legit file inside root resolves and reads', () => {
  const full = bridge.resolveLocalPath('package.json');
  assert.ok(full.endsWith('package.json'));
  const content = bridge.readLocalFile('package.json');
  assert.ok(content.includes('nova-yggdrasil-v2'));
});

test('S2: path traversal outside root is forbidden', () => {
  for (const p of [
    '../outside.txt',
    '../../etc/hosts',
    'context/../../outside.txt',
    path.join(os.tmpdir(), 'p0-probe.txt'), // absolute, outside root
  ]) {
    assert.throws(() => bridge.resolveLocalPath(p), /Forbidden/, p);
  }
  // Windows-style separators: on POSIX these are plain filenames inside the
  // root (missing -> File not found); on Windows they traverse -> Forbidden.
  // Either way nothing outside the root is ever read.
  for (const p of ['..\\..\\Windows\\win.ini', 'C:\\Windows\\System32\\drivers\\etc\\hosts']) {
    assert.throws(() => bridge.resolveLocalPath(p), /Forbidden|File not found/, p);
  }
});

// Hermetic sensitive-file fixture: lives in gitignored .nova-work/, works in clean
// checkouts/worktrees without a real .env (regression: demo worktree had none).
const PROBE = path.join('.nova-work', '.env.p0-probe');
before(() => {
  fs.mkdirSync(path.join(ROOT, '.nova-work'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, PROBE), 'P0-TEST-ONLY=fake-value\n');
});
after(() => { fs.rmSync(path.join(ROOT, PROBE), { force: true }); });

test('S2: sensitive files are forbidden even when they exist', () => {
  assert.ok(fs.existsSync(path.join(ROOT, PROBE)), 'precondition: probe file exists');
  for (const p of ['.env', PROBE, 'context/grok-connector-3000/.env', 'Token.json', 'x/sub/.env.local', 'key.pem', 'k.key']) {
    assert.throws(() => bridge.resolveLocalPath(p), /Forbidden/, p);
  }
});

test('S2: missing and empty paths keep distinct errors', () => {
  assert.throws(() => bridge.resolveLocalPath('does-not-exist-p0.txt'), /File not found/);
  assert.throws(() => bridge.resolveLocalPath(''), /Missing/);
  assert.throws(() => bridge.resolveLocalPath(null), /Missing/);
});

test('S2: bearer check mandatory once configured, optional in original local mode', () => {
  assert.equal(bridge.isAuthorized({ headers: {} }, ''), true); // original: no token configured = local dev open
  assert.equal(bridge.isAuthorized({ headers: { authorization: 'Bearer s3cret' } }, 's3cret'), true);
  assert.equal(bridge.isAuthorized({ headers: { authorization: 'bearer s3cret' } }, 's3cret'), true);
  assert.equal(bridge.isAuthorized({ headers: {} }, 's3cret'), false);
  assert.equal(bridge.isAuthorized({ headers: { authorization: 'Bearer wrong' } }, 's3cret'), false);
  assert.equal(bridge.isAuthorized({ headers: { authorization: 'Basic czNjcmV0' } }, 's3cret'), false);
});
