import { t } from "../i18n/i18n.js";
import { formatNumber } from "../fn/format.js";

export function renderSummaryCards(stats) {
  const items = [
    { icon: "fa-map-location-dot", color: "has-text-primary", label: t("overview.fields"), value: formatNumber(stats.fields) },
    { icon: "fa-ruler-combined", color: "has-text-info", label: t("overview.area"), value: formatNumber(stats.area) },
    { icon: "fa-book-open", color: "has-text-link", label: t("overview.logs"), value: formatNumber(stats.logs) },
    { icon: "fa-basket-shopping", color: "has-text-success", label: t("overview.harvest"), value: formatNumber(stats.harvest) },
    { icon: "fa-coins", color: "has-text-warning", label: t("overview.cost"), value: formatNumber(stats.cost) },
  ];
  return `
    <div class="columns is-multiline is-mobile">
      ${items
        .map(
          (i) => `
        <div class="column is-6-mobile is-4-tablet">
          <div class="box has-text-centered">
            <span class="icon is-large ${i.color}"><i class="fa-solid ${i.icon} fa-2x"></i></span>
            <p class="heading mt-2">${i.label}</p>
            <p class="title is-4">${i.value}</p>
          </div>
        </div>`,
        )
        .join("")}
    </div>`;
}
