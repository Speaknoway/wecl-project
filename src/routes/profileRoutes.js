const express = require("express");

function createProfileRoutes({ profileController, auth }) {
  const router = express.Router();

  router.get("/dashboard", auth, profileController.dashboard);
  router.put("/perfil", auth, profileController.updateProfile);
  router.put("/perfil/senha", auth, profileController.updatePassword);
  router.post("/perfil/foto", auth, profileController.updatePhoto);

  return router;
}

module.exports = {
  createProfileRoutes
};
