// ===== TABS DE LOGIN =====
const tabs = document.querySelectorAll(".tab");
const adminOnly = document.querySelector(".admin-only");

function mascararValor(valor) {
  if (!valor) return "(vazio)";
  return `${"*".repeat(Math.max(String(valor).length - 2, 0))}${String(valor).slice(-2)}`;
}

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    console.log("[LOGIN DEBUG][FRONT] Troca de aba:", tab.dataset.type);
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    adminOnly.style.display = tab.dataset.type === "admin" ? "block" : "none";
  });
});

// ===== REDIRECIONAR POR TIPO =====
function redirecionarPorTipo(tipo) {
  const rotas = {
    admin:      "./admin-dashboard.html",
    lutador:    "./athlete-dashboard.html",
    treinador:  "./athlete-dashboard.html",
    arbitro:    "./athlete-dashboard.html",
    seguranca:  "./security-dashboard.html",
    empresa:    "./company-dashboard.html",
    academia:   "./company-dashboard.html",
    promotor:   "./athlete-dashboard.html",
    outros:     "./athlete-dashboard.html"
  };
  window.location.href = rotas[tipo] || "./index.html";
}

// ===== SUBMIT DO LOGIN =====
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const abaAtiva = document.querySelector(".tab.active")?.dataset.type || "cliente";
  const email = document.getElementById("loginEmail").value;
  const senha = document.getElementById("loginSenha").value;
  const codigoAdmin = document.getElementById("codigoAdmin")?.value.trim();
  const erroEl = document.getElementById("loginErro");

  erroEl.style.display = "none";

  console.log("[LOGIN DEBUG][FRONT] Submit iniciado");
  console.log("[LOGIN DEBUG][FRONT] Tipo de login:", abaAtiva);
  console.log("[LOGIN DEBUG][FRONT] Email informado:", email);
  console.log("[LOGIN DEBUG][FRONT] Senha preenchida:", senha ? "sim" : "nao");
  console.log("[LOGIN DEBUG][FRONT] Codigo admin preenchido:", abaAtiva === "admin" ? mascararValor(codigoAdmin) : "(nao se aplica)");

  if (abaAtiva === "admin" && !codigoAdmin) {
    console.warn("[LOGIN DEBUG][FRONT] Codigo admin ausente");
    erroEl.textContent = "Informe o código de segurança do administrador.";
    erroEl.style.display = "block";
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        senha,
        codigo: abaAtiva === "admin" ? codigoAdmin : null,
        loginType: abaAtiva
      })
    });

    console.log("[LOGIN DEBUG][FRONT] Resposta HTTP recebida:", res.status, res.statusText);
    const result = await res.json();
    console.log("[LOGIN DEBUG][FRONT] Corpo da resposta:", result);

    if (result.success) {
      console.log("[LOGIN DEBUG][FRONT] Login bem-sucedido. Redirecionando para:", result.tipo);
      localStorage.setItem("token", result.token);
      localStorage.setItem("userTipo", result.tipo);
      localStorage.setItem("userNome", result.nome);
      localStorage.setItem("userFoto", result.foto_perfil || "");
      redirecionarPorTipo(result.tipo);
    } else {
      console.warn("[LOGIN DEBUG][FRONT] Login falhou:", result.error || "sem mensagem");
      erroEl.textContent = result.error || "Email ou senha inválidos.";
      erroEl.style.display = "block";
    }
  } catch (err) {
    console.error("[LOGIN DEBUG][FRONT] Erro de fetch/login:", err);
    erroEl.textContent = "Erro ao conectar ao servidor. Tente novamente.";
    erroEl.style.display = "block";
  }
});

/*document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const senha = document.getElementById("loginSenha").value;
  const erroEl = document.getElementById("loginErro");

  erroEl.style.display = "none";

  try {
    const res = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, senha })
    });

    const result = await res.json();

    if (res.ok && result.success) {
      localStorage.setItem("token", result.token);
      localStorage.setItem("userTipo", result.tipo);
      localStorage.setItem("userNome", result.nome);
      redirecionarPorTipo(result.tipo);
    } else {
      erroEl.textContent = result.error || "Email ou senha inválidos.";
      erroEl.style.display = "block";
    }
  } catch (err) {
    erroEl.textContent = "Erro ao conectar ao servidor. Tente novamente.";
    erroEl.style.display = "block";
  }
});*/
