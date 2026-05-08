const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT || 5432),
  max: 10
});

async function connectDb() {
  const client = await pool.connect();
  client.release();
  console.log("PostgreSQL conectado");
}

async function query(sql, params = []) {
  const result = await pool.query(sql, params);
  return result.rows;
}

async function ensureSchema() {
  try {
    await query("ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS foto_perfil VARCHAR(255) DEFAULT NULL");
  } catch (err) {
    console.error("Erro ao garantir coluna foto_perfil:", err.message);
  }
}

module.exports = {
  pool,
  connectDb,
  ensureSchema,
  query
};
