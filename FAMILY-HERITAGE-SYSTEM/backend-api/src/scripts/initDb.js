try { require('dotenv').config(); } catch (e) {}

const { ensureSheet } = require('../config/googleSheets');

const SHEETS = [
  {
    name: 'users',
    headers: ['id', 'phone', 'name', 'created_at'],
  },
  {
    name: 'family_members',
    headers: [
      'id',
      'owner_user_id',
      'full_name',
      'preferred_name',
      'gender',
      'birth_date',
      'death_date',
      'birth_place',
      'biography',
      'photo_url',
      'created_at',
      'updated_at',
    ],
  },
  {
    name: 'family_relationships',
    headers: [
      'id',
      'owner_user_id',
      'from_member_id',
      'to_member_id',
      'relationship_type',
      'notes',
      'created_at',
    ],
  },
];

async function run() {
  try {
    await Promise.all(SHEETS.map((sheet) => ensureSheet(sheet.name, sheet.headers)));
    console.log('Google Sheets database initialized');
    process.exit(0);
  } catch (err) {
    console.error('Google Sheets init error', err);
    process.exit(1);
  }
}

run();
