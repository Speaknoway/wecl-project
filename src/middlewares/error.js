function errorMiddleware(err, req, res, next) {
  if (res.headersSent) {
    next(err);
    return;
  }

  const statusCode = err.statusCode || (err.name === "MulterError" ? 400 : 500);
  const body = {
    error: err.message || "Erro interno no servidor."
  };

  if (Object.prototype.hasOwnProperty.call(err, "success")) {
    body.success = err.success;
  }

  if (statusCode >= 500) {
    console.error(err);
  }

  res.status(statusCode).json(body);
}

module.exports = {
  errorMiddleware
};
