// Монгол улсын аймгийн SVG газрын зураг (src/img/map.svg)
import { loadMapSvg, getFieldsByProvince } from "../services/mapService.js";
import { openInfoModal, renderProvinceFields } from "./infoModal.js";
import { provinceName, t } from "../i18n/i18n.js";

export function renderMap() {
  return `
    <div class="map-wrap">
      <div id="svg-container"></div>
    </div>
  `;
}

// Аймгийн нэрийг одоогийн хэлээр солино
function updateMapLabels(svgContainer) {
  svgContainer.querySelectorAll("svg text").forEach((text) => {
    if (!text.dataset.key) text.dataset.key = text.textContent.trim();
    text.textContent = provinceName(text.dataset.key);
  });
}

// SVG-г ачаалж, талбайтай аймгуудыг тодруулан, дарахад мэдээлэл гаргана
export async function bindMapEvents(fields, logs) {
  const svgContainer = document.getElementById("svg-container");
  if (!svgContainer) return;

  svgContainer.innerHTML = await loadMapSvg();
  updateMapLabels(svgContainer);

  const withFields = new Set(fields.map((f) => f.province).filter(Boolean));

  // Талбайтай аймгийг тодруулж, pin харуулна
  svgContainer.querySelectorAll("svg path[name]").forEach((path) => {
    const key = path.getAttribute("name")?.trim();
    if (withFields.has(key)) path.classList.add("has-fields");
    path.addEventListener("click", () => showProvince(key));
  });
  svgContainer.querySelectorAll("svg use").forEach((pin) => {
    const key = pin.getAttribute("class")?.trim();
    if (withFields.has(key)) {
      pin.classList.add("is-visible");
      pin.addEventListener("click", () => showProvince(key));
    }
  });

  function showProvince(key) {
    if (!key) return;
    const title = key === "Ulaanbaatar" ? `${provinceName(key)} ${t("overviewMap.city")}` : `${provinceName(key)} ${t("overviewMap.province")}`;
    openInfoModal({ title, content: renderProvinceFields(getFieldsByProvince(fields, key), logs) });
  }
}
