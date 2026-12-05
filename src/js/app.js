import { renderNavbar, initNavbar } from "./components/navbar.js";
import { renderFooter } from "./components/footer.js";
import { initRouter } from "./router.js";
import { routes } from "./routes.js";
import { getCurrentLanguage, t } from "./i18n/i18n.js";

function mountChrome() {
  document.documentElement.lang = getCurrentLanguage();
  document.title = t("app.title");
  document.getElementById("navbar").innerHTML = renderNavbar();
  document.getElementById("footer").innerHTML = renderFooter();
  initNavbar(onLanguageChange);
}

// Хэл солигдоход navbar, footer болон идэвхтэй хуудсыг дахин зурна
function onLanguageChange() {
  mountChrome();
  window.dispatchEvent(new Event("hashchange"));
}

mountChrome();
initRouter(routes);
