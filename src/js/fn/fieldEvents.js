import { t } from "../i18n/i18n.js";
import { openModal } from "../components/modal.js";
import { renderFieldForm } from "../components/fieldForm.js";
import { initMapPicker } from "../components/mapPicker.js";
import { getFields, saveField, deleteField } from "../services/farmService.js";

export async function openFieldModal(id, refresh) {
  const field = id ? (await getFields()).find((f) => f.id === id) : {};
  openModal({
    title: id ? t("fields.editTitle") : t("fields.add"),
    body: renderFieldForm(field),
    onOpen: initMapPicker,
    onSubmit: async (v) => {
      const num = (x) => (x === "" || x == null ? null : Number(x));
      await saveField({ ...v, area: Number(v.area) || 0, lat: num(v.lat), lng: num(v.lng) });
      await refresh();
    },
  });
}

export function bindFieldRowActions(container, refresh) {
  container.querySelectorAll("[data-edit-field]").forEach((b) =>
    b.addEventListener("click", () => openFieldModal(b.dataset.editField, refresh)),
  );
  container.querySelectorAll("[data-delete-field]").forEach((b) =>
    b.addEventListener("click", async () => {
      if (!confirm(t("fields.deleteWarn"))) return;
      await deleteField(b.dataset.deleteField);
      await refresh();
    }),
  );
}
