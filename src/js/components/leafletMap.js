import { t } from "../i18n/i18n.js";
import { escapeHtml, formatNumber } from "../fn/format.js";
import { getFieldMarkers, hasCoords } from "../services/mapService.js";
import { MAP_DEFAULT_CENTER, MAP_DEFAULT_ZOOM, MAP_FIELD_ZOOM, TILE_URL, TILE_ATTRIBUTION } from "../config.js";

let currentMap = null;

export function createTileLayer() {
  return window.L.tileLayer(TILE_URL, { maxZoom: 19, attribution: TILE_ATTRIBUTION });
}

export function renderMap() {
  return `<div id="fieldMap" class="app-map"></div>`;
}

function popupHtml({ field, logCount, lastLog }) {
  const last = lastLog ? `${escapeHtml(lastLog.date)} — ${t(`types.${lastLog.type}`)}` : "—";
  return `
    <strong>${escapeHtml(field.name)}</strong><br />
    ${escapeHtml(field.location)}<br />
    ${t("fields.area")}: ${formatNumber(field.area)}<br />
    ${t("fields.soil")}: ${escapeHtml(field.soil) || "—"}<br />
    ${t("fields.logCount")}: ${logCount}<br />
    ${t("map.lastActivity")}: ${last}<br />
    <a href="#/log">${t("map.openLog")}</a>`;
}

// Талбай бүрийг marker болгон зурна
export function bindMapEvents(fields, logs) {
  const el = document.getElementById("fieldMap");
  if (!el || !window.L) return;
  const L = window.L;

  currentMap?.remove();
  currentMap = L.map(el).setView(MAP_DEFAULT_CENTER, MAP_DEFAULT_ZOOM);
  createTileLayer().addTo(currentMap);

  const markers = getFieldMarkers(fields, logs);
  const layers = markers.map((m) =>
    L.marker([m.field.lat, m.field.lng]).addTo(currentMap).bindPopup(popupHtml(m)).bindTooltip(m.field.name),
  );

  if (layers.length === 1) {
    currentMap.setView([markers[0].field.lat, markers[0].field.lng], MAP_FIELD_ZOOM);
  } else if (layers.length > 1) {
    currentMap.fitBounds(L.featureGroup(layers).getBounds().pad(0.2));
  }
}

export function renderUnlocatedList(fields) {
  const missing = fields.filter((f) => !hasCoords(f));
  if (!missing.length) return "";
  return `
    <div class="notification is-warning is-light mt-4">
      <p class="has-text-weight-semibold">${t("map.noCoords")}</p>
      <p>${missing.map((f) => escapeHtml(f.name)).join(", ")}</p>
    </div>`;
}
