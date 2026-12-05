import { t } from "../i18n/i18n.js";
import { escapeHtml } from "../fn/format.js";
import { formField, selectOptions } from "./modal.js";
import { PROVINCES } from "../config.js";
import { provinceName } from "../i18n/i18n.js";
import { renderMapPicker } from "./mapPicker.js";

export function renderFieldForm(f = {}) {
  return `
    <input type="hidden" name="id" value="${escapeHtml(f.id)}" />
    <div class="columns is-multiline">
      ${formField(t("fields.name"), `<input class="input" name="name" required value="${escapeHtml(f.name)}" />`, 12)}
      ${formField(t("fields.province"), `<div class="select is-fullwidth"><select name="province">${selectOptions([{ value: "", label: "—" }, ...PROVINCES.map((p) => ({ value: p.key, label: provinceName(p.key) }))], f.province || "")}</select></div>`)}
      ${formField(t("fields.location"), `<input class="input" name="location" value="${escapeHtml(f.location)}" />`)}
      ${formField(t("fields.area"), `<input class="input" type="number" min="0" step="any" name="area" value="${escapeHtml(f.area)}" />`)}
      ${formField(t("fields.lat"), `<input class="input" type="number" step="any" min="-90" max="90" name="lat" value="${escapeHtml(f.lat ?? "")}" />`)}
      ${formField(t("fields.lng"), `<input class="input" type="number" step="any" min="-180" max="180" name="lng" value="${escapeHtml(f.lng ?? "")}" />`)}
      <div class="column is-12"><p class="help mb-2">${t("fields.pickOnMap")}</p>${renderMapPicker()}</div>
      ${formField(t("fields.soil"), `<input class="input" name="soil" value="${escapeHtml(f.soil)}" />`, 12)}
      ${formField(t("fields.notes"), `<textarea class="textarea" name="notes" rows="2">${escapeHtml(f.notes)}</textarea>`, 12)}
    </div>`;
}
