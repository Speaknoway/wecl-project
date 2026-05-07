/*// ===== MOSTRAR/ESCONDER GRUPOS POR PERFIL =====
const perfil = document.getElementById("perfil");
const grupos = document.querySelectorAll(".grupo");

perfil.addEventListener("change", function () {
  const valor = this.value;

  grupos.forEach(grupo => {
    grupo.style.display = "none";

    // Mostra o grupo se contém a classe do perfil selecionado
    if (valor && grupo.classList.contains(valor)) {
      grupo.style.display = "block";
    }
  });
});

// ===== SUBMIT DO CADASTRO =====
document.getElementById("registrarForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const erroEl = document.getElementById("registrarErro");
  const sucessoEl = document.getElementById("registrarSucesso");
  erroEl.style.display = "none";
  sucessoEl.style.display = "none";

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value;
  const confirmarSenha = document.getElementById("confirmarSenha").value;
  const tipo = document.getElementById("perfil").value;

  // Validações básicas
  if (!nome || !email || !senha || !tipo) {
    erroEl.textContent = "Preencha todos os campos obrigatórios.";
    erroEl.style.display = "block";
    return;
  }

  if (senha !== confirmarSenha) {
    erroEl.textContent = "As senhas não coincidem.";
    erroEl.style.display = "block";
    return;
  }

  if (senha.length < 6) {
    erroEl.textContent = "A senha deve ter pelo menos 6 caracteres.";
    erroEl.style.display = "block";
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, email, senha, tipo })
    });

    const result = await res.json();

    if (res.ok) {
      sucessoEl.textContent = result.message || "Cadastro realizado com sucesso!";
      sucessoEl.style.display = "block";
      document.getElementById("registrarForm").reset();
      grupos.forEach(g => g.style.display = "none");

      // Redireciona para login após 2 segundos
      setTimeout(() => {
        window.location.href = "./login.html";
      }, 2000);
    } else {
      erroEl.textContent = result.error || "Erro ao realizar cadastro.";
      erroEl.style.display = "block";
    }
  } catch (err) {
    erroEl.textContent = "Erro ao conectar ao servidor. Tente novamente.";
    erroEl.style.display = "block";
  }
});*/

const perfil = document.getElementById("perfil");
const grupos = document.querySelectorAll(".grupo");

if (perfil) {
  perfil.addEventListener("change", function () {
    const valor = this.value;

    grupos.forEach(grupo => {
      grupo.style.display = "none";
      if (valor && grupo.classList.contains(valor)) {
        grupo.style.display = "block";
      }
    });
  });
}

document.getElementById("registrarForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const erroEl = document.getElementById("registrarErro");
  const sucessoEl = document.getElementById("registrarSucesso");

  erroEl.style.display = "none";
  sucessoEl.style.display = "none";

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value;
  const confirmarSenha = document.getElementById("confirmarSenha").value;
  const tipo = document.getElementById("perfil").value;
  const nivel = document.getElementById("nivel").value;
  const telefone = document.getElementById("telefone").value.trim();
  const nickname = document.getElementById("nickname").value.trim();
  const pais = document.getElementById("pais").value.trim();
  const cidade = document.getElementById("cidade").value.trim();
  const instagram = document.getElementById("instagram")?.value.trim() || "";
  const objetivo = document.getElementById("objetivo")?.value.trim() || "";
  const disponibilidade = document.getElementById("disponibilidade")?.value === "sim" ? 1 : 0;
  const interesseCursos = document.getElementById("interesseCursos")?.value === "sim" ? 1 : 0;

  const modalidades = [...document.querySelectorAll('input[name="modalidade"]:checked')]
    .map(el => el.value);

  const areasSeguranca = [...document.querySelectorAll('input[name="areaSeguranca"]:checked')]
    .map(el => el.value);

  if (!nome || !email || !senha || !tipo) {
    erroEl.textContent = "Preencha todos os campos obrigatórios.";
    erroEl.style.display = "block";
    return;
  }

  if (senha !== confirmarSenha) {
    erroEl.textContent = "As senhas não coincidem.";
    erroEl.style.display = "block";
    return;
  }

  if (senha.length < 6) {
    erroEl.textContent = "A senha deve ter pelo menos 6 caracteres.";
    erroEl.style.display = "block";
    return;
  }

  const payload = {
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
    disponibilidade,
    interesseCursos,
    modalidades,
    areasSeguranca,
    expCompetitiva: document.getElementById("expCompetitiva")?.value || null,
    categoriaPeso: document.getElementById("categoriaPeso")?.value || null,
    altura: document.getElementById("altura")?.value || null,
    peso: document.getElementById("peso")?.value || null,
    cartel: document.getElementById("cartel")?.value || null,
    ranking: document.getElementById("ranking")?.value || null,
    certificacoes: document.getElementById("certificacoes")?.value || null,
    expSeguranca: document.getElementById("expSeguranca")?.value || null,
    nomeEmpresa: document.getElementById("nomeEmpresa")?.value || null,
    tipoEmpresa: document.getElementById("tipoEmpresa")?.value || null,
    numAtletas: document.getElementById("numAtletas")?.value || null,
    website: document.getElementById("website")?.value || null
  };

  try {
    const res = await fetch("http://localhost:3000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const result = await res.json();

    if (res.ok) {
      sucessoEl.textContent = result.message || "Cadastro realizado com sucesso!";
      sucessoEl.style.display = "block";
      document.getElementById("registrarForm").reset();
      grupos.forEach(g => g.style.display = "none");

      setTimeout(() => {
        window.location.href = "./login.html";
      }, 1500);
    } else {
      erroEl.textContent = result.error || "Erro ao realizar cadastro.";
      erroEl.style.display = "block";
    }
  } catch (err) {
    erroEl.textContent = "Erro ao conectar ao servidor.";
    erroEl.style.display = "block";
  }
});
