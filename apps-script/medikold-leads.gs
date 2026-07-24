/**
 * Medikold — Unified Lead Capture Apps Script
 */

const SPREADSHEET_ID = "1Pzam9upo3HB49E1glvAhWyzMLSs96fMYoXU2xAguQcY"; // Replace with your Sheet ID

function doPost(e) {
  return handleRequest(e);
}

function doGet(e) {
  if (e && e.parameter && Object.keys(e.parameter).length > 0) {
    return handleRequest(e);
  }

  return ContentService.createTextOutput(
    "Medikold lead capture script is running."
  ).setMimeType(ContentService.MimeType.TEXT);
}

function handleRequest(e) {
  try {
    const data = (e && e.parameter) || {};
    const sheetName = sanitizeSheetName(data.formType || "General Leads");

    const sheet = getOrCreateSheet(sheetName);
    appendRow(sheet, data);

    return ContentService.createTextOutput(
      JSON.stringify({ result: "success" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({
        result: "error",
        message: String(err),
      })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function sanitizeSheetName(name) {
  return String(name)
    .replace(/[\[\]\*\?\/\\:]/g, "")
    .substring(0, 100) || "General Leads";
}

function getSpreadsheet() {
  return SpreadsheetApp.openById(SPREADSHEET_ID);
}

function getOrCreateSheet(name) {
  const ss = getSpreadsheet();

  let sheet = ss.getSheetByName(name);

  if (!sheet) {
    sheet = ss.insertSheet(name);
  }

  return sheet;
}

function appendRow(sheet, data) {
  const preferredOrder = ["timestamp", "formType", "pageUrl"];
  const incomingKeys = Object.keys(data);

  let header;
  const lastCol = sheet.getLastColumn();

  if (sheet.getLastRow() === 0 || lastCol === 0) {
    const rest = incomingKeys.filter(
      (k) => !preferredOrder.includes(k)
    );

    header = preferredOrder
      .filter((k) => incomingKeys.includes(k))
      .concat(rest);

    sheet.getRange(1, 1, 1, header.length).setValues([header]);
    sheet.setFrozenRows(1);
  } else {
    header = sheet.getRange(1, 1, 1, lastCol).getValues()[0];

    const missing = incomingKeys.filter(
      (k) => !header.includes(k)
    );

    if (missing.length) {
      header = header.concat(missing);
      sheet.getRange(1, 1, 1, header.length).setValues([header]);
    }
  }

  const row = header.map((key) => data[key] ?? "");

  sheet
    .getRange(sheet.getLastRow() + 1, 1, 1, row.length)
    .setValues([row]);
}