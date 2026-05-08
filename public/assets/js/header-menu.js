const HEADER_MENU_BREAKPOINT = window.matchMedia("(max-width: 900px)");

function textoMenuHeader() {
  return window.WECL_I18N?.t("common.headerMenu") || "Menu";
}

function fecharHeaderMenu(nav) {
  nav.classList.remove("open");
  const toggle = nav.querySelector(".header-menu-toggle");
  if (toggle) toggle.setAttribute("aria-expanded", "false");
}

function desmontarHeaderMenu(nav) {
  const panel = nav.querySelector(":scope > .header-menu-panel");
  const toggle = nav.querySelector(":scope > .header-menu-toggle");
  if (!panel || !toggle) return;

  while (panel.firstChild) {
    nav.insertBefore(panel.firstChild, toggle);
  }

  panel.remove();
  toggle.remove();
  nav.classList.remove("header-menu", "open");
  delete nav.dataset.enhanced;
}

function montarHeaderMenu(nav) {
  if (!nav || nav.dataset.enhanced === "true") return;

  nav.dataset.enhanced = "true";
  nav.classList.add("header-menu");

  const panel = document.createElement("div");
  panel.className = "header-menu-panel";

  while (nav.firstChild) {
    panel.appendChild(nav.firstChild);
  }

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "header-menu-toggle";
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", textoMenuHeader());
  toggle.innerHTML = `
    <span class="header-menu-lines" aria-hidden="true">
      <span></span>
      <span></span>
      <span></span>
    </span>
    <span class="header-menu-label">${textoMenuHeader()}</span>
  `;

  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const aberto = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(aberto));
  });

  panel.addEventListener("click", (event) => {
    const alvo = event.target;
    if (alvo instanceof HTMLElement && (alvo.tagName === "A" || alvo.tagName === "BUTTON")) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target)) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  nav.appendChild(toggle);
  nav.appendChild(panel);
  document.dispatchEvent(new Event("wecl:header-menu-rendered"));
}

function sincronizarHeaderMenu() {
  const nav = document.querySelector("header nav");
  if (!nav) return;

  if (HEADER_MENU_BREAKPOINT.matches) {
    montarHeaderMenu(nav);
  } else {
    desmontarHeaderMenu(nav);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", sincronizarHeaderMenu);
} else {
  sincronizarHeaderMenu();
}

HEADER_MENU_BREAKPOINT.addEventListener("change", sincronizarHeaderMenu);
