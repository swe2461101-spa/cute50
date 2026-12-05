import { t } from "../i18n/i18n.js";
import { TYPE_COLORS } from "../config.js";
import { escapeHtml, formatNumber } from "../fn/format.js";

export function renderLogTable(logs, fields, { actions = true } = {}) {
  if (!logs.length) return `<p class="has-text-grey">${t("common.noData")}</p>`;
  const fieldName = (id) => fields.find((f) => f.id === id)?.name ?? "—";

  return `
    <div class="table-container">
      <table class="table is-striped is-hoverable is-fullwidth">
        <thead>
          <tr>
            <th>${t("log.date")}</th><th>${t("log.field")}</th><th>${t("log.type")}</th><th>${t("log.crop")}</th>
            <th class="has-text-right">${t("log.quantity")}</th><th class="has-text-right">${t("log.cost")}</th><th>${t("log.notes")}</th>
            ${actions ? `<th>${t("common.actions")}</th>` : ""}
          </tr>
        </thead>
        <tbody>
          ${logs
            .map(
              (l) => `
            <tr>
              <td class="is-nowrap">${escapeHtml(l.date)}</td>
              <td>${escapeHtml(fieldName(l.fieldId))}</td>
              <td><span class="tag ${TYPE_COLORS[l.type] ?? "is-dark"}">${t(`types.${l.type}`)}</span></td>
              <td>${escapeHtml(l.crop) || "—"}</td>
              <td class="has-text-right is-nowrap">${l.quantity ? `${formatNumber(l.quantity, 2)} ${t(`units.${l.unit}`)}` : "—"}</td>
              <td class="has-text-right">${l.cost ? formatNumber(l.cost) : "—"}</td>
              <td>${escapeHtml(l.notes)}</td>
              ${
                actions
                  ? `<td class="app-actions">
                      <button class="button is-small is-light" data-edit-log="${escapeHtml(l.id)}" title="${t("common.edit")}"><i class="fa-solid fa-pen"></i></button>
                      <button class="button is-small is-danger is-light" data-delete-log="${escapeHtml(l.id)}" title="${t("common.delete")}"><i class="fa-solid fa-trash"></i></button>
                    </td>`
                  : ""
              }
            </tr>`,
            )
            .join("")}
        </tbody>
      </table>
    </div>`;
}
