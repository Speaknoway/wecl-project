const { createHttpError } = require("../utils/httpError");

function createCompetitionService({ competitionModel, enrollmentModel }) {
  async function listActive() {
    return competitionModel.findActive();
  }

  async function getActiveById(id) {
    const competition = await competitionModel.findActiveById(id);
    if (!competition) {
      throw createHttpError(404, "Competição não encontrada.");
    }

    return competition;
  }

  async function enrollUser({ userId, competitionId }) {
    const competition = await getActiveById(competitionId);
    const enrolled = await enrollmentModel.countActiveByCompetition(competitionId);

    if (competition.max_participantes && enrolled >= competition.max_participantes) {
      throw createHttpError(400, "Competição sem vagas disponíveis.");
    }

    try {
      await enrollmentModel.create({ userId, competitionId });
    } catch (err) {
      if (err.code === "23505") {
        throw createHttpError(409, "Você já está inscrito nesta competição.");
      }
      throw err;
    }

    return { message: "Inscrição realizada com sucesso!" };
  }

  async function listUserEnrollments(userId) {
    return enrollmentModel.findByUser(userId);
  }

  return {
    listActive,
    getActiveById,
    enrollUser,
    listUserEnrollments
  };
}

module.exports = {
  createCompetitionService
};
