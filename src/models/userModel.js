function createUserModel({ db }) {
  async function findByEmail(email) {
    const rows = await db.query("SELECT * FROM usuarios WHERE email = $1", [email]);
    return rows[0] || null;
  }

  async function create(user) {
    const result = await db.query(
      `
        INSERT INTO usuarios
        (nome, email, senha, tipo, nivel, telefone, nickname, pais, cidade, instagram, objetivo, disponivel)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
        RETURNING id
      `,
      [
        user.nome,
        user.email,
        user.senha,
        user.tipo,
        user.nivel || null,
        user.telefone || null,
        user.nickname || null,
        user.pais || null,
        user.cidade || null,
        user.instagram || null,
        user.objetivo || null,
        user.disponibilidade === undefined ? true : Boolean(Number(user.disponibilidade))
      ]
    );

    return result[0].id;
  }

  async function findDashboardById(id) {
    const rows = await db.query(
      `
        SELECT u.*, r.pontos, r.competicoes_disputadas, r.vitorias, r.derrotas
        FROM usuarios u
        LEFT JOIN rankings r ON r.usuario_id = u.id
        WHERE u.id = $1
        LIMIT 1
      `,
      [id]
    );

    return rows[0] || null;
  }

  async function updateProfile(id, data) {
    const allowedFields = [
      "nome",
      "nickname",
      "telefone",
      "pais",
      "cidade",
      "instagram",
      "objetivo",
      "nivel"
    ];

    const updates = [];
    const values = [];

    allowedFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(data, field)) {
        updates.push(`${field} = $${values.length + 1}`);
        values.push(data[field] || null);
      }
    });

    if (!updates.length) {
      return false;
    }

    values.push(id);
    await db.query(`UPDATE usuarios SET ${updates.join(", ")} WHERE id = $${values.length}`, values);
    return true;
  }

  async function findPasswordById(id) {
    const rows = await db.query("SELECT senha FROM usuarios WHERE id = $1", [id]);
    return rows[0] || null;
  }

  async function updatePassword(id, hashedPassword) {
    await db.query("UPDATE usuarios SET senha = $1 WHERE id = $2", [hashedPassword, id]);
  }

  async function findProfilePhotoById(id) {
    const rows = await db.query("SELECT foto_perfil FROM usuarios WHERE id = $1", [id]);
    return rows[0]?.foto_perfil || null;
  }

  async function updateProfilePhoto(id, photoPath) {
    await db.query("UPDATE usuarios SET foto_perfil = $1 WHERE id = $2", [photoPath, id]);
  }

  return {
    findByEmail,
    create,
    findDashboardById,
    updateProfile,
    findPasswordById,
    updatePassword,
    findProfilePhotoById,
    updateProfilePhoto
  };
}

module.exports = {
  createUserModel
};
