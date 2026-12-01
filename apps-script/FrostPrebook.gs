/**
 * FROST Aura pre-bookings → Google Sheet
 * ---------------------------------------
 * Receives the /prebook form (application/x-www-form-urlencoded) and appends one row per pre-booking.
 *
 * Deploy (once):
 *  1. Create a Google Sheet named "FROST Aura Pre-bookings". Extensions → Apps Script. Paste this file.
 *  2. Run setup() once from the editor and approve the permissions. It creates the header row.
 *  3. Deploy → New deployment → Web app. Execute as: Me. Who has access: Anyone.
 *  4. Copy the web-app URL into PREBOOK_ENDPOINT in prebook.html and republish the page.
 *
 * The page also keeps posting email + a summary line to the existing master sheet, so nothing is lost
 * while this one is being set up.
 */
var SHEET_NAME = 'Pre-bookings';
var HEADERS = ['Received', 'Name', 'Email', 'Mobile', 'City', 'Edition', 'Quantity', 'Updates opt-in', 'Page', 'Status'];
var NOTIFY_EMAIL = 'contact@frostactive.in'; // set to '' to turn off the new-booking email

function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
}

function clean_(v, max) {
  v = String(v == null ? '' : v).replace(/[\r\n\t]+/g, ' ').trim();
  if (/^[=+\-@]/.test(v)) v = "'" + v; // stop formula injection
  return v.slice(0, max || 200);
}

function doPost(e) {
  var p = (e && e.parameter) || {};
  var email = clean_(p.email, 254);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: 'email' })).setMimeType(ContentService.MimeType.JSON);
  }
  var qty = Math.max(1, Math.min(10, parseInt(p.quantity, 10) || 1));
  var row = [new Date(), clean_(p.name, 120), email, clean_(p.phone, 20), clean_(p.city, 80),
             clean_(p.edition, 40), qty, p.updates === 'yes' ? 'yes' : 'no', clean_(p.page, 40), 'New'];
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    setup();
    SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME).appendRow(row);
  } finally {
    lock.releaseLock();
  }
  if (NOTIFY_EMAIL) {
    MailApp.sendEmail(NOTIFY_EMAIL, 'New FROST Aura pre-booking: ' + row[1] + ' (' + qty + ')',
      'Name: ' + row[1] + '\nEmail: ' + email + '\nMobile: ' + row[3] + '\nCity: ' + row[4] +
      '\nEdition: ' + row[5] + '\nQuantity: ' + qty + '\nUpdates: ' + row[7]);
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
