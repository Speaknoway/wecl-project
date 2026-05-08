require("dotenv").config();

const { createApp } = require("./src/app");
const { createContainer } = require("./src/container");
const { runMigrations } = require("./src/database/migrate");

async function bootstrap() {
  const container = createContainer();
  const PORT = process.env.PORT || 3000;

  container.upload.ensureUploadDirs();

  try {
    await container.db.connectDb();
    await runMigrations({ db: container.db });
    await container.db.ensureSchema();
  } catch (err) {
    console.error("Erro ao inicializar PostgreSQL:", err.message);
    process.exit(1);
  }

  const app = createApp(container);
  app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
  });
}

bootstrap();
