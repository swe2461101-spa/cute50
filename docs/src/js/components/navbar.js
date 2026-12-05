import { t, toggleLanguage } from "../i18n/i18n.js";

const links = [
  { href: "#/overview", icon: "fa-gauge", color: "has-text-warning", key: "nav.overview" },
  { href: "#/fields", icon: "fa-map-location-dot", color: "has-text-primary", key: "nav.fields" },
  { href: "#/log", icon: "fa-book-open", color: "has-text-link", key: "nav.log" },
  { href: "#/map", icon: "fa-earth-asia", color: "has-text-success", key: "nav.map" },
  { href: "#/report", icon: "fa-chart-column", color: "has-text-info", key: "nav.report" },
];

export function renderNavbar() {
  const current = window.location.hash || "#/overview";
  return `
    <header class="app-sticky app-shadow">
      <nav class="navbar" role="navigation" aria-label="main navigation">
        <div class="container">
          <div class="navbar-brand">
            <a class="navbar-item has-text-weight-bold is-uppercase app-logo" href="#/overview">
              <span class="icon is-medium has-text-primary"><i class="fa-solid fa-seedling fa-lg"></i></span>
              <p><span class="is-hidden-mobile">${t("nav.brandSpan")}</span> ${t("nav.brand")}</p>
            </a>
            <a class="navbar-burger" role="button" aria-expanded="false" data-target="topNavbar">
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
            </a>
          </div>
          <div class="navbar-menu has-text-weight-semibold has-text-centered" id="topNavbar">
            <div class="navbar-start app-top-navbar-right">
              ${links
                .map(
                  (l) => `
                <a class="navbar-item ${current === l.href ? "is-active" : ""}" href="${l.href}">
                  <span class="icon ${l.color}"><i class="fa-solid ${l.icon}"></i></span>
                  <span>${t(l.key)}</span>
                </a>`,
                )
                .join("")}
            </div>
            <div class="navbar-end">
              <a class="navbar-item" href="#" id="langToggle">${t("nav.language")}</a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  `;
}

let hashListenerAdded = false;

export function initNavbar(onLanguageChange) {
  const burger = document.querySelector(".navbar-burger");
  const menu = document.getElementById("topNavbar");
  const languageToggle = document.getElementById("langToggle");
  if (!burger || !menu) return;

  function setMenu(open) {
    burger.classList.toggle("is-active", open);
    menu.classList.toggle("is-active", open);
    burger.setAttribute("aria-expanded", String(open));
  }

  burger.addEventListener("click", () => setMenu(!burger.classList.contains("is-active")));
  menu.querySelectorAll(".navbar-item[href^='#/']").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  languageToggle?.addEventListener("click", (e) => {
    e.preventDefault();
    toggleLanguage();
    onLanguageChange?.();
  });

  // Идэвхтэй цэсийг тодруулах
  if (!hashListenerAdded) {
    hashListenerAdded = true;
    window.addEventListener("hashchange", () => {
      const current = window.location.hash || "#/overview";
      document.querySelectorAll("#topNavbar .navbar-item[href^='#/']").forEach((a) => {
        a.classList.toggle("is-active", a.getAttribute("href") === current);
      });
    });
  }
}
