const { extractAdminName } = require("../models/adminModel");
const { createHttpError } = require("../utils/httpError");

function createProfileService({ userModel, adminModel, password, upload }) {
  async function getDashboard(userToken) {
    if (userToken.tipo === "admin" && userToken.source === "administrador") {
      const { admin, columns } = await adminModel.findDashboardById(userToken.id);

      if (!admin) {
        throw createHttpError(404, "Administrador não encontrado.");
      }

      delete admin.codigo;
      return {
        success: true,
        user: {
          ...admin,
          nome: extractAdminName(admin, columns),
          tipo: "admin",
          foto_perfil: null
        }
      };
    }

    const user = await userModel.findDashboardById(userToken.id);
    if (!user) {
      throw createHttpError(404, "Usuário não encontrado.");
    }

    delete user.senha;
    user.foto_perfil = upload.publicProfilePhotoUrl(user.foto_perfil);
    return { success: true, user };
  }

  async function updateProfile(userId, payload) {
    const updated = await userModel.updateProfile(userId, payload);
    if (!updated) {
      throw createHttpError(400, "Nenhum dado válido foi enviado.");
    }

    return { success: true, message: "Perfil atualizado com sucesso." };
  }

  async function updatePassword(userId, payload) {
    const { senhaAtual, novaSenha } = payload;

    if (!senhaAtual || !novaSenha) {
      throw createHttpError(400, "Senha atual e nova senha são obrigatórias.");
    }

    if (String(novaSenha).length < 6) {
      throw createHttpError(400, "A nova senha deve ter pelo menos 6 caracteres.");
    }

    const userPassword = await userModel.findPasswordById(userId);
    if (!userPassword) {
      throw createHttpError(404, "Usuário não encontrado.");
    }

    const validPassword = await password.comparePassword(senhaAtual, userPassword.senha);
    if (!validPassword) {
      throw createHttpError(401, "A senha atual está incorreta.");
    }

    const newPasswordHash = await password.hashPassword(novaSenha);
    await userModel.updatePassword(userId, newPasswordHash);
    return { success: true, message: "Senha alterada com sucesso." };
  }

  async function updateProfilePhoto(userId, payload) {
    const { imageData, fileName } = payload;

    if (!imageData) {
      throw createHttpError(400, "Envie uma imagem para a foto de perfil.");
    }

    const oldPhoto = await userModel.findProfilePhotoById(userId);
    const photoPath = upload.saveProfileImageBase64({ imageData, userId, fileName });

    await userModel.updateProfilePhoto(userId, photoPath);
    upload.removeProfilePhotoIfExists(oldPhoto);

    return {
      success: true,
      message: "Foto de perfil atualizada com sucesso.",
      foto_url: upload.publicProfilePhotoUrl(photoPath)
    };
  }

  return {
    getDashboard,
    updateProfile,
    updatePassword,
    updateProfilePhoto
  };
}

module.exports = {
  createProfileService
};
