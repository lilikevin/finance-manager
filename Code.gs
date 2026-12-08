/**
 * Ledgerly Google Sheets bridge.
 * Bind this script to your own spreadsheet, set a private ACCESS_KEY, run
 * setupFinanceManager(), then deploy as a Web app.
 * Never publish your real key or Web app URL.
 */
const ACCESS_KEY = 'REPLACE_WITH_YOUR_OWN_RANDOM_KEY_AT_LEAST_32_CHARACTERS';
const REQUIRED_TABS = [
  'accounts', 'journal', 'statements', 'statementLines', 'recurring',
  'policies', 'tax', 'valuations', 'points', 'archives'
];
const SPREADSHEET_ID_PROPERTY = 'LEDGERLY_SPREADSHEET_ID';

/** Run this once from the Apps Script editor while bound to your Sheet. */
function setupFinanceManager() {
  validateAccessKey_();
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) throw new Error('Open this script from the Google Sheet using Extensions > Apps Script, then run setupFinanceManager again.');
  PropertiesService.getScriptProperties().setProperty(SPREADSHEET_ID_PROPERTY, spreadsheet.getId());
  REQUIRED_TABS.forEach(function(name) {
    let sheet = spreadsheet.getSheetByName(name);
    if (!sheet) sheet = spreadsheet.insertSheet(name);
    if (sheet.getLastRow() === 0) sheet.getRange(1, 1, 1, 2).setValues([['record_id', 'record_json']]);
  });
  return 'Ready. Created or checked all Ledgerly tabs.';
}

/** Web app bridge page. The private key is required in the URL as ?fmkey=... */
function doGet(e) {
  const supplied = e && e.parameter ? String(e.parameter.fmkey || '') : '';
  if (!isAuthorized_(supplied)) {
    return HtmlService.createHtmlOutput('<!doctype html><meta charset="utf-8"><p>Ledgerly sync is not connected. Check the private key in the URL.</p>');
  }
  const safeKey = JSON.stringify(supplied);
  const html = '<!doctype html><html><head><meta charset="utf-8"><base target="_top"></head><body>' +
    '<p id="message">Ledgerly bridge is ready.</p><script>' +
    'const fmKey=' + safeKey + ';' +
    'function send(data){window.top.postMessage(data,"*");}' +
    'window.addEventListener("message",function(event){' +
      'if(event.source!==window.parent)return;' +
      'const msg=event.data||{};' +
      'if(msg.type!=="LEDGERLY_SYNC_REQUEST"||typeof msg.nonce!=="string"||!msg.payload)return;' +
      'document.getElementById("message").textContent="Syncing to your Sheet…";' +
      'google.script.run.withSuccessHandler(function(result){send({type:"LEDGERLY_SYNC_RESULT",nonce:msg.nonce,result:result});})' +
        '.withFailureHandler(function(error){send({type:"LEDGERLY_SYNC_RESULT",nonce:msg.nonce,error:String(error&&error.message||error)});})' +
        '.syncFinanceManager(msg.payload,fmKey);' +
    '});' +
    'function announce(){send({type:"LEDGERLY_BRIDGE_READY"});}' +
    'announce();setInterval(announce,1000);' +
    '</script></body></html>';
  return HtmlService.createHtmlOutput(html).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/** Replace the contents of each app-managed tab with the browser snapshot. */
function syncFinanceManager(payload, suppliedKey) {
  if (!isAuthorized_(String(suppliedKey || ''))) throw new Error('The private key did not match. Check your Web app URL.');
  if (!payload || typeof payload !== 'object') throw new Error('The app sent an unreadable data snapshot.');
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const props = PropertiesService.getScriptProperties();
    const spreadsheetId = props.getProperty(SPREADSHEET_ID_PROPERTY);
    if (!spreadsheetId) throw new Error('The Sheet has not been set up yet. Open Extensions > Apps Script and run setupFinanceManager.');
    const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    const missing = REQUIRED_TABS.filter(function(name) { return !spreadsheet.getSheetByName(name); });
    if (missing.length) throw new Error('These Sheet tabs are missing or renamed: ' + missing.join(', ') + '. Rename them back exactly, then sync again.');

    let total = 0;
    let previousRecords = 0;
    const counts = {};
    REQUIRED_TABS.forEach(function(name) {
      const records = Array.isArray(payload[name]) ? payload[name] : [];
      const sheet = spreadsheet.getSheetByName(name);
      const currentRows = sheet.getDataRange().getValues();
      previousRecords += Math.max(0, currentRows.length - 1);
      writeRecords_(sheet, records);
      counts[name] = records.length;
      total += records.length;
    });
    SpreadsheetApp.flush();
    return { ok: true, recordsSynced: total, previousRecords: previousRecords, counts: counts, syncedAt: new Date().toISOString() };
  } catch (error) {
    throw new Error(plainError_(error));
  } finally {
    lock.releaseLock();
  }
}

function writeRecords_(sheet, records) {
  const fieldNames = [];
  records.forEach(function(record) {
    if (!record || typeof record !== 'object' || Array.isArray(record)) throw new Error('A record in tab "' + sheet.getName() + '" is not a valid item.');
    Object.keys(record).forEach(function(key) { if (fieldNames.indexOf(key) === -1) fieldNames.push(key); });
  });
  const headers = ['record_id', 'record_json'].concat(fieldNames.filter(function(key) { return key !== 'record_id' && key !== 'record_json'; }));
  const rows = records.map(function(record) {
    const id = Utilities.getUuid();
    const json = JSON.stringify(record);
    return [id, json].concat(headers.slice(2).map(function(key) { return safeCell_(record[key]); }));
  });
  sheet.clearContents();
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  if (rows.length) sheet.getRange(2, 1, rows.length, headers.length).setValues(rows);
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, headers.length);
}

function safeCell_(value) {
  if (value === null || value === undefined) return '';
  if (typeof value === 'object') return JSON.stringify(value);
  if (typeof value === 'string' && /^[=+@\-]/.test(value)) return "'" + value;
  return value;
}

function validateAccessKey_() {
  if (!isAuthorized_(ACCESS_KEY)) throw new Error('Replace ACCESS_KEY in Code.gs with your own random key of at least 32 letters or numbers before setup.');
}
function isAuthorized_(candidate) {
  return ACCESS_KEY !== 'REPLACE_WITH_YOUR_OWN_RANDOM_KEY_AT_LEAST_32_CHARACTERS' &&
    ACCESS_KEY.length >= 32 && candidate === ACCESS_KEY;
}
function plainError_(error) {
  const text = String(error && error.message || error || 'Unknown error').replace(/^Exception:\s*/i, '').slice(0, 350);
  if (/permission|authoriz|access denied/i.test(text)) return 'Google did not allow access. Open the Sheet, check sharing and approve the requested permission.';
  if (/not found|does not exist/i.test(text)) return 'The target Sheet could not be found. Run setupFinanceManager again from the correct Sheet.';
  return text;
}
