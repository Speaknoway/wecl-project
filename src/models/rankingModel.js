function createRankingModel({ db }) {
  async function createForUser(userId) {
    await db.query("INSERT INTO rankings (usuario_id) VALUES ($1)", [userId]);
  }

  async function findTop(limit = 50) {
    return db.query(
      `
        SELECT r.pontos, r.competicoes_disputadas, r.vitorias, r.derrotas,
               u.nome, u.nickname, u.pais, u.tipo
        FROM rankings r
        JOIN usuarios u ON u.id = r.usuario_id
        WHERE u.ativo = TRUE
        ORDER BY r.pontos DESC
        LIMIT $1
      `,
      [limit]
    );
  }

  async function findTopByType(type, limit = 50) {
    return db.query(
      `
        SELECT r.pontos, r.competicoes_disputadas, r.vitorias, r.derrotas,
               u.nome, u.nickname, u.pais, u.tipo
        FROM rankings r
        JOIN usuarios u ON u.id = r.usuario_id
        WHERE u.ativo = TRUE AND u.tipo = $1
        ORDER BY r.pontos DESC
        LIMIT $2
      `,
      [type, limit]
    );
  }

  return {
    createForUser,
    findTop,
    findTopByType
  };
}

module.exports = {
  createRankingModel
};
