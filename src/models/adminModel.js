function createAdminModel({ db }) {
  async function getTableColumns(tableName) {
    const rows = await db.query(
      `
        SELECT COLUMN_NAME
        FROM information_schema.COLUMNS
        WHERE TABLE_SCHEMA = current_schema() AND TABLE_NAME = $1
      `,
      [tableName]
    );
    return rows.map((row) => row.column_name);
  }

  async function findByLogin(loginValue) {
    const columns = await getTableColumns("administrador");
    const candidates = ["email", "usuario", "login", "nome"];
    const loginColumn = candidates.find((column) => columns.includes(column));

    if (!loginColumn) {
      throw new Error("Nenhuma coluna de login compatível foi encontrada na tabela administrador.");
    }

    const rows = await db.query(
      `SELECT * FROM administrador WHERE ${loginColumn} = $1 LIMIT 1`,
      [loginValue]
    );

    return {
      admin: rows[0] || null,
      columns,
      loginColumn
    };
  }

  async function findDashboardById(id) {
    const columns = await getTableColumns("administrador");
    const selectedFields = ["id", "email", "nome", "usuario", "login", "codigo"]
      .filter((field) => columns.includes(field));

    const rows = await db.query(
      `SELECT ${selectedFields.join(", ")} FROM administrador WHERE id = $1 LIMIT 1`,
      [id]
    );

    return {
      admin: rows[0] || null,
      columns
    };
  }

  return {
    getTableColumns,
    findByLogin,
    findDashboardById
  };
}

function extractAdminName(admin, columns) {
  const nameField = ["nome", "usuario", "login", "email"].find((column) => columns.includes(column));
  return (nameField && admin?.[nameField]) || "Administrador";
}

module.exports = {
  createAdminModel,
  extractAdminName
};
