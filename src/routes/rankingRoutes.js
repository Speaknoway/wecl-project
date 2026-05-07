const express = require("express");

function createRankingRoutes({ rankingController }) {
  const router = express.Router();

  router.get("/rankings", rankingController.list);
  router.get("/rankings/por-tipo", rankingController.listByType);

  return router;
}

module.exports = {
  createRankingRoutes
};
