const fs = require("fs");
const path = require("path");

function createUploadUtils({ rootDir, baseUrl }) {
  const uploadsDir = path.join(rootDir, "uploads");
  const profileUploadsDir = path.join(uploadsDir, "profiles");
  const fightUploadsDir = path.join(uploadsDir, "fights");

  function ensureUploadDirs() {
    fs.mkdirSync(profileUploadsDir, { recursive: true });
    fs.mkdirSync(fightUploadsDir, { recursive: true });
  }

  function publicProfilePhotoUrl(relPath) {
    return relPath ? `${baseUrl}${relPath.replace(/\\/g, "/")}` : null;
  }

  function saveProfileImageBase64({ imageData, userId, fileName = "foto-perfil" }) {
    const match = String(imageData || "").match(/^data:(image\/(?:png|jpeg|jpg|webp));base64,(.+)$/);
    if (!match) {
      throw new Error("Formato de imagem inválido. Use PNG, JPG ou WEBP.");
    }

    const mime = match[1];
    const base64 = match[2];
    const extMap = {
      "image/png": "png",
      "image/jpeg": "jpg",
      "image/jpg": "jpg",
      "image/webp": "webp"
    };
    const ext = extMap[mime] || "png";
    const safeBaseName = String(fileName)
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "foto-perfil";

    const buffer = Buffer.from(base64, "base64");
    if (buffer.length > 5 * 1024 * 1024) {
      throw new Error("A imagem deve ter no máximo 5MB.");
    }

    const file = `user-${userId}-${Date.now()}-${safeBaseName}.${ext}`;
    const absolutePath = path.join(profileUploadsDir, file);
    fs.writeFileSync(absolutePath, buffer);
    return `/uploads/profiles/${file}`;
  }

  function removeProfilePhotoIfExists(relPath) {
    if (!relPath) return;

    const oldPath = path.join(rootDir, relPath.replace(/^\/+/, ""));
    if (oldPath.startsWith(profileUploadsDir) && fs.existsSync(oldPath)) {
      fs.unlink(oldPath, () => {});
    }
  }

  return {
    uploadsDir,
    ensureUploadDirs,
    publicProfilePhotoUrl,
    fightUploadsDir,
    saveProfileImageBase64,
    removeProfilePhotoIfExists
  };
}

module.exports = {
  createUploadUtils
};
