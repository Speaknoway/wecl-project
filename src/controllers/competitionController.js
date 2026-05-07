function createCompetitionController({ competitionService }) {
  async function list(req, res, next) {
    try {
      const result = await competitionService.listActive();
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  async function getById(req, res, next) {
    try {
      const result = await competitionService.getActiveById(req.params.id);
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  async function enroll(req, res, next) {
    try {
      const result = await competitionService.enrollUser({
        userId: req.user.id,
        competitionId: req.params.id
      });
      res.status(201).json(result);
    } catch (err) {
      next(err);
    }
  }

  async function listMyEnrollments(req, res, next) {
    try {
      const result = await competitionService.listUserEnrollments(req.user.id);
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  return {
    list,
    getById,
    enroll,
    listMyEnrollments
  };
}

module.exports = {
  createCompetitionController
};
