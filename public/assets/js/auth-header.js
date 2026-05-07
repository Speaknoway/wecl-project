const AUTH_API = "http://localhost:3000";

function primeiroNome(nome) {
  return String(nome || "").trim().split(/\s+/)[0] || "Usuario";
}

function traduzirHeader(chave, fallback) {
  return window.WECL_I18N?.t(chave) || fallback;
}

function rotaDashboardPorTipo(tipo) {
  const rotas = {
    admin: "./admin-dashboard.html",
    lutador: "./athlete-dashboard.html",
    treinador: "./athlete-dashboard.html",
    arbitro: "./athlete-dashboard.html",
    seguranca: "./security-dashboard.html",
    empresa: "./company-dashboard.html",
    academia: "./company-dashboard.html",
    promotor: "./athlete-dashboard.html",
    outros: "./athlete-dashboard.html"
  };

  return rotas[tipo] || "./index.html";
}

function limparSessaoHeader() {
  localStorage.removeItem("token");
  localStorage.removeItem("userTipo");
  localStorage.removeItem("userNome");
  localStorage.removeItem("userFoto");
}

async function obterUsuarioAtual(token) {
  const nome = localStorage.getItem("userNome");
  const tipo = localStorage.getItem("userTipo");
  const foto = localStorage.getItem("userFoto");

  if (nome && tipo) {
    return { nome, tipo, foto_perfil: foto };
  }

  const res = await fetch(`${AUTH_API}/dashboard`, {
    headers: { Authorization: `Bearer ${token}` }
  });

  if (!res.ok) {
    throw new Error("Sessão expirada");
  }

  const data = await res.json();
  localStorage.setItem("userNome", data.user.nome || "");
  localStorage.setItem("userTipo", data.user.tipo || "");
  localStorage.setItem("userFoto", data.user.foto_perfil || "");
  return data.user;
}

function criarMenuUsuario(nav, user) {
  const dashboardUrl = rotaDashboardPorTipo(user.tipo);
  const nomeExibicao = primeiroNome(user.nome);
  const wrapper = document.createElement("div");
  wrapper.className = "auth-menu";

  const trigger = document.createElement("button");
  trigger.className = "auth-menu-trigger";
  trigger.type = "button";
  trigger.setAttribute("aria-expanded", "false");

  const avatar = user.foto_perfil
    ? `<img src="${user.foto_perfil}" alt="${user.nome}">`
    : `<span>${nomeExibicao.trim().charAt(0).toUpperCase()}</span>`;

  trigger.innerHTML = `
    <span class="auth-avatar">${avatar}</span>
    <span class="auth-name">${nomeExibicao}</span>
    <span class="auth-caret">▾</span>
  `;

  const menu = document.createElement("div");
  menu.className = "auth-menu-panel";
  menu.innerHTML = `
    <a href="${dashboardUrl}">${traduzirHeader("common.authDashboard", "Meu dashboard")}</a>
    <a href="./competitions.html">${traduzirHeader("common.authCompetitions", "Competições")}</a>
    <a href="./rankings.html">${traduzirHeader("common.authRankings", "World Combat Rankings")}</a>
    <button type="button" id="headerLogoutBtn">${traduzirHeader("common.authLogout", "Sair")}</button>
  `;

  trigger.addEventListener("click", () => {
    const aberto = wrapper.classList.toggle("open");
    trigger.setAttribute("aria-expanded", String(aberto));
  });

  document.addEventListener("click", (event) => {
    if (!wrapper.contains(event.target)) {
      wrapper.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
    }
  });

  menu.querySelector("#headerLogoutBtn").addEventListener("click", () => {
    limparSessaoHeader();
    window.location.href = "./login.html";
  });

  wrapper.appendChild(trigger);
  wrapper.appendChild(menu);
  nav.appendChild(wrapper);
  document.dispatchEvent(new Event("wecl:auth-menu-rendered"));
}

async function inicializarHeaderAutenticado() {
  const nav = document.querySelector("header nav");
  const token = localStorage.getItem("token");
  if (!nav || !token) return;

  try {
    const user = await obterUsuarioAtual(token);
    const loginLink = [...nav.querySelectorAll("a")].find((a) => /login/i.test(a.textContent));
    const registerLink = [...nav.querySelectorAll("a")].find((a) => /registrar/i.test(a.textContent));

    if (loginLink) loginLink.remove();
    if (registerLink) registerLink.remove();

    criarMenuUsuario(nav, user);
  } catch {
    limparSessaoHeader();
  }
}

inicializarHeaderAutenticado();
