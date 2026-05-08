const express = require("express");

function createCompetitionRoutes({ competitionController, auth }) {
  const router = express.Router();

  router.get("/competicoes", competitionController.list);
  router.get("/competicoes/:id", competitionController.getById);
  router.post("/competicoes/:id/inscrever", auth, competitionController.enroll);
  router.get("/minhas-inscricoes", auth, competitionController.listMyEnrollments);

  return router;
}

module.exports = {
  createCompetitionRoutes
};
