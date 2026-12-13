const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const app = fs.readFileSync(require.resolve('../app.js'), 'utf8');
const i18n = fs.readFileSync(require.resolve('../i18n.js'), 'utf8');

test('unreadable or invalid saved state enters recovery mode and blocks normal persistence', () => {
  assert.match(app, /storageRecovery\.required=true/);
  assert.match(app, /if\(storageRecovery\.required\)return false/);
  assert.match(app, /if\(storageRecovery\.required\)\{recoveryView\(\);return\}/);
  assert.match(app, /data-recovery-export/);
  assert.match(app, /data-recovery-reset/);
});

test('storage write failures are caught and offer an in-memory recovery export', () => {
  assert.match(app, /try\{localStorage\.setItem\(STORE,JSON\.stringify\(state\)\)/);
  assert.match(app, /Not saved to this browser/);
  assert.match(app, /data-export-unsaved/);
});

test('i18n initialization tolerates browsers that deny localStorage access', () => {
  assert.match(i18n, /try\{language=localStorage\.getItem/);
});
