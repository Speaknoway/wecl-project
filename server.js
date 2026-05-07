/*require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const app = express();

app.use(cors());
app.use(express.json());

// ===== CONEXÃO MySQL =====
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect(err => {
  if (err) {
    console.error("Erro ao conectar ao MySQL:", err.message);
    process.exit(1);
  }
  console.log("✅ MySQL conectado");
});


// ===== REGISTER =====
app.post("/register", async (req, res) => {
  const { nome, email, senha, tipo } = req.body;

  if (!nome || !email || !senha || !tipo) {
    return res.status(400).json({ error: "Todos os campos são obrigatórios." });
  }

  try {
    db.query("SELECT id FROM usuarios WHERE email = ?", [email], async (err, result) => {
      if (err) return res.status(500).json({ error: "Erro interno no servidor." });

      if (result.length > 0) {
        return res.status(409).json({ error: "Este email já está cadastrado." });
      }

      const hash = await bcrypt.hash(senha, 10);
      const sql = "INSERT INTO usuarios (nome, email, senha, tipo) VALUES (?, ?, ?, ?)";
      db.query(sql, [nome, email, hash, tipo], (err, insertResult) => {
        if (err) return res.status(500).json({ error: "Erro ao registrar usuário." });

        // Cria entrada no ranking automaticamente
        db.query("INSERT INTO rankings (usuario_id) VALUES (?)", [insertResult.insertId]);

        res.status(201).json({ message: "Usuário criado com sucesso! Redirecionando para o login..." });
      });
    });
  } catch (err) {
    res.status(500).json({ error: "Erro no servidor." });
  }
});


// ===== LOGIN =====
app.post("/login", (req, res) => {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({ success: false, error: "Email e senha são obrigatórios." });
  }

  const sql = "SELECT * FROM usuarios WHERE email = ?";
  db.query(sql, [email], async (err, result) => {
    if (err) return res.status(500).json({ success: false, error: "Erro interno no servidor." });

    if (result.length === 0) {
      return res.status(401).json({ success: false });
    }

    const user = result[0];
    const senhaValida = await bcrypt.compare(senha, user.senha);

    if (!senhaValida) {
      return res.status(401).json({ success: false });
    }

    const token = jwt.sign(
      { id: user.id, tipo: user.tipo, nome: user.nome },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    res.json({ success: true, token, nome: user.nome, tipo: user.tipo });
  });
});


// ===== MIDDLEWARE DE AUTENTICAÇÃO =====
function autenticar(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json({ error: "Token não fornecido." });

  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : authHeader;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(403).json({ error: "Token inválido ou expirado." });
  }
}


// ===== COMPETIÇÕES =====

// Listar todas as competições ativas
app.get("/competicoes", (req, res) => {
  const sql = "SELECT * FROM competicoes WHERE ativo = 1 ORDER BY data_evento ASC";
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: "Erro ao buscar competições." });
    res.json(result);
  });
});

// Buscar uma competição por ID
app.get("/competicoes/:id", (req, res) => {
  const sql = "SELECT * FROM competicoes WHERE id = ? AND ativo = 1";
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: "Erro ao buscar competição." });
    if (result.length === 0) return res.status(404).json({ error: "Competição não encontrada." });
    res.json(result[0]);
  });
});

// Inscrever usuário em competição (requer login)
app.post("/competicoes/:id/inscrever", autenticar, (req, res) => {
  const competicaoId = req.params.id;
  const usuarioId = req.user.id;

  // Verifica se a competição existe e tem vagas
  db.query("SELECT * FROM competicoes WHERE id = ? AND ativo = 1", [competicaoId], (err, result) => {
    if (err) return res.status(500).json({ error: "Erro interno." });
    if (result.length === 0) return res.status(404).json({ error: "Competição não encontrada." });

    const comp = result[0];

    // Verifica vagas disponíveis
    db.query("SELECT COUNT(*) AS total FROM inscricoes WHERE competicao_id = ? AND status != 'cancelada'", [competicaoId], (err, countResult) => {
      if (err) return res.status(500).json({ error: "Erro interno." });

      const inscritos = countResult[0].total;
      if (comp.max_participantes && inscritos >= comp.max_participantes) {
        return res.status(400).json({ error: "Competição sem vagas disponíveis." });
      }

      // Inscreve o usuário
      db.query(
        "INSERT INTO inscricoes (usuario_id, competicao_id) VALUES (?, ?)",
        [usuarioId, competicaoId],
        (err) => {
          if (err) {
            if (err.code === "ER_DUP_ENTRY") {
              return res.status(409).json({ error: "Você já está inscrito nesta competição." });
            }
            return res.status(500).json({ error: "Erro ao realizar inscrição." });
          }
          res.status(201).json({ message: "Inscrição realizada com sucesso!" });
        }
      );
    });
  });
});

// Listar inscrições do usuário logado
app.get("/minhas-inscricoes", autenticar, (req, res) => {
  const sql = `
    SELECT i.id, i.status, i.inscrito_em, c.nome, c.data_evento, c.local, c.preco
    FROM inscricoes i
    JOIN competicoes c ON c.id = i.competicao_id
    WHERE i.usuario_id = ?
    ORDER BY c.data_evento ASC
  `;
  db.query(sql, [req.user.id], (err, result) => {
    if (err) return res.status(500).json({ error: "Erro ao buscar inscrições." });
    res.json(result);
  });
});


// ===== RANKINGS =====

// Ranking geral (top 50)
app.get("/rankings", (req, res) => {
  const sql = `
    SELECT r.pontos, r.competicoes_disputadas, r.vitorias, r.derrotas,
           u.nome, u.nickname, u.pais, u.tipo
    FROM rankings r
    JOIN usuarios u ON u.id = r.usuario_id
    WHERE u.ativo = 1
    ORDER BY r.pontos DESC
    LIMIT 50
  `;
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: "Erro ao buscar ranking." });
    res.json(result);
  });
});

// Ranking por tipo de atleta (ex: /rankings?tipo=lutador)
app.get("/rankings/por-tipo", (req, res) => {
  const { tipo } = req.query;
  if (!tipo) return res.status(400).json({ error: "Informe o tipo de atleta." });

  const sql = `
    SELECT r.pontos, r.competicoes_disputadas, r.vitorias, r.derrotas,
           u.nome, u.nickname, u.pais, u.tipo
    FROM rankings r
    JOIN usuarios u ON u.id = r.usuario_id
    WHERE u.ativo = 1 AND u.tipo = ?
    ORDER BY r.pontos DESC
    LIMIT 50
  `;
  db.query(sql, [tipo], (err, result) => {
    if (err) return res.status(500).json({ error: "Erro ao buscar ranking." });
    res.json(result);
  });
});


// ===== DASHBOARD (rota protegida) =====
app.get("/dashboard", autenticar, (req, res) => {
  db.query("SELECT u.*, r.pontos, r.competicoes_disputadas, r.vitorias, r.derrotas FROM usuarios u LEFT JOIN rankings r ON r.usuario_id = u.id WHERE u.id = ?", [req.user.id], (err, result) => {
    if (err) return res.status(500).json({ error: "Erro ao buscar dados do usuário." });
    if (result.length === 0) return res.status(404).json({ error: "Usuário não encontrado." });

    const user = result[0];
    delete user.senha; // nunca retorna a senha
    res.json({ message: "Acesso liberado", user });
  });
});


// ===== INICIAR SERVIDOR =====
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});*/

