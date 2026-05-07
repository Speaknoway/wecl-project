function createCompetitionModel({ db }) {
  async function findActive() {
    return db.query("SELECT * FROM competicoes WHERE ativo = TRUE ORDER BY data_evento ASC");
  }

  async function findActiveById(id) {
    const rows = await db.query("SELECT * FROM competicoes WHERE id = $1 AND ativo = TRUE", [id]);
    return rows[0] || null;
  }

  return {
    findActive,
    findActiveById
  };
}

module.exports = {
  createCompetitionModel
};
