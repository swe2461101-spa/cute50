import { renderPageLayout } from "../layouts/pageLayout.js";
import { t } from "../i18n/i18n.js";
import { getFields, getLogs, resetData } from "../services/farmService.js";
import { summarizeByCrop } from "../fn/stats.js";
import { escapeHtml, formatNumber, toCsv, downloadFile } from "../fn/format.js";

function renderSummaryTable(rows, fields) {
  if (!rows.length) return `<p class="has-text-grey">${t("common.noData")}</p>`;
  const fieldName = (id) => fields.find((f) => f.id === id)?.name ?? "—";
  return `
    <div class="table-container">
      <table class="table is-striped is-fullwidth">
        <thead>
          <tr>
            <th>${t("log.field")}</th><th>${t("log.crop")}</th><th>${t("report.first")}</th>
            <th class="has-text-right">${t("report.harvest")}</th><th class="has-text-right">${t("report.cost")}</th>
            <th class="has-text-right">${t("report.entries")}</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (r) => `
            <tr>
              <td>${escapeHtml(fieldName(r.fieldId))}</td>
              <td>${escapeHtml(r.crop) || "—"}</td>
              <td>${r.first ?? "—"}</td>
              <td class="has-text-right">${formatNumber(r.harvest, 1)}</td>
              <td class="has-text-right">${formatNumber(r.cost)}</td>
              <td class="has-text-right">${r.entries}</td>
            </tr>`,
            )
            .join("")}
        </tbody>
      </table>
    </div>`;
}

async function exportCsv() {
  const [fields, logs] = await Promise.all([getFields(), getLogs()]);
  const fieldName = (id) => fields.find((f) => f.id === id)?.name ?? "";
  const header = [t("log.date"), t("log.field"), t("log.type"), t("log.crop"), t("log.quantity"), t("log.unit"), t("log.cost"), t("log.notes")];
  const rows = logs.map((l) => [l.date, fieldName(l.fieldId), t(`types.${l.type}`), l.crop, l.quantity, t(`units.${l.unit}`), l.cost, l.notes]);
  downloadFile("field-log.csv", toCsv([header, ...rows]), "text/csv");
}

export async function renderReportPage() {
  const app = document.getElementById("app");
  const layout = (content) => renderPageLayout({ id: "report", title: t("report.title"), content });
  app.innerHTML = layout(`<p>${t("common.loading")}</p>`);

  try {
    const [fields, logs] = await Promise.all([getFields(), getLogs()]);
    app.innerHTML = layout(`
      <div class="buttons is-right">
        <button class="button is-primary" id="exportCsvBtn" type="button">
          <span class="icon"><i class="fa-solid fa-download"></i></span><span>${t("report.exportCsv")}</span>
        </button>
        <button class="button is-light" id="resetBtn" type="button">
          <span class="icon"><i class="fa-solid fa-rotate-left"></i></span><span>${t("report.reset")}</span>
        </button>
      </div>
      <div class="box">
        <h2 class="title is-5">${t("report.byCrop")}</h2>
        ${renderSummaryTable(summarizeByCrop(fields, logs), fields)}
      </div>
    `);
    document.getElementById("exportCsvBtn").addEventListener("click", exportCsv);
    document.getElementById("resetBtn").addEventListener("click", async () => {
      if (!confirm(t("report.resetConfirm"))) return;
      await resetData();
      renderReportPage();
    });
  } catch (e) {
    console.error(e);
    app.innerHTML = layout(`<p class="notification is-danger">${t("common.error")}</p>`);
  }
}