require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const BASE_URL = process.env.APP_BASE_URL || `http://localhost:${PORT}`;
const uploadsDir = path.join(__dirname, "uploads");
const profileUploadsDir = path.join(uploadsDir, "profiles");

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use("/uploads", express.static(uploadsDir));

fs.mkdirSync(profileUploadsDir, { recursive: true });

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT
});

db.connect(err => {
  if (err) {
    console.error("Erro ao conectar ao MySQL:", err.message);
    process.exit(1);
  }
  console.log("MySQL conectado");

  db.query(
    "ALTER TABLE usuarios ADD COLUMN foto_perfil VARCHAR(255) DEFAULT NULL",
    (alterErr) => {
      if (alterErr && alterErr.code !== "ER_DUP_FIELDNAME") {
        console.error("Erro ao garantir coluna foto_perfil:", alterErr.message);
      }
    }
  );
});

function autenticar(req, res, next) {
  const authHeader = req.headers.authorization || "";
  if (!authHeader) {
    return res.status(401).json({ error: "Token não fornecido." });
  }

  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : authHeader;

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(403).json({ error: "Token inválido ou expirado." });
  }
}

function caminhoPublicoFoto(relPath) {
  return relPath ? `${BASE_URL}${relPath.replace(/\\/g, "/")}` : null;
}

