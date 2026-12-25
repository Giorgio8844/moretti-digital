// Moretti Digital quote requests -> Google Sheet.
// Paste into Extensions > Apps Script in your sheet, run "setup" once, then deploy as a web app.

const HEADERS = ['Received', 'Customer', 'Business type', 'Needs', 'Name', 'Business', 'Email', 'Phone', 'Message'];
const KEEP_MONTHS = 6;

function sheet_() {
  return SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
}

// Cuts long text and stops anything being run as a spreadsheet formula.
function clean_(value, max) {
  const text = String(value || '').trim().slice(0, max || 200);
  return /^[=+\-@\t\r]/.test(text) ? "'" + text : text;
}

function setup() {
  const sheet = sheet_();
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'deleteOld') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('deleteOld').timeBased().everyDays(1).atHour(3).create();
}

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (!p.name || !p.email || !p.trade) return ContentService.createTextOutput('ignored');

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = sheet_();
    sheet.appendRow([new Date(), false, clean_(p.trade), clean_(p.needs), clean_(p.name),
      clean_(p.business), clean_(p.email), clean_(p.phone, 40), clean_(p.message, 3000)]);
    sheet.getRange(sheet.getLastRow(), 2).insertCheckboxes();
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput('ok');
}

// Runs daily. Rows with "Customer" ticked are kept.
function deleteOld() {
  const sheet = sheet_();
  const limit = new Date();
  limit.setMonth(limit.getMonth() - KEEP_MONTHS);
  const rows = sheet.getDataRange().getValues();
  for (let i = rows.length - 1; i >= 1; i--) {
    if (rows[i][0] instanceof Date && rows[i][0] < limit && rows[i][1] !== true) sheet.deleteRow(i + 1);
  }
}
