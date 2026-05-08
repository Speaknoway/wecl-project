function createAuthMiddleware({ token }) {
  return function authenticate(req, res, next) {
    const authHeader = req.headers.authorization || "";
    if (!authHeader) {
      return res.status(401).json({ error: "Token não fornecido." });
    }

    const rawToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : authHeader;

    try {
      req.user = token.verifyToken(rawToken);
      next();
    } catch {
      res.status(403).json({ error: "Token inválido ou expirado." });
    }
  };
}

module.exports = {
  createAuthMiddleware
};
