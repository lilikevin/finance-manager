/**
 * Ledgerly Google Sheets bridge.
 * Bind this script to your own spreadsheet, set a private ACCESS_KEY, run
 * setupFinanceManager(), then deploy as a Web app.
 * Never publish your real key or Web app URL.
 */
const ACCESS_KEY = 'REPLACE_WITH_YOUR_OWN_RANDOM_KEY_AT_LEAST_32_CHARACTERS';
const REQUIRED_TABS = [
  'accounts', 'journal', 'transfers', 'statements', 'statementLines', 'recurring',
  'policies', 'tax', 'valuations', 'points', 'archives', 'sourceChecks', 'changeLog', 'cardGuide'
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
  return 'Ready. Created or checked all Ledgerly tabs, including sourceChecks, changeLog, and cardGuide.';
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
    'function result(type,nonce,value,error){const m={type:type,nonce:nonce};if(error)m.error=String(error&&error.message||error);else m.result=value;send(m);}' +
    'window.addEventListener("message",function(event){' +
      'if(event.source!==window.parent)return;' +
      'const msg=event.data||{};' +
      'if(typeof msg.nonce!=="string")return;' +
      'if(msg.type==="LEDGERLY_PREVIEW_REQUEST"){' +
        'document.getElementById("message").textContent="Checking Sheet row counts…";' +
        'google.script.run.withSuccessHandler(function(value){result("LEDGERLY_PREVIEW_RESULT",msg.nonce,value);}).withFailureHandler(function(error){result("LEDGERLY_PREVIEW_RESULT",msg.nonce,null,error);}).previewFinanceManager(msg.writeCounts,fmKey);return;' +
      '}' +
      'if(msg.type==="LEDGERLY_BACKUP_REQUEST"){' +
        'document.getElementById("message").textContent="Preparing backup…";' +
        'google.script.run.withSuccessHandler(function(value){result("LEDGERLY_BACKUP_RESULT",msg.nonce,value);}).withFailureHandler(function(error){result("LEDGERLY_BACKUP_RESULT",msg.nonce,null,error);}).backupFinanceManager(msg.expectedSheetCounts,msg.expectedSignatures,fmKey);return;' +
      '}' +
      'if(msg.type==="LEDGERLY_SYNC_REQUEST"&&msg.payload){' +
        'document.getElementById("message").textContent="Writing to your Sheet…";' +
        'google.script.run.withSuccessHandler(function(value){result("LEDGERLY_SYNC_RESULT",msg.nonce,value);}).withFailureHandler(function(error){result("LEDGERLY_SYNC_RESULT",msg.nonce,null,error);}).syncFinanceManager(msg.payload,fmKey,msg.expectedSheetCounts,msg.expectedSignatures);' +
      '}' +
    '});' +
    'function announce(){send({type:"LEDGERLY_BRIDGE_READY"});}' +
    'announce();setInterval(announce,1000);' +
    '</script></body></html>';
  return HtmlService.createHtmlOutput(html).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/** Read-only preview: only numeric counts are sent from the browser. */
function previewFinanceManager(writeCounts, suppliedKey) {
  if (!isAuthorized_(String(suppliedKey || ''))) throw new Error('The private key did not match. Check your Web app URL.');
  if (!writeCounts || typeof writeCounts !== 'object') throw new Error('The app did not send tab row counts.');
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const spreadsheet = openManagedSpreadsheet_();
    const tabs = [];
    const signatures = {};
    REQUIRED_TABS.forEach(function(name) {
      const writeRows = Number(writeCounts[name]);
      if (!Number.isInteger(writeRows) || writeRows < 0) throw new Error('The app sent an invalid row count for tab "' + name + '".');
      const snapshot = sheetSnapshot_(spreadsheet.getSheetByName(name));
      tabs.push({ name: name, sheetRows: snapshot.rowCount, writeRows: writeRows });
      signatures[name] = snapshot.signature;
    });
    return { ok: true, tabs: tabs, sheetSignatures: signatures, checkedAt: new Date().toISOString() };
  } catch (error) {
    throw new Error(plainError_(error));
  } finally {
    lock.releaseLock();
  }
}

