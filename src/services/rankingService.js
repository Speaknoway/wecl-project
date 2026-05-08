const { createHttpError } = require("../utils/httpError");

function createRankingService({ rankingModel }) {
  async function listTop() {
    return rankingModel.findTop(50);
  }

  async function listByType(type) {
    if (!type) {
      throw createHttpError(400, "Informe o tipo de atleta.");
    }

    return rankingModel.findTopByType(type, 50);
  }

  return {
    listTop,
    listByType
  };
}

module.exports = {
  createRankingService
};