function salvarImagemBase64({ imageData, userId, fileName = "foto-perfil" }) {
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

  const nomeArquivo = `user-${userId}-${Date.now()}-${safeBaseName}.${ext}`;
  const caminhoArquivo = path.join(profileUploadsDir, nomeArquivo);
  fs.writeFileSync(caminhoArquivo, buffer);
  return `/uploads/profiles/${nomeArquivo}`;
}

async function validarSegredoAdmin(entrada, armazenado) {
  if (!armazenado) return false;
  const entradaStr = String(entrada ?? "").trim();
  const armazenadoStr = String(armazenado ?? "").trim();

  if (!entradaStr || !armazenadoStr) return false;
  if (entradaStr === armazenadoStr) return true;

  try {
    return await bcrypt.compare(entradaStr, armazenadoStr);
  } catch {
    return false;
  }
}

function queryDb(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.query(sql, params, (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
}

async function obterColunasTabela(nomeTabela) {
  const rows = await queryDb(
    `
      SELECT COLUMN_NAME
      FROM information_schema.COLUMNS
      WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ?
    `,
    [nomeTabela]
  );
  return rows.map((row) => row.COLUMN_NAME);
}

async function buscarAdministradorPorLogin(emailInformado) {
  const colunas = await obterColunasTabela("administrador");
  const candidatos = ["email", "usuario", "login", "nome"];
  const colunaLogin = candidatos.find((coluna) => colunas.includes(coluna));

  if (!colunaLogin) {
    throw new Error("Nenhuma coluna de login compatível foi encontrada na tabela administrador.");
  }

  const rows = await queryDb(
    `SELECT * FROM administrador WHERE ${colunaLogin} = ? LIMIT 1`,
    [emailInformado]
  );

  return {
    admin: rows[0] || null,
    colunas,
    colunaLogin
  };
}

function extrairNomeAdmin(admin, colunas) {
  const campoNome = ["nome", "usuario", "login", "email"].find((coluna) => colunas.includes(coluna));
  return (campoNome && admin?.[campoNome]) || "Administrador";
}

function mascararValorLog(valor) {
  if (!valor) return "(vazio)";
  const texto = String(valor);
  return `${"*".repeat(Math.max(texto.length - 2, 0))}${texto.slice(-2)}`;
}

app.post("/register", async (req, res) => {
  const {
    nome, email, senha, tipo, nivel, telefone, nickname, pais, cidade,
    instagram, objetivo, disponibilidade
  } = req.body;

  if (!nome || !email || !senha || !tipo) {
    return res.status(400).json({ error: "Todos os campos obrigatórios devem ser preenchidos." });
  }

  try {
    db.query("SELECT id FROM usuarios WHERE email = ?", [email], async (err, result) => {
      if (err) return res.status(500).json({ error: "Erro interno no servidor." });

      if (result.length > 0) {
        return res.status(409).json({ error: "Este email já está cadastrado." });
      }

      const hash = await bcrypt.hash(senha, 10);

      const sql = `
        INSERT INTO usuarios
        (nome, email, senha, tipo, nivel, telefone, nickname, pais, cidade, instagram, objetivo, disponivel)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;

      db.query(
        sql,
        [
          nome,
          email,
          hash,
          tipo,
          nivel || null,
          telefone || null,
          nickname || null,
          pais || null,
          cidade || null,
          instagram || null,
          objetivo || null,
          disponibilidade ?? 1
        ],
        (err, insertResult) => {
          if (err) {
            console.error(err);
            return res.status(500).json({ error: "Erro ao registrar usuário." });
          }

          db.query(
            "INSERT INTO rankings (usuario_id) VALUES (?)",
            [insertResult.insertId],
            (rankingErr) => {
              if (rankingErr) {
                console.error("Erro ao criar ranking:", rankingErr.message);
              }

              return res.status(201).json({
                message: "Usuário criado com sucesso!"
              });
            }
          );
        }
      );
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro no servidor." });
  }
});

app.post("/login", (req, res) => {
  const { email, senha, codigo, loginType } = req.body;

  console.log("[LOGIN DEBUG][BACK] Requisicao recebida em /login");
  console.log("[LOGIN DEBUG][BACK] loginType:", loginType || "(nao informado)");
  console.log("[LOGIN DEBUG][BACK] email:", email || "(vazio)");
  console.log("[LOGIN DEBUG][BACK] senha enviada:", senha ? "sim" : "nao");
  console.log("[LOGIN DEBUG][BACK] codigo enviado:", loginType === "admin" ? mascararValorLog(codigo) : "(nao se aplica)");

  if (!email || !senha) {
    console.warn("[LOGIN DEBUG][BACK] Falha: email ou senha ausentes");
    return res.status(400).json({ success: false, error: "Email e senha são obrigatórios." });
  }

  if (loginType === "admin" && !codigo) {
    console.warn("[LOGIN DEBUG][BACK] Falha: codigo admin ausente");
    return res.status(400).json({ success: false, error: "Código de segurança é obrigatório para administradores." });
  }

  if (loginType === "admin") {
    (async () => {
      try {
        const { admin, colunas, colunaLogin } = await buscarAdministradorPorLogin(email);
        console.log("[LOGIN DEBUG][BACK][ADMIN] Colunas encontradas:", colunas);
        console.log("[LOGIN DEBUG][BACK][ADMIN] Coluna usada para busca:", colunaLogin);

        if (!admin) {
          console.warn("[LOGIN DEBUG][BACK][ADMIN] Nenhum administrador encontrado para:", email);
          return res.status(401).json({ success: false, error: "Administrador não encontrado." });
        }

        console.log("[LOGIN DEBUG][BACK][ADMIN] Administrador localizado com id:", admin.id);

        if (!Object.prototype.hasOwnProperty.call(admin, "senha")) {
          console.error("[LOGIN DEBUG][BACK][ADMIN] Coluna senha ausente na tabela administrador");
          return res.status(500).json({ success: false, error: "A tabela administrador não possui a coluna senha." });
        }

        if (!Object.prototype.hasOwnProperty.call(admin, "codigo")) {
          console.error("[LOGIN DEBUG][BACK][ADMIN] Coluna codigo ausente na tabela administrador");
          return res.status(500).json({ success: false, error: "A tabela administrador não possui a coluna codigo." });
        }

        const senhaValida = await validarSegredoAdmin(senha, admin.senha);
        console.log("[LOGIN DEBUG][BACK][ADMIN] Resultado validacao senha:", senhaValida);
        if (!senhaValida) {
          return res.status(401).json({ success: false, error: "Senha inválida." });
        }

        const codigoValido = await validarSegredoAdmin(codigo, admin.codigo);
        console.log("[LOGIN DEBUG][BACK][ADMIN] Resultado validacao codigo:", codigoValido);
        if (!codigoValido) {
          return res.status(401).json({ success: false, error: "Código de segurança inválido." });
        }

        const nomeAdmin = extrairNomeAdmin(admin, colunas);
        console.log("[LOGIN DEBUG][BACK][ADMIN] Login autorizado para:", nomeAdmin);
        const token = jwt.sign(
          { id: admin.id, tipo: "admin", nome: nomeAdmin, source: "administrador" },
          process.env.JWT_SECRET,
          { expiresIn: "8h" }
        );

        res.json({
          success: true,
          token,
          nome: nomeAdmin,
          tipo: "admin",
          foto_perfil: null
        });
      } catch (err) {
        console.error("[LOGIN DEBUG][BACK][ADMIN] Erro no login admin:", err);
        res.status(500).json({ success: false, error: "Erro ao validar administrador." });
      }
    })();
    return;
  }

  db.query("SELECT * FROM usuarios WHERE email = ?", [email], async (err, result) => {
    if (err) {
      console.error("[LOGIN DEBUG][BACK][CLIENTE] Erro ao consultar usuarios:", err);
      return res.status(500).json({ success: false, error: "Erro interno no servidor." });
    }

    console.log("[LOGIN DEBUG][BACK][CLIENTE] Usuarios encontrados:", result.length);

    if (result.length === 0) {
      console.warn("[LOGIN DEBUG][BACK][CLIENTE] Usuario nao encontrado para:", email);
      return res.status(401).json({ success: false, error: "Usuário não encontrado." });
    }

    const user = result[0];
    const senhaValida = await bcrypt.compare(senha, user.senha);
    console.log("[LOGIN DEBUG][BACK][CLIENTE] Resultado validacao senha:", senhaValida);

    if (!senhaValida) {
      return res.status(401).json({ success: false, error: "Senha inválida." });
    }

    console.log("[LOGIN DEBUG][BACK][CLIENTE] Login autorizado para id:", user.id, "tipo:", user.tipo);

    const token = jwt.sign(
      { id: user.id, tipo: user.tipo, nome: user.nome },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    res.json({
      success: true,
      token,
      nome: user.nome,
      tipo: user.tipo,
      foto_perfil: caminhoPublicoFoto(user.foto_perfil)
    });
  });
});

app.get("/dashboard", autenticar, (req, res) => {
  if (req.user.tipo === "admin" && req.user.source === "administrador") {
    (async () => {
      try {
        const colunas = await obterColunasTabela("administrador");
        const camposSelecionados = ["id", "email", "nome", "usuario", "login", "codigo"].filter((campo) => colunas.includes(campo));
        const result = await queryDb(
          `SELECT ${camposSelecionados.join(", ")} FROM administrador WHERE id = ? LIMIT 1`,
          [req.user.id]
        );

        if (!result.length) {
          return res.status(404).json({ error: "Administrador não encontrado." });
        }

        const admin = result[0];
        delete admin.codigo;
        res.json({
          success: true,
          user: {
            ...admin,
            nome: extrairNomeAdmin(admin, colunas),
            tipo: "admin",
            foto_perfil: null
          }
        });
      } catch (err) {
        console.error("Erro ao buscar dashboard admin:", err);
        res.status(500).json({ error: "Erro ao buscar dados do administrador." });
      }
    })();
    return;
  }

  const sql = `
    SELECT u.*, r.pontos, r.competicoes_disputadas, r.vitorias, r.derrotas
    FROM usuarios u
    LEFT JOIN rankings r ON r.usuario_id = u.id
    WHERE u.id = ?
    LIMIT 1
  `;

  db.query(sql, [req.user.id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao buscar dados do usuário." });
    }

    if (!result.length) {
      return res.status(404).json({ error: "Usuário não encontrado." });
    }

    const user = result[0];
    delete user.senha;
    user.foto_perfil = caminhoPublicoFoto(user.foto_perfil);
    res.json({ success: true, user });
  });
});

app.put("/perfil", autenticar, (req, res) => {
  const camposPermitidos = [
    "nome",
    "nickname",
    "telefone",
    "pais",
    "cidade",
    "instagram",
    "objetivo",
    "nivel"
  ];

  const updates = [];
  const values = [];

  camposPermitidos.forEach((campo) => {
    if (Object.prototype.hasOwnProperty.call(req.body, campo)) {
      updates.push(`${campo} = ?`);
      values.push(req.body[campo] || null);
    }
  });

  if (!updates.length) {
    return res.status(400).json({ error: "Nenhum dado válido foi enviado." });
  }

  values.push(req.user.id);
  db.query(`UPDATE usuarios SET ${updates.join(", ")} WHERE id = ?`, values, (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao atualizar perfil." });
    }

    res.json({ success: true, message: "Perfil atualizado com sucesso." });
  });
});

app.put("/perfil/senha", autenticar, (req, res) => {
  const { senhaAtual, novaSenha } = req.body;

  if (!senhaAtual || !novaSenha) {
    return res.status(400).json({ error: "Senha atual e nova senha são obrigatórias." });
  }

  if (String(novaSenha).length < 6) {
    return res.status(400).json({ error: "A nova senha deve ter pelo menos 6 caracteres." });
  }

  db.query("SELECT senha FROM usuarios WHERE id = ?", [req.user.id], async (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao validar senha." });
    }

    if (!result.length) {
      return res.status(404).json({ error: "Usuário não encontrado." });
    }

    const senhaValida = await bcrypt.compare(senhaAtual, result[0].senha);
    if (!senhaValida) {
      return res.status(401).json({ error: "A senha atual está incorreta." });
    }

    const novaSenhaHash = await bcrypt.hash(novaSenha, 10);
    db.query("UPDATE usuarios SET senha = ? WHERE id = ?", [novaSenhaHash, req.user.id], (updateErr) => {
      if (updateErr) {
        console.error(updateErr);
        return res.status(500).json({ error: "Erro ao atualizar senha." });
      }

      res.json({ success: true, message: "Senha alterada com sucesso." });
    });
  });
});

app.post("/perfil/foto", autenticar, (req, res) => {
  const { imageData, fileName } = req.body;

  if (!imageData) {
    return res.status(400).json({ error: "Envie uma imagem para a foto de perfil." });
  }

  db.query("SELECT foto_perfil FROM usuarios WHERE id = ?", [req.user.id], (selectErr, result) => {
    if (selectErr) {
      console.error(selectErr);
      return res.status(500).json({ error: "Erro ao buscar perfil." });
    }

    try {
      const fotoUrl = salvarImagemBase64({ imageData, userId: req.user.id, fileName });

      const fotoAnterior = result[0]?.foto_perfil;
      db.query("UPDATE usuarios SET foto_perfil = ? WHERE id = ?", [fotoUrl, req.user.id], (updateErr) => {
        if (updateErr) {
          console.error(updateErr);
          return res.status(500).json({ error: "Erro ao salvar a foto de perfil." });
        }

        if (fotoAnterior) {
          const caminhoAntigo = path.join(__dirname, fotoAnterior.replace(/^\/+/, ""));
          if (caminhoAntigo.startsWith(profileUploadsDir) && fs.existsSync(caminhoAntigo)) {
            fs.unlink(caminhoAntigo, () => {});
          }
        }

        res.json({
          success: true,
          message: "Foto de perfil atualizada com sucesso.",
          foto_url: caminhoPublicoFoto(fotoUrl)
        });
      });
    } catch (error) {
      res.status(400).json({ error: error.message || "Não foi possível processar a imagem." });
    }
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${process.env.PORT || 3000}`);
});
