function createEnrollmentModel({ db }) {
  async function countActiveByCompetition(competitionId) {
    const rows = await db.query(
      "SELECT COUNT(*) AS total FROM inscricoes WHERE competicao_id = $1 AND status != 'cancelada'",
      [competitionId]
    );
    return Number(rows[0]?.total || 0);
  }

  async function create({ userId, competitionId }) {
    await db.query(
      "INSERT INTO inscricoes (usuario_id, competicao_id) VALUES ($1, $2)",
      [userId, competitionId]
    );
  }

  async function findByUser(userId) {
    return db.query(
      `
        SELECT i.id, i.status, i.inscrito_em, c.nome, c.data_evento, c.local, c.preco
        FROM inscricoes i
        JOIN competicoes c ON c.id = i.competicao_id
        WHERE i.usuario_id = $1
        ORDER BY c.data_evento ASC
      `,
      [userId]
    );
  }

  return {
    countActiveByCompetition,
    create,
    findByUser
  };
}

module.exports = {
  createEnrollmentModel
};
