function createAuthController({ authService }) {
  async function register(req, res, next) {
    try {
      const result = await authService.register(req.body);
      res.status(201).json(result);
    } catch (err) {
      if (!err.statusCode) {
        console.error(err);
        err.statusCode = 500;
        err.message = "Erro no servidor.";
      }
      next(err);
    }
  }

  async function login(req, res, next) {
    try {
      const result = await authService.login(req.body);
      res.json(result);
    } catch (err) {
      if (!err.statusCode) {
        if (req.body?.loginType === "admin") {
          console.error("[LOGIN DEBUG][BACK][ADMIN] Erro no login admin:", err);
          err.message = "Erro ao validar administrador.";
        } else {
          console.error("[LOGIN DEBUG][BACK][CLIENTE] Erro ao consultar usuarios:", err);
          err.message = "Erro interno no servidor.";
        }
        err.statusCode = 500;
        err.success = false;
      }
      next(err);
    }
  }

  return {
    register,
    login
  };
}

module.exports = {
  createAuthController
};
