const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require.resolve('../Code.gs'), 'utf8');
const context = vm.createContext({});
vm.runInContext(source, context, { filename: 'Code.gs' });

test('Apps Script size preflight accepts ordinary records and rejects oversized serialized records', () => {
  assert.doesNotThrow(() => vm.runInContext('validateRecordSize_("journal", 0, {note:"small"})', context));
  assert.throws(() => vm.runInContext('validateRecordSize_("archives", 2, {note:"x".repeat(45000)})', context), /too large for one Google Sheets cell/);
});

test('Apps Script size preflight rejects an oversized field through the complete record before sync writes', () => {
  assert.throws(() => vm.runInContext('validateRecordSize_("journal", 1, {note:"x".repeat(45001)})', context), /A record in tab "journal".*too large for one Google Sheets cell/);
  assert.match(source, /validateRecordSize_\(name, index, record\);[\s\S]*?let total = 0[\s\S]*?writeRecords_\(sheet, records\)/);
});
