import { t } from "../i18n/i18n.js";
import { escapeHtml } from "../fn/format.js";

// Form-ийн талбар (label + control)
export function formField(label, controlHtml, size = 6) {
  return `
    <div class="column is-${size}">
      <div class="field">
        <label class="label">${label}</label>
        <div class="control">${controlHtml}</div>
      </div>
    </div>`;
}

// <select>-ийн сонголтууд: items = [{ value, label }]
export function selectOptions(items, selected = "") {
  return items
    .map((i) => `<option value="${escapeHtml(i.value)}" ${i.value === selected ? "selected" : ""}>${escapeHtml(i.label)}</option>`)
    .join("");
}

// Bulma modal: submit дарахад form-ийн утгуудыг onSubmit(values)-д дамжуулна
export function openModal({ title, body, onSubmit, onOpen }) {
  const el = document.createElement("div");
  el.className = "modal is-active";
  el.innerHTML = `
    <div class="modal-background"></div>
    <div class="modal-card">
      <form class="app-modal-form">
        <header class="modal-card-head">
          <p class="modal-card-title">${escapeHtml(title)}</p>
          <button type="button" class="delete" aria-label="close" data-close></button>
        </header>
        <section class="modal-card-body">${body}</section>
        <footer class="modal-card-foot">
          <button class="button is-primary" type="submit">${t("common.save")}</button>
          <button class="button" type="button" data-close>${t("common.cancel")}</button>
        </footer>
      </form>
    </div>`;
  document.body.appendChild(el);

  const onKey = (e) => e.key === "Escape" && close();
  function close() {
    document.removeEventListener("keydown", onKey);
    el.remove();
  }

  document.addEventListener("keydown", onKey);
  el.querySelector(".modal-background").addEventListener("click", close);
  el.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", close));
  el.querySelector("form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.target));
    await onSubmit(values);
    close();
  });
  el.querySelector("input:not([type=hidden]), select, textarea")?.focus();
  onOpen?.(el);
}
