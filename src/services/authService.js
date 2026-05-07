const { createHttpError } = require("../utils/httpError");
const { extractAdminName } = require("../models/adminModel");

function maskLogValue(value) {
  if (!value) return "(vazio)";
  const text = String(value);
  return `${"*".repeat(Math.max(text.length - 2, 0))}${text.slice(-2)}`;
}

function createAuthService({ userModel, adminModel, rankingModel, password, token, upload }) {
  async function register(payload) {
    const {
      nome,
      email,
      senha,
      tipo,
      nivel,
      telefone,
      nickname,
      pais,
      cidade,
      instagram,
      objetivo,
      disponibilidade
    } = payload;

    if (!nome || !email || !senha || !tipo) {
      throw createHttpError(400, "Todos os campos obrigatórios devem ser preenchidos.");
    }

    const existingUser = await userModel.findByEmail(email);
    if (existingUser) {
      throw createHttpError(409, "Este email já está cadastrado.");
    }

    const passwordHash = await password.hashPassword(senha);
    const userId = await userModel.create({
      nome,
      email,
      senha: passwordHash,
      tipo,
      nivel,
      telefone,
      nickname,
      pais,
      cidade,
      instagram,
      objetivo,
      disponibilidade
    });

    try {
      await rankingModel.createForUser(userId);
    } catch (err) {
      console.error("Erro ao criar ranking:", err.message);
    }

    return { message: "Usuário criado com sucesso!" };
  }

  async function login(payload) {
    const { email, senha, codigo, loginType } = payload;

    console.log("[LOGIN DEBUG][BACK] Requisicao recebida em /login");
    console.log("[LOGIN DEBUG][BACK] loginType:", loginType || "(nao informado)");
    console.log("[LOGIN DEBUG][BACK] email:", email || "(vazio)");
    console.log("[LOGIN DEBUG][BACK] senha enviada:", senha ? "sim" : "nao");
    console.log("[LOGIN DEBUG][BACK] codigo enviado:", loginType === "admin" ? maskLogValue(codigo) : "(nao se aplica)");

    if (!email || !senha) {
      console.warn("[LOGIN DEBUG][BACK] Falha: email ou senha ausentes");
      throw createHttpError(400, "Email e senha são obrigatórios.", { success: false });
    }

    if (loginType === "admin") {
      return loginAdmin({ email, senha, codigo });
    }

    return loginUser({ email, senha });
  }

  async function loginAdmin({ email, senha, codigo }) {
    if (!codigo) {
      console.warn("[LOGIN DEBUG][BACK] Falha: codigo admin ausente");
      throw createHttpError(400, "Código de segurança é obrigatório para administradores.", { success: false });
    }

    const { admin, columns, loginColumn } = await adminModel.findByLogin(email);
    console.log("[LOGIN DEBUG][BACK][ADMIN] Colunas encontradas:", columns);
    console.log("[LOGIN DEBUG][BACK][ADMIN] Coluna usada para busca:", loginColumn);

    if (!admin) {
      console.warn("[LOGIN DEBUG][BACK][ADMIN] Nenhum administrador encontrado para:", email);
      throw createHttpError(401, "Administrador não encontrado.", { success: false });
    }

    console.log("[LOGIN DEBUG][BACK][ADMIN] Administrador localizado com id:", admin.id);

    if (!Object.prototype.hasOwnProperty.call(admin, "senha")) {
      console.error("[LOGIN DEBUG][BACK][ADMIN] Coluna senha ausente na tabela administrador");
      throw createHttpError(500, "A tabela administrador não possui a coluna senha.", { success: false });
    }

    if (!Object.prototype.hasOwnProperty.call(admin, "codigo")) {
      console.error("[LOGIN DEBUG][BACK][ADMIN] Coluna codigo ausente na tabela administrador");
      throw createHttpError(500, "A tabela administrador não possui a coluna codigo.", { success: false });
    }

    const validPassword = await password.validateSecret(senha, admin.senha);
    console.log("[LOGIN DEBUG][BACK][ADMIN] Resultado validacao senha:", validPassword);
    if (!validPassword) {
      throw createHttpError(401, "Senha inválida.", { success: false });
    }

    const validCode = await password.validateSecret(codigo, admin.codigo);
    console.log("[LOGIN DEBUG][BACK][ADMIN] Resultado validacao codigo:", validCode);
    if (!validCode) {
      throw createHttpError(401, "Código de segurança inválido.", { success: false });
    }

    const adminName = extractAdminName(admin, columns);
    console.log("[LOGIN DEBUG][BACK][ADMIN] Login autorizado para:", adminName);

    return {
      success: true,
      token: token.signToken({ id: admin.id, tipo: "admin", nome: adminName, source: "administrador" }),
      nome: adminName,
      tipo: "admin",
      foto_perfil: null
    };
  }

  async function loginUser({ email, senha }) {
    const user = await userModel.findByEmail(email);
    console.log("[LOGIN DEBUG][BACK][CLIENTE] Usuarios encontrados:", user ? 1 : 0);

    if (!user) {
      console.warn("[LOGIN DEBUG][BACK][CLIENTE] Usuario nao encontrado para:", email);
      throw createHttpError(401, "Usuário não encontrado.", { success: false });
    }

    const validPassword = await password.comparePassword(senha, user.senha);
    console.log("[LOGIN DEBUG][BACK][CLIENTE] Resultado validacao senha:", validPassword);

    if (!validPassword) {
      throw createHttpError(401, "Senha inválida.", { success: false });
    }

    console.log("[LOGIN DEBUG][BACK][CLIENTE] Login autorizado para id:", user.id, "tipo:", user.tipo);

    return {
      success: true,
      token: token.signToken({ id: user.id, tipo: user.tipo, nome: user.nome }),
      nome: user.nome,
      tipo: user.tipo,
      foto_perfil: upload.publicProfilePhotoUrl(user.foto_perfil)
    };
  }

  return {
    register,
    login
  };
}

module.exports = {
  createAuthService
};
