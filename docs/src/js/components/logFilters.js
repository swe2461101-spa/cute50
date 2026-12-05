import { t } from "../i18n/i18n.js";
import { LOG_TYPES } from "../config.js";
import { selectOptions } from "./modal.js";

export function renderLogFilters(fields) {
  const fieldItems = [{ value: "", label: t("common.all") }, ...fields.map((f) => ({ value: f.id, label: f.name }))];
  const typeItems = [{ value: "", label: t("common.all") }, ...LOG_TYPES.map((k) => ({ value: k, label: t(`types.${k}`) }))];

  return `
    <div class="columns is-vcentered">
      <div class="column is-3">
        <div class="select is-fullwidth"><select data-filter="fieldId">${selectOptions(fieldItems)}</select></div>
      </div>
      <div class="column is-3">
        <div class="select is-fullwidth"><select data-filter="type">${selectOptions(typeItems)}</select></div>
      </div>
      <div class="column">
        <input class="input" type="search" data-filter="q" placeholder="${t("common.search")}" />
      </div>
      <div class="column is-narrow">
        <button class="button is-primary is-fullwidth" id="addLogBtn" type="button">
          <span class="icon"><i class="fa-solid fa-plus"></i></span><span>${t("log.add")}</span>
        </button>
      </div>
    </div>`;
}
