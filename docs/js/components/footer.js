import { t } from "../i18n/i18n.js";

export function renderFooter() {
  return `
    <footer class="footer app-footer">
      <div class="content has-text-centered">
        <p>${t("footer")}</p>
      </div>
    </footer>
  `;
}
