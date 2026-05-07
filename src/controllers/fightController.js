function createFightController({ fightService }) {
  async function list(req, res) {
    const fights = await fightService.listUserFights(req.user.id);
    res.json(fights);
  }

  async function create(req, res) {
    const result = await fightService.submitFight(req.user.id, {
      ...req.body,
      arquivo_url: req.file ? `/uploads/fights/${req.file.filename}` : null
    });

    res.status(201).json(result);
  }

  return {
    list,
    create
  };
}

module.exports = {
  createFightController
};
