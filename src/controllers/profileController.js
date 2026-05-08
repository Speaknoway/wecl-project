function createProfileController({ profileService }) {
  async function dashboard(req, res, next) {
    try {
      const result = await profileService.getDashboard(req.user);
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  async function updateProfile(req, res, next) {
    try {
      const result = await profileService.updateProfile(req.user.id, req.body);
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  async function updatePassword(req, res, next) {
    try {
      const result = await profileService.updatePassword(req.user.id, req.body);
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  async function updatePhoto(req, res, next) {
    try {
      const result = await profileService.updateProfilePhoto(req.user.id, req.body);
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  return {
    dashboard,
    updateProfile,
    updatePassword,
    updatePhoto
  };
}

module.exports = {
  createProfileController
};
