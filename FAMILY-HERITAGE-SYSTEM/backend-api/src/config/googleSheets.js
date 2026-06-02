const { google } = require('googleapis');

const SCOPES = ['https://www.googleapis.com/auth/spreadsheets'];
let authClient;
let sheetsClient;

function getSpreadsheetId() {
  if (!process.env.GOOGLE_SHEETS_SPREADSHEET_ID) {
    throw new Error('GOOGLE_SHEETS_SPREADSHEET_ID is required');
  }

  return process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
}

function getCredentials() {
  if (process.env.GOOGLE_SERVICE_ACCOUNT_JSON) {
    try {
      return JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
    } catch (err) {
      throw new Error(`Invalid GOOGLE_SERVICE_ACCOUNT_JSON: ${err.message}`);
    }
  }

  if (!process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || !process.env.GOOGLE_PRIVATE_KEY) {
    throw new Error('Google service account credentials are required');
  }

  return {
    client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
  };
}

function getAuth() {
  if (authClient) return authClient;

  authClient = new google.auth.GoogleAuth({
    credentials: getCredentials(),
    scopes: SCOPES,
  });

  return authClient;
}

function getSheetsClient() {
  if (sheetsClient) return sheetsClient;

  sheetsClient = google.sheets({ version: 'v4', auth: getAuth() });
  return sheetsClient;
}

function mapRows(values = []) {
  const [headers = [], ...rows] = values;
  return rows
    .filter((row) => row.some((cell) => cell !== ''))
    .map((row) => headers.reduce((record, header, index) => {
      record[header] = row[index] || null;
      return record;
    }, {}));
}

async function readSheetRows(sheetName) {
  const sheets = getSheetsClient();
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: getSpreadsheetId(),
    range: `${sheetName}!A:Z`,
  });

  return mapRows(response.data.values || []);
}

async function appendSheetRow(sheetName, headers, row) {
  const sheets = getSheetsClient();
  const values = headers.map((header) => row[header] ?? '');

  await sheets.spreadsheets.values.append({
    spreadsheetId: getSpreadsheetId(),
    range: `${sheetName}!A:Z`,
    valueInputOption: 'USER_ENTERED',
    insertDataOption: 'INSERT_ROWS',
    requestBody: { values: [values] },
  });

  return row;
}

async function ensureSheet(sheetName, headers) {
  const sheets = getSheetsClient();
  const spreadsheetId = getSpreadsheetId();
  const metadata = await sheets.spreadsheets.get({ spreadsheetId });
  const sheetExists = metadata.data.sheets.some((sheet) => (
    sheet.properties.title === sheetName
  ));

  if (!sheetExists) {
    await sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: {
        requests: [{ addSheet: { properties: { title: sheetName } } }],
      },
    });
  }

  const headerResponse = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: `${sheetName}!1:1`,
  });

  if (!headerResponse.data.values || !headerResponse.data.values[0]) {
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `${sheetName}!A1`,
      valueInputOption: 'RAW',
      requestBody: { values: [headers] },
    });
  }
}

module.exports = {
  readSheetRows,
  appendSheetRow,
  ensureSheet,
};
