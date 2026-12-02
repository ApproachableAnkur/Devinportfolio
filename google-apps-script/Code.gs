/**
 * Google Apps Script for storing portfolio contact form submissions in Google Sheets.
 *
 * Setup:
 *  1. Create a Google Sheet and add headers in row 1:
 *     Timestamp | Full Name | Email | Phone | Message
 *  2. Extensions > Apps Script, paste this file, and save.
 *  3. Deploy > New deployment > Web app
 *       Execute as: Me
 *       Who has access: Anyone
 *  4. Copy the Web App URL into VITE_GOOGLE_SCRIPT_URL (.env or Netlify env vars).
 */

const SHEET_NAME = 'Sheet1';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    const p = e.parameter;

    sheet.appendRow([
      p.submittedAt || new Date().toISOString(),
      sanitize(p.fullName),
      sanitize(p.email),
      sanitize(p.phone),
      sanitize(p.message),
    ]);

    return ContentService.createTextOutput(JSON.stringify({ result: 'success' })).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ result: 'error', error: String(error) })).setMimeType(
      ContentService.MimeType.JSON
    );
  } finally {
    lock.releaseLock();
  }
}

// Prevents spreadsheet formula injection.
function sanitize(value) {
  const text = String(value || '').slice(0, 5000);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}
