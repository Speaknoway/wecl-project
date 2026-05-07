const express = require("express");
const multer = require("multer");
const path = require("path");

const { asyncHandler } = require("../utils/asyncHandler");

const allowedMimeTypes = new Set([
  "image/jpeg",
  "image/png",
  "application/pdf",
  "video/mp4"
]);

function createFightRoutes({ fightController, auth, upload }) {
  const router = express.Router();
  const storage = multer.diskStorage({
    destination: upload.fightUploadsDir,
    filename(req, file, cb) {
      const ext = path.extname(file.originalname || "").toLowerCase();
      cb(null, `fight-${req.user.id}-${Date.now()}${ext}`);
    }
  });

  const fightUpload = multer({
    storage,
    limits: {
      fileSize: 20 * 1024 * 1024
    },
    fileFilter(req, file, cb) {
      if (!allowedMimeTypes.has(file.mimetype)) {
        cb(new Error("Arquivo inválido. Use JPG, PNG, PDF ou MP4."));
        return;
      }

      cb(null, true);
    }
  });

  router.get("/lutas", auth, asyncHandler(fightController.list));
  router.post("/lutas", auth, fightUpload.single("arquivo"), asyncHandler(fightController.create));

  return router;
}

module.exports = {
  createFightRoutes
};
