const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const i18n = fs.readFileSync(path.join(root, 'i18n.js'), 'utf8');

test('balance engine loads before app code and the page cache key is refreshed', () => {
  const engine = html.indexOf('balance-engine.js');
  const application = html.indexOf('app.js');
  assert.notEqual(engine, -1);
  assert.ok(engine < application);
  assert.match(html, /balance-engine\.js\?v=20261213-balance-estimates-1/);
});

test('account creation records a confirmed amount and date, while journal forms can name a balance account', () => {
  assert.match(app, /account:\{title:'Add account'.*\['balance','Last confirmed balance','number',true\].*\['balanceDate','Confirmed balance date','date',true\]/);
  assert.match(app, /\['balanceAccountId','Balance account \(optional\)','select',false,\[\]\]/);
  assert.match(app, /item\.lastConfirmedBalance=item\.balance;item\.lastConfirmedDate=item\.balanceDate/);
});

test('statement lines remain evidence and known account identities constrain journal matches', () => {
  assert.match(app, /function accountCompatibleForMatch\(entry,line\).*return !a\|\|!b\|\|a===b/);
  assert.match(app, /state\.statementLines\.push\(\.\.\.newStatementLines\)/);
  assert.doesNotMatch(app, /state\.journal\.push\(\.\.\.newStatementLines\)/);
  assert.match(app, /function saveConfirmedAccountBalance\(account,value,date,source\)/);
  assert.match(app, /Statement balance saved\. Difference needs review:/);
  assert.match(app, /Statement closing balance was not applied because the file has conflicting values, dates, or account labels\./);
});

test('English and Traditional Chinese labels distinguish confirmed balances, estimates, and review notes', () => {
  for (const key of ['Last confirmed', 'Estimate as of', 'Estimate only', 'Balance difference needs review', 'Mark reviewed with reason']) {
    assert.ok(i18n.includes(`'${key}'`), `missing bilingual dictionary key: ${key}`);
  }
  for (const key of ['上次確認', '估算截至', '僅供估算', '餘額差異待檢查', '填寫原因並標記已檢查']) {
    assert.ok(i18n.includes(key), `missing Traditional Chinese label: ${key}`);
  }
});