/** Export a backup of every current app-managed Sheet tab before any overwrite. */
function backupFinanceManager(expectedSheetCounts, expectedSignatures, suppliedKey) {
  if (!isAuthorized_(String(suppliedKey || ''))) throw new Error('The private key did not match. Check your Web app URL.');
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const spreadsheet = openManagedSpreadsheet_();
    const snapshots = verifyPreviewSnapshot_(spreadsheet, expectedSheetCounts, expectedSignatures);
    const tabs = {};
    const counts = {};
    REQUIRED_TABS.forEach(function(name) {
      tabs[name] = { values: snapshots[name].values, formulas: snapshots[name].formulas };
      counts[name] = snapshots[name].rowCount;
    });
    return { ok: true, tabs: tabs, counts: counts, backedUpAt: new Date().toISOString() };
  } catch (error) {
    throw new Error(plainError_(error));
  } finally {
    lock.releaseLock();
  }
}

/** Write only after a fresh preview, a downloaded backup, and the app's final confirmation. */
function syncFinanceManager(payload, suppliedKey, expectedSheetCounts, expectedSignatures) {
  if (!isAuthorized_(String(suppliedKey || ''))) throw new Error('The private key did not match. Check your Web app URL.');
  if (!payload || typeof payload !== 'object') throw new Error('The app sent an unreadable data snapshot.');
  const invalidTabs = REQUIRED_TABS.filter(function(name) { return !Array.isArray(payload[name]); });
  if (invalidTabs.length) throw new Error('The app snapshot is incomplete for these tabs: ' + invalidTabs.join(', ') + '. Nothing was written.');
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const spreadsheet = openManagedSpreadsheet_();
    const snapshots = verifyPreviewSnapshot_(spreadsheet, expectedSheetCounts, expectedSignatures);
    // Validate every row before the first destructive write.
    REQUIRED_TABS.forEach(function(name) {
      payload[name].forEach(function(record, index) {
        if (!record || typeof record !== 'object' || Array.isArray(record)) throw new Error('A record in tab "' + name + '" is not a valid item. Nothing was written.');
        validateRecordSize_(name, index, record);
      });
    });
    let total = 0;
    let previousRecords = 0;
    const counts = {};
    const previousCounts = {};
    try {
      REQUIRED_TABS.forEach(function(name) {
        const records = payload[name];
        const sheet = spreadsheet.getSheetByName(name);
        previousCounts[name] = snapshots[name].rowCount;
        previousRecords += snapshots[name].rowCount;
        writeRecords_(sheet, records);
        counts[name] = records.length;
        total += records.length;
      });
      SpreadsheetApp.flush();
    } catch (writeError) {
      const rollbackErrors = [];
      REQUIRED_TABS.forEach(function(name) {
        try { restoreSheetSnapshot_(spreadsheet.getSheetByName(name), snapshots[name]); }
        catch (rollbackError) { rollbackErrors.push(name + ': ' + plainError_(rollbackError)); }
      });
      try { SpreadsheetApp.flush(); } catch (flushError) { rollbackErrors.push('flush: ' + plainError_(flushError)); }
      if (rollbackErrors.length) throw new Error('Sync failed: ' + plainError_(writeError) + '. Rollback failed for ' + rollbackErrors.join('; ') + '. Check every Sheet tab and restore from the exported backup if needed.');
      throw new Error('Sync failed: ' + plainError_(writeError) + '. All original tab contents were restored.');
    }
    return { ok: true, recordsSynced: total, previousRecords: previousRecords, previousCounts: previousCounts, counts: counts, syncedAt: new Date().toISOString() };
  } catch (error) {
    throw new Error(plainError_(error));
  } finally {
    lock.releaseLock();
  }
}

