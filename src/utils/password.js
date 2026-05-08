const bcrypt = require("bcrypt");

async function hashPassword(password) {
  return bcrypt.hash(password, 10);
}

async function comparePassword(plainText, hashedValue) {
  return bcrypt.compare(plainText, hashedValue);
}

async function validateSecret(input, storedValue) {
  if (!storedValue) return false;

  const inputText = String(input ?? "").trim();
  const storedText = String(storedValue ?? "").trim();

  if (!inputText || !storedText) return false;
  if (inputText === storedText) return true;

  try {
    return await comparePassword(inputText, storedText);
  } catch {
    return false;
  }
}

module.exports = {
  hashPassword,
  comparePassword,
  validateSecret
};
