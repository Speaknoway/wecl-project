const { createHttpError } = require("../utils/httpError");

const VALID_RESULTS = new Set(["vitoria", "derrota", "empate"]);

function createFightService({ fightModel }) {
  async function listUserFights(userId) {
    return fightModel.findByUser(userId);
  }

  async function submitFight(userId, payload) {
    const adversario = String(payload.adversario || "").trim();
    const resultado = String(payload.resultado || "").trim();
    const data_luta = String(payload.data_luta || "").trim();

    if (!adversario || !resultado || !data_luta) {
      throw createHttpError(400, "Adversário, resultado e data são obrigatórios.");
    }

    if (!VALID_RESULTS.has(resultado)) {
      throw createHttpError(400, "Resultado inválido.");
    }

    const date = new Date(`${data_luta}T00:00:00`);
    if (Number.isNaN(date.getTime())) {
      throw createHttpError(400, "Data da luta inválida.");
    }

    await fightModel.create({
      userId,
      adversario,
      resultado,
      data_luta,
      evento: payload.evento,
      local: payload.local,
      modalidade: payload.modalidade,
      observacoes: payload.observacoes,
      arquivo_url: payload.arquivo_url
    });

    return { message: "Luta enviada para validação!" };
  }

  return {
    listUserFights,
    submitFight
  };
}

module.exports = {
  createFightService
};
