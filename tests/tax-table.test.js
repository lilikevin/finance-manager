const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const app = fs.readFileSync(require.resolve('../app.js'), 'utf8');

test('tax table builds one cell per definitions.tax.fields entry', () => {
  assert.match(app, /definitions\.tax\.fields\.map\(\(\[field\]\)=>x\[field\]\?\?''\)/);
});

test('tax table no longer renders rows from raw object values', () => {
  assert.doesNotMatch(app, /key==='tax'\?\[x\.year/);
  assert.doesNotMatch(app, /key==='tax'\)\?\[x\.year/);
});

test('missing optional tax fields fall back to an empty cell instead of shifting later columns', () => {
  const { sandbox } = buildFeature();
  const html = sandbox.feature('tax');
  const cells = [...html.matchAll(/<td>([\s\S]*?)<\/td>/g)].map(m => m[1].trim());
  assert.deepEqual(cells, ['2026', 'Salaries tax', '', 'pending', '<button class="btn secondary" data-delete="tax:0">Remove</button>']);
  const withDue = buildFeature([{ year: 2027, type: 'Property tax', dueDate: '2027-01-15', status: 'filed' }]).sandbox.feature('tax');
  assert.deepEqual([...withDue.matchAll(/<td>([\s\S]*?)<\/td>/g)].map(m => m[1].trim()).slice(0, 4), ['2027', 'Property tax', '2027-01-15', 'filed']);
});

// Minimal harness: the tax renderer only needs state, table/empty helpers and i18n translate.
function buildFeature(tax = [{ year: 2026, type: 'Salaries tax', status: 'pending' }]) {
  const icons = require.resolve('../app.js');
  const source = fs.readFileSync(icons, 'utf8');
  const start = source.indexOf('function feature(view)');
  const end = source.indexOf('function settings()', start);
  assert.ok(start > -1 && end > start, 'feature(view) must stay extractable for this test');
  const vm = require('node:vm');
  const sandbox = {
    state: { tax },
    table: (headers, rows) => `<table><thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>`,
    empty: title => `<div class="empty-state"><strong>${title}</strong></div>`,
    shell: (title, desc, key, btn) => `<div class="welcome"><h2>${title}</h2><p>${desc}</p><button data-add="${key}">${btn}</button></div>`,
    esc: v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
    window: { LedgerI18n: { translate: s => s } },
    definitions: { tax: { fields: [['year'], ['type'], ['dueDate'], ['status']] } },
  };
  vm.runInNewContext(source.slice(start, end), sandbox, { filename: 'app.js#feature' });
  return { sandbox };
}
