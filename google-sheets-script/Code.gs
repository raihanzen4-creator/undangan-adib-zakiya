/**
 * ============================================================================
 * GOOGLE APPS SCRIPT — BACKEND GRATIS UNTUK RSVP & WISH (UCAPAN)
 * ============================================================================
 * Cara pasang (2 menit):
 * 1. Buat Google Sheets baru di Google Drive (misal: "RSVP & Wish - Nadia & Raka")
 * 2. Klik menu: Extensions > Apps Script
 * 3. Hapus kode lama, paste seluruh kode ini, lalu klik Save
 * 4. Klik Deploy > New deployment > pilih type "Web app"
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Klik Deploy, izinkan akses, lalu copy URL Web App-nya
 * 6. Tempel URL Web App tersebut ke file data.js pada bagian:
 *    integrations.googleSheetsUrl
 * ============================================================================
 */

function getOrCreateSheet(name, headers) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  }
  return sheet;
}

// Mengambil daftar Wish (Ucapan) agar tampil langsung di website undangan
function doGet(e) {
  try {
    var sheet = getOrCreateSheet('Wish', ['Timestamp', 'Name', 'Message']);
    var rows = sheet.getDataRange().getValues();
    var wishes = [];

    for (var i = rows.length - 1; i >= 1; i--) {
      if (rows[i][1] || rows[i][2]) {
        wishes.push({
          timestamp: rows[i][0] ? new Date(rows[i][0]).toISOString() : '',
          name: String(rows[i][1] || ''),
          message: String(rows[i][2] || ''),
        });
      }
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, wishes: wishes }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Menerima kiriman form RSVP atau Wish dari website undangan
function doPost(e) {
  try {
    var payload = JSON.parse(e.postData.contents || '{}');
    var type = payload.type;
    var now = new Date();

    if (type === 'rsvp') {
      var rsvpSheet = getOrCreateSheet('RSVP', ['Timestamp', 'Name', 'Presence', 'Guests']);
      rsvpSheet.appendRow([
        now,
        String(payload.name || '').trim(),
        String(payload.presence || '').trim(),
        Number(payload.guests || 1),
      ]);
      return ContentService
        .createTextOutput(JSON.stringify({ ok: true, saved: 'rsvp' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    if (type === 'wish') {
      var wishSheet = getOrCreateSheet('Wish', ['Timestamp', 'Name', 'Message']);
      wishSheet.appendRow([
        now,
        String(payload.name || '').trim(),
        String(payload.message || '').trim(),
      ]);
      return ContentService
        .createTextOutput(JSON.stringify({ ok: true, saved: 'wish' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: 'Unknown type' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
