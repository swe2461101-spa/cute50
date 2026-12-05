import { renderPageLayout } from "../layouts/pageLayout.js";
import { t } from "../i18n/i18n.js";
import { getFields, getLogs } from "../services/farmService.js";
import { renderFieldTable } from "../components/fieldTable.js";
import { openFieldModal, bindFieldRowActions } from "../fn/fieldEvents.js";

export async function renderFieldsPage() {
  const app = document.getElementById("app");
  const layout = (content) => renderPageLayout({ id: "fields", title: t("fields.title"), content });
  app.innerHTML = layout(`<p>${t("common.loading")}</p>`);

  async function draw() {
    const [fields, logs] = await Promise.all([getFields(), getLogs()]);
    const box = document.getElementById("fieldTableBox");
    box.innerHTML = renderFieldTable(fields, logs);
    bindFieldRowActions(box, draw);
  }

  try {
    app.innerHTML = layout(`
      <div class="buttons is-right">
        <button class="button is-primary" id="addFieldBtn" type="button">
          <span class="icon"><i class="fa-solid fa-plus"></i></span><span>${t("fields.add")}</span>
        </button>
      </div>
      <div class="box" id="fieldTableBox"></div>
    `);
    document.getElementById("addFieldBtn").addEventListener("click", () => openFieldModal(null, draw));
    await draw();
  } catch (e) {
    console.error(e);
    app.innerHTML = layout(`<p class="notification is-danger">${t("common.error")}</p>`);
  }
}
