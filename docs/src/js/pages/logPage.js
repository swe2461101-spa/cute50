import { renderPageLayout } from "../layouts/pageLayout.js";
import { t } from "../i18n/i18n.js";
import { getFields, getLogs } from "../services/farmService.js";
import { renderLogFilters } from "../components/logFilters.js";
import { renderLogTable } from "../components/logTable.js";
import { initLogEvents, bindLogRowActions } from "../fn/logEvents.js";

export async function renderLogPage() {
  const app = document.getElementById("app");
  const layout = (content) => renderPageLayout({ id: "log", title: t("log.title"), content });
  app.innerHTML = layout(`<p>${t("common.loading")}</p>`);

  const filterValue = (name) => document.querySelector(`[data-filter="${name}"]`)?.value ?? "";

  // Шүүлтүүрийн утгаар түүхийг шүүж хүснэгтийг дахин зурна
  async function draw() {
    const [fields, logs] = await Promise.all([getFields(), getLogs()]);
    const fieldId = filterValue("fieldId");
    const type = filterValue("type");
    const q = filterValue("q").trim().toLowerCase();

    const filtered = logs.filter((l) => {
      if (fieldId && l.fieldId !== fieldId) return false;
      if (type && l.type !== type) return false;
      if (q && !`${l.crop} ${l.notes}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const box = document.getElementById("logTableBox");
    box.innerHTML = renderLogTable(filtered, fields);
    bindLogRowActions(box, draw);
  }

  try {
    const fields = await getFields();
    app.innerHTML = layout(`${renderLogFilters(fields)}<div class="box" id="logTableBox"></div>`);
    initLogEvents(draw);
    await draw();
  } catch (e) {
    console.error(e);
    app.innerHTML = layout(`<p class="notification is-danger">${t("common.error")}</p>`);
  }
}
