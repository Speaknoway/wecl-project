const express = require("express");
const cors = require("cors");
const path = require("path");

function createApp({ routes, upload, errorMiddleware }) {
  const app = express();
  const publicDir = path.join(__dirname, "..", "public");

  app.use(cors());
  app.use(express.json({ limit: "10mb" }));
  app.use("/uploads", express.static(upload.uploadsDir));
  app.use(express.static(publicDir));

  routes.forEach((route) => app.use(route));
  app.use(errorMiddleware);

  return app;
}

module.exports = {
  createApp
};
