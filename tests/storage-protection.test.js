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

test('corrupt storage is preserved under a timestamped backup key before any reset', () => {
  assert.match(app, /storageRecovery\.backupKey=preserveCorruptStorage\(storageRecovery\.raw\)/);
  assert.match(app, /const prefix=`\$\{STORE\}\.corrupt-`/);
  assert.match(app, /localStorage\.setItem\(key,raw\)/);
  assert.match(app, /try\{\s*for\(let i=0;i<localStorage\.length;i\+\+\)/);
  assert.match(app, /storageRecovery\.backupKey\?`<p><strong>Preserved copy/);
});

test('recovery view offers export, retry, start-fresh and only unlocks after a saved backup import', () => {
  assert.match(app, /Export raw corrupt data \/ 匯出損壞原始資料/);
  assert.match(app, /Start fresh \(clear corrupt state\)/);
  assert.match(app, /Import a valid backup \/ 匯入有效備份/);
  assert.match(app, /if\(fromRecovery\)storageRecovery\.required=false/);
  assert.match(app, /restoreWorkspaceFile\(e\.target\.files\?\.\[0\],storageRecovery\.required\)/);
  assert.match(app, /if\(!save\(\)\)\{\s*state=previousState;\s*storageRecovery=previousRecovery;\s*if\(fromRecovery\)recoveryView\(\)/);
  assert.match(app, /storageRecovery\.required=false;storageRecovery\.raw=null;storageRecovery\.backupKey='';storageRecovery\.error='';/);
  assert.ok(app.indexOf("if(!save()){") < app.indexOf("storageRecovery.required=false;storageRecovery.raw=null;storageRecovery.backupKey='';storageRecovery.error='';"));
});

test('storage write failures are caught, announced bilingually and offer an in-memory recovery export', () => {
  assert.match(app, /try\{localStorage\.setItem\(STORE,JSON\.stringify\(state\)\)/);
  assert.match(app, /storageSaveError=error\?\.name==='QuotaExceededError'\?'full':'blocked'/);
  assert.match(app, /Storage full — could not save\. Please export a backup or remove old records\./);
  assert.match(app, /儲存空間已滿，未能寫入。請先匯出備份或清理舊紀錄。/);
  assert.match(app, /Not saved to this browser/);
  assert.match(app, /data-export-unsaved/);
  assert.match(app, /function clearStorageSaveWarning\(\)/);
});

test('a failed save keeps the record dialog open, rolls back the unsaved row and never reports success', () => {
  assert.match(app, /state\.transfers\.push\(item\);if\(!save\(\)\)\{state\.transfers\.pop\(\);reportFailedSave\(\);return\}\$?\('#form-dialog'\)\.close\(\)/);
  assert.match(app, /state\[keys\[formKind\]\]\.push\(item\);if\(!save\(\)\)\{state\[keys\[formKind\]\]\.pop\(\);reportFailedSave\(\);return\}\$\('#form-dialog'\)\.close\(\);render\(\);toast\('Record saved locally\.'\)/);
  assert.equal(/save\(\);render\(\);toast\('Record saved locally\.'\)/.test(app), false);
  assert.match(app, /if\(!save\(\)\)\{\s*state=previousState;\s*storageRecovery=previousRecovery;\s*if\(fromRecovery\)recoveryView\(\);\s*throw new Error\(window\.LedgerI18n\.language==='zh-Hant'\?/);
});

test('i18n initialization tolerates browsers that deny localStorage access', () => {
  assert.match(i18n, /try\{language=localStorage\.getItem/);
});
