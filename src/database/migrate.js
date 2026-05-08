const fs = require("fs");
const path = require("path");

const migrationsDir = path.join(__dirname, "migrations");

async function runMigrations({ db, logger = console } = {}) {
  if (!db?.pool) {
    throw new Error("Pool do PostgreSQL nao informado para executar migrations.");
  }

  const client = await db.pool.connect();

  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        id SERIAL PRIMARY KEY,
        filename VARCHAR(255) NOT NULL UNIQUE,
        executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    const files = fs
      .readdirSync(migrationsDir)
      .filter((file) => file.endsWith(".sql"))
      .sort();

    for (const file of files) {
      const alreadyApplied = await client.query(
        "SELECT 1 FROM schema_migrations WHERE filename = $1 LIMIT 1",
        [file]
      );

      if (alreadyApplied.rowCount > 0) {
        continue;
      }

      const sql = fs.readFileSync(path.join(migrationsDir, file), "utf8");

      await client.query("BEGIN");
      try {
        await client.query(sql);
        await client.query("INSERT INTO schema_migrations (filename) VALUES ($1)", [file]);
        await client.query("COMMIT");
        logger.log(`Migration aplicada: ${file}`);
      } catch (err) {
        await client.query("ROLLBACK");
        throw err;
      }
    }
  } finally {
    client.release();
  }
}

if (require.main === module) {
  require("dotenv").config();

  const db = require("../config/db");

  runMigrations({ db })
    .then(async () => {
      await db.pool.end();
    })
    .catch(async (err) => {
      console.error("Erro ao executar migrations:", err);
      await db.pool.end();
      process.exit(1);
    });
}

module.exports = {
  runMigrations
};
