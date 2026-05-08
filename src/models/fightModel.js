function createFightModel({ db }) {
  async function findByUser(userId) {
    return db.query(
      `
        SELECT id, adversario, resultado, evento, data_luta, local,
               modalidade, observacoes, arquivo_url, status, criado_em
        FROM lutas
        WHERE usuario_id = $1
        ORDER BY data_luta DESC, id DESC
      `,
      [userId]
    );
  }

  async function create(fight) {
    const rows = await db.query(
      `
        INSERT INTO lutas
        (usuario_id, adversario, resultado, evento, data_luta, local, modalidade, observacoes, arquivo_url)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING id
      `,
      [
        fight.userId,
        fight.adversario,
        fight.resultado,
        fight.evento || null,
        fight.data_luta,
        fight.local || null,
        fight.modalidade || null,
        fight.observacoes || null,
        fight.arquivo_url || null
      ]
    );

    return rows[0].id;
  }

  return {
    findByUser,
    create
  };
}

module.exports = {
  createFightModel
};