function openManagedSpreadsheet_() {
  const props = PropertiesService.getScriptProperties();
  const spreadsheetId = props.getProperty(SPREADSHEET_ID_PROPERTY);
  if (!spreadsheetId) throw new Error('The Sheet has not been set up yet. Open Extensions > Apps Script and run setupFinanceManager.');
  const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  const missing = REQUIRED_TABS.filter(function(name) { return !spreadsheet.getSheetByName(name); });
  if (missing.length) throw new Error('These Sheet tabs are missing or renamed: ' + missing.join(', ') + '. Rename them back exactly, then sync again.');
  return spreadsheet;
}

function sheetSnapshot_(sheet) {
  const range = sheet.getDataRange();
  const values = range.getDisplayValues();
  const rawValues = range.getValues();
  const formulas = range.getFormulas();
  const fingerprint = JSON.stringify({ values: values, formulas: formulas });
  const signature = Utilities.base64Encode(Utilities.computeHmacSha256Signature(fingerprint, ACCESS_KEY, Utilities.Charset.UTF_8));
  return { rowCount: Math.max(0, sheet.getLastRow() - 1), values: values, rawValues: rawValues, formulas: formulas, signature: signature };
}

function verifyPreviewSnapshot_(spreadsheet, expectedCounts, expectedSignatures) {
  if (!expectedCounts || typeof expectedCounts !== 'object' || !expectedSignatures || typeof expectedSignatures !== 'object') {
    throw new Error('The Sheet changed after preview or the preview details are missing. Start Sync again to review the new counts.');
  }
  const snapshots = {};
  REQUIRED_TABS.forEach(function(name) {
    const snapshot = sheetSnapshot_(spreadsheet.getSheetByName(name));
    if (Number(expectedCounts[name]) !== snapshot.rowCount || String(expectedSignatures[name] || '') !== snapshot.signature) {
      throw new Error('The Sheet changed after preview. Start Sync again to review the new counts.');
    }
    snapshots[name] = snapshot;
  });
  return snapshots;
}

function restoreSheetSnapshot_(sheet, snapshot) {
  const values = snapshot.rawValues && snapshot.rawValues.length ? snapshot.rawValues : (snapshot.values && snapshot.values.length ? snapshot.values : [['']]);
  const formulas = snapshot.formulas && snapshot.formulas.length ? snapshot.formulas : [['']];
  const width = Math.max(1, ...values.map(function(row) { return row.length; }), ...formulas.map(function(row) { return row.length; }));
  const height = Math.max(1, values.length, formulas.length);
  const paddedValues = Array.from({length: height}, function(_, r) { return Array.from({length: width}, function(__, c) { return values[r] && values[r][c] !== undefined ? values[r][c] : ''; }); });
  const paddedFormulas = Array.from({length: height}, function(_, r) { return Array.from({length: width}, function(__, c) { return formulas[r] && formulas[r][c] !== undefined ? formulas[r][c] : ''; }); });
  sheet.clearContents();
  sheet.getRange(1, 1, height, width).setValues(paddedValues);
  if (paddedFormulas.some(function(row) { return row.some(Boolean); })) sheet.getRange(1, 1, height, width).setFormulas(paddedFormulas);
}

function validateRecordSize_(tabName, index, record) {
  const json = JSON.stringify(record);
  if (json.length > 45000) throw new Error('A record in tab "' + tabName + '" (row ' + (index + 1) + ') is too large for one Google Sheets cell (' + json.length + ' characters). Nothing was written. Export the full workspace backup and reduce or split this record before syncing.');
  Object.keys(record).forEach(function(field) {
    const value = safeCell_(record[field]);
    if (typeof value === 'string' && value.length > 45000) throw new Error('Field "' + field + '" in tab "' + tabName + '" (row ' + (index + 1) + ') is too large for one Google Sheets cell. Nothing was written.');
  });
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
