const crypto = require('crypto');
const { appendSheetRow, readSheetRows } = require('../config/googleSheets');

const USER_HEADERS = ['id', 'email', 'name', 'created_at'];

function normalizeEmail(email) {
  return email.toLowerCase().trim();
}

async function findUserByEmail(email) {
  const normalizedEmail = normalizeEmail(email);
  const users = await readSheetRows('users');
  return users.find((user) => user.email === normalizedEmail) || null;
}

async function createUser(email) {
  const normalizedEmail = normalizeEmail(email);
  const user = {
    id: crypto.randomUUID(),
    email: normalizedEmail,
    name: '',
    created_at: new Date().toISOString(),
  };

  await appendSheetRow('users', USER_HEADERS, user);
  return user;
}

async function findOrCreateByEmail(email) {
  let user = await findUserByEmail(email);
  if (user) return user;
  user = await createUser(email);
  return user;
}

module.exports = { findUserByEmail, createUser, findOrCreateByEmail };
