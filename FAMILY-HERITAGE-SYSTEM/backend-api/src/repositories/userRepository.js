const crypto = require('crypto');
const { appendSheetRow, readSheetRows } = require('../config/googleSheets');

const USER_HEADERS = ['id', 'phone', 'name', 'created_at'];

async function findUserByPhone(phone) {
  const users = await readSheetRows('users');
  return users.find((user) => user.phone === phone) || null;
}

async function createUser(phone) {
  const user = {
    id: crypto.randomUUID(),
    phone,
    name: '',
    created_at: new Date().toISOString(),
  };

  await appendSheetRow('users', USER_HEADERS, user);
  return user;
}

async function findOrCreateByPhone(phone) {
  let user = await findUserByPhone(phone);
  if (user) return user;
  user = await createUser(phone);
  return user;
}

module.exports = { findUserByPhone, createUser, findOrCreateByPhone };
