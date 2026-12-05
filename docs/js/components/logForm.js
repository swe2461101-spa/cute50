import { t } from "../i18n/i18n.js";
import { LOG_TYPES, UNITS } from "../config.js";
import { escapeHtml, today } from "../fn/format.js";
import { formField, selectOptions } from "./modal.js";

export function renderLogForm(log = {}, fields = []) {
  const fieldItems = fields.map((f) => ({ value: f.id, label: f.name }));
  const typeItems = LOG_TYPES.map((k) => ({ value: k, label: t(`types.${k}`) }));
  const unitItems = UNITS.map((k) => ({ value: k, label: t(`units.${k}`) }));
  const crops = t("cropList");

  return `
    <input type="hidden" name="id" value="${escapeHtml(log.id)}" />
    <div class="columns is-multiline">
      ${formField(t("log.date"), `<input class="input" type="date" name="date" required value="${escapeHtml(log.date || today())}" />`)}
      ${formField(t("log.field"), `<div class="select is-fullwidth"><select name="fieldId" required>${selectOptions(fieldItems, log.fieldId)}</select></div>`)}
      ${formField(t("log.type"), `<div class="select is-fullwidth"><select name="type">${selectOptions(typeItems, log.type || "sowing")}</select></div>`)}
      ${formField(
        t("log.crop"),
        `<input class="input" name="crop" list="cropOptions" value="${escapeHtml(log.crop)}" />
         <datalist id="cropOptions">${crops.map((c) => `<option value="${escapeHtml(c)}"></option>`).join("")}</datalist>`,
      )}
      ${formField(t("log.quantity"), `<input class="input" type="number" min="0" step="any" name="quantity" value="${escapeHtml(log.quantity ?? "")}" />`)}
      ${formField(t("log.unit"), `<div class="select is-fullwidth"><select name="unit">${selectOptions(unitItems, log.unit || "kg")}</select></div>`)}
      ${formField(t("log.cost"), `<input class="input" type="number" min="0" step="any" name="cost" value="${escapeHtml(log.cost ?? "")}" />`, 12)}
      ${formField(t("log.notes"), `<textarea class="textarea" name="notes" rows="2">${escapeHtml(log.notes)}</textarea>`, 12)}
    </div>`;
}
