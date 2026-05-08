function createRankingController({ rankingService }) {
  async function list(req, res, next) {
    try {
      const result = await rankingService.listTop();
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  async function listByType(req, res, next) {
    try {
      const result = await rankingService.listByType(req.query.tipo);
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  return {
    list,
    listByType
  };
}

module.exports = {
  createRankingController
};
