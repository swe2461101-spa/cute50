// Аймгийн мэдээлэл (талбайн жагсаалт) харуулах modal
import { escapeHtml, formatNumber } from "../fn/format.js";
import { t } from "../i18n/i18n.js";

export function renderInfoModal() {
  return `
    <div class="modal" id="infoModal">
      <div class="modal-background"></div>
      <div class="modal-card">
        <header class="modal-card-head">
          <p class="modal-card-title" id="modalTitle"></p>
          <button class="delete" aria-label="close"></button>
        </header>
        <section class="modal-card-body">
          <div id="modalContent"></div>
        </section>
        <footer class="modal-card-foot is-justify-content-flex-end">
          <a class="button is-primary is-small" href="#/log">${t("overviewMap.openLog")}</a>
          <button class="button modal-close-btn is-dark is-small" type="button">${t("overviewMap.close")}</button>
        </footer>
      </div>
    </div>
  `;
}

// Аймаг доторх талбайнуудын жагсаалт
export function renderProvinceFields(fields, logs) {
  if (!fields.length) return `<p class="has-text-grey">${t("overviewMap.noFields")}</p>`;
  return `
    <div class="content">
      ${fields
        .map((f) => {
          const own = logs.filter((l) => l.fieldId === f.id); // огноогоор буурах эрэмбэтэй
          const last = own[0] ? `${escapeHtml(own[0].date)} — ${t(`types.${own[0].type}`)}` : "—";
          return `
            <div class="box app-sublist-item">
              <p class="has-text-weight-semibold mb-1">${escapeHtml(f.name)}</p>
              <p class="is-size-7 mb-0">
                ${t("fields.area")}: ${formatNumber(f.area)} · ${t("fields.logCount")}: ${own.length}<br />
                ${t("map.lastActivity")}: ${last}
              </p>
            </div>`;
        })
        .join("")}
    </div>`;
}

export function openInfoModal({ title, content }) {
  const modal = document.getElementById("infoModal");
  if (!modal) return;
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalContent").innerHTML = content;
  modal.classList.add("is-active");
}

export function closeInfoModal() {
  document.getElementById("infoModal")?.classList.remove("is-active");
}

export function bindInfoModalEvents() {
  const modal = document.getElementById("infoModal");
  if (!modal) return;
  modal.querySelector(".modal-background")?.addEventListener("click", closeInfoModal);
  modal.querySelector(".delete")?.addEventListener("click", closeInfoModal);
  modal.querySelector(".modal-close-btn")?.addEventListener("click", closeInfoModal);
  modal.querySelector(".modal-card-foot a")?.addEventListener("click", closeInfoModal);
}
