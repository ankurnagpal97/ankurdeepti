/**
 * RSVP receiver for the wedding invitation.
 * Paste this into Extensions → Apps Script of your RSVP Google Sheet, then Deploy → New deployment → Web app.
 * Every RSVP becomes one row in the "RSVPs" tab.
 */
const SHEET_NAME = 'RSVPs';
const HEADERS = ['Received at', 'Name', 'Phone', 'Attending', 'Guests', 'Events', 'Message', 'Design'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);   // two guests submitting at the same moment won't overwrite each other
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(HEADERS);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
      sh.setFrozenRows(1);
    }
    const p = (e && e.parameter) || {};
    const clean = v => String(v || '').slice(0, 1000).replace(/^[=+\-@]/, "'$&");   // block formula injection
    sh.appendRow([new Date(), clean(p.name), clean(p.phone), clean(p.attending), Number(p.guests) || 0,
                  clean(p.events), clean(p.message), clean(p.design)]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// Opening the web-app URL in a browser shows this, so you can check the deployment is live.
function doGet() {
  return ContentService.createTextOutput('RSVP endpoint is live.');
}
