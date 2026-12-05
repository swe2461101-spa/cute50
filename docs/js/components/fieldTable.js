import { t } from "../i18n/i18n.js";
import { escapeHtml, formatNumber } from "../fn/format.js";
import { provinceName } from "../i18n/i18n.js";

export function renderFieldTable(fields, logs) {
  if (!fields.length) return `<p class="has-text-grey">${t("common.noData")}</p>`;
  return `
    <div class="table-container">
      <table class="table is-striped is-hoverable is-fullwidth">
        <thead>
          <tr>
            <th>${t("fields.name")}</th><th>${t("fields.province")}</th><th>${t("fields.location")}</th><th class="has-text-right">${t("fields.area")}</th>
            <th>${t("fields.soil")}</th><th class="has-text-right">${t("fields.logCount")}</th><th>${t("common.actions")}</th>
          </tr>
        </thead>
        <tbody>
          ${fields
            .map(
              (f) => `
            <tr>
              <td><strong>${escapeHtml(f.name)}</strong></td>
              <td>${escapeHtml(provinceName(f.province)) || "—"}</td>
              <td>${escapeHtml(f.location)}</td>
              <td class="has-text-right">${formatNumber(f.area)}</td>
              <td>${escapeHtml(f.soil)}</td>
              <td class="has-text-right">${logs.filter((l) => l.fieldId === f.id).length}</td>
              <td class="app-actions">
                <button class="button is-small is-light" data-edit-field="${escapeHtml(f.id)}" title="${t("common.edit")}"><i class="fa-solid fa-pen"></i></button>
                <button class="button is-small is-danger is-light" data-delete-field="${escapeHtml(f.id)}" title="${t("common.delete")}"><i class="fa-solid fa-trash"></i></button>
              </td>
            </tr>`,
            )
            .join("")}
        </tbody>
      </table>
    </div>`;
}
