function checkAccount_() {
  if (Session.getEffectiveUser().getEmail().toLowerCase() !== "nonakoding@gmail.com") {
    throw new Error("Jalankan skrip dengan akun nonakoding@gmail.com.");
  }
}

function setupNonakoding() {
  checkAccount_();
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const props = PropertiesService.getScriptProperties();
    const title = "Fullstack Vibe Coding Intensive 2027";
    let id = props.getProperty("SHEET_ID");
    if (!id) {
      const book = SpreadsheetApp.create("Pendaftaran — " + title);
      id = book.getId();
      props.setProperty("SHEET_ID", id);
    }
    const book = SpreadsheetApp.openById(id);
    const sheet = book.getSheetByName("Peserta") || book.getSheets()[0];
    if (!sheet.getLastRow()) {
      sheet.setName("Peserta");
      sheet.getRange("A1:U1").setValues([[
        "Waktu daftar (WIB)", "Nama lengkap", "Email", "WhatsApp", "Ide produk",
        "Aktivitas", "Domisili", "Pengalaman AI", "Pengalaman web", "Alat AI",
        "Jenis produk", "Kesiapan ide", "Tujuan", "Laptop", "Kehadiran",
        "Sumber informasi", "Catatan", "Nama pengirim", "Tagihan (Rp)",
        "Bukti transfer", "Status pembayaran"
      ]]);
    }
    if (sheet.getName() !== "Peserta" || sheet.getRange("U1").getValue() !== "Status pembayaran") {
      throw new Error("Periksa tab Peserta dan judul kolom sebelum melanjutkan.");
    }
    sheet.getRange("A1:U1").setBackground("#C4006A").setFontColor("#ffffff").setFontWeight("bold");
    sheet.setFrozenRows(1);
    sheet.setColumnWidths(1, 21, 200);
    sheet.getRange("U2:U").setDataValidation(SpreadsheetApp.newDataValidation()
      .requireValueInList(["Menunggu verifikasi", "Terverifikasi", "Perlu koreksi"], true)
      .setAllowInvalid(false).build());
    if (!props.getProperty("FOLDER_ID")) {
      const folder = DriveApp.createFolder("Bukti Transfer — " + title);
      props.setProperty("FOLDER_ID", folder.getId());
    }
    console.log(book.getUrl());
    console.log(DriveApp.getFolderById(props.getProperty("FOLDER_ID")).getUrl());
  } finally {
    lock.releaseLock();
  }
}

function doPost(e) {
  const p = JSON.parse(e.postData.contents);
  checkAccount_();
  const props = PropertiesService.getScriptProperties();
  const secret = props.getProperty("INTENSIVE_TOKEN");
  const reply = (ok, duplicate = false) => ContentService.createTextOutput(JSON.stringify({ok, duplicate})).setMimeType(ContentService.MimeType.JSON);
  if (!secret || p.token !== secret || !p.proof || !p.sender || !p.amount) return reply(false);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.openById(props.getProperty("SHEET_ID")).getSheetByName("Peserta");
    const last = sheet.getLastRow();
    if (!last || sheet.getRange("C1").getValue() !== "Email" ||
        sheet.getRange("U1").getValue() !== "Status pembayaran") return reply(false);
    if (last > 1 && sheet.getRange(2, 3, last - 1).createTextFinder(p.email)
        .matchEntireCell(true).matchCase(false).findNext()) return reply(false, true);
    const time = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyy-MM-dd HH:mm:ss");
    const values = [time, p.name, p.email, "+" + p.phone, p.idea, p.occupation, p.city,
      p.familiarity, p.experience, p.tools, p.product, p.readiness, p.goals, p.laptop,
      p.attendance, p.source, p.notes, p.sender].map(value => value ? "'" + value : "");
    const folder = DriveApp.getFolderById(props.getProperty("FOLDER_ID"));
    const blob = Utilities.newBlob(Utilities.base64Decode(p.proof), "image/jpeg", Utilities.getUuid() + ".jpg");
    const file = folder.createFile(blob);
    try {
      sheet.getRange(last + 1, 1, 1, 21).setValues([[...values, p.amount, file.getUrl(), "Menunggu verifikasi"]]);
    } catch (error) {
      file.setTrashed(true);
      throw error;
    }
    SpreadsheetApp.flush();
    return reply(true);
  } finally {
    lock.releaseLock();
  }
}
