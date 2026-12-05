import { renderPageLayout } from "../layouts/pageLayout.js";
import { t } from "../i18n/i18n.js";
import { getFields, getLogs } from "../services/farmService.js";
import { renderMap, bindMapEvents, renderUnlocatedList } from "../components/leafletMap.js";

export async function renderMapPage() {
  const app = document.getElementById("app");
  const layout = (content) => renderPageLayout({ id: "map", title: t("map.title"), content });
  app.innerHTML = layout(`<p>${t("common.loading")}</p>`);

  try {
    const [fields, logs] = await Promise.all([getFields(), getLogs()]);
    app.innerHTML = layout(`
      <p class="has-text-centered mb-4">${t("map.intro")}</p>
      ${window.L ? renderMap() : `<p class="notification is-danger">${t("map.noLibrary")}</p>`}
      ${renderUnlocatedList(fields)}
    `);
    bindMapEvents(fields, logs);
  } catch (e) {
    console.error(e);
    app.innerHTML = layout(`<p class="notification is-danger">${t("common.error")}</p>`);
  }
}
