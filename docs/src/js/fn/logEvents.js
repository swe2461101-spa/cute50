import { t } from "../i18n/i18n.js";
import { openModal } from "../components/modal.js";
import { renderLogForm } from "../components/logForm.js";
import { getFields, getLogs, saveLog, deleteLog } from "../services/farmService.js";

async function openLogModal(id, refresh) {
  const fields = await getFields();
  if (!fields.length) {
    alert(t("log.needField"));
    return;
  }
  const log = id ? (await getLogs()).find((l) => l.id === id) : {};
  openModal({
    title: id ? t("log.editTitle") : t("log.add"),
    body: renderLogForm(log, fields),
    onSubmit: async (v) => {
      await saveLog({ ...v, quantity: Number(v.quantity) || 0, cost: Number(v.cost) || 0 });
      await refresh();
    },
  });
}

// Хайлт/шүүлтүүр болон "нэмэх" товчийг холбоно
export function initLogEvents(refresh) {
  document.querySelectorAll("[data-filter]").forEach((el) => el.addEventListener("input", refresh));
  document.getElementById("addLogBtn")?.addEventListener("click", () => openLogModal(null, refresh));
}

// Хүснэгтийн мөр бүрийн засах/устгах товч
export function bindLogRowActions(container, refresh) {
  container.querySelectorAll("[data-edit-log]").forEach((b) =>
    b.addEventListener("click", () => openLogModal(b.dataset.editLog, refresh)),
  );
  container.querySelectorAll("[data-delete-log]").forEach((b) =>
    b.addEventListener("click", async () => {
      if (!confirm(t("common.confirmDelete"))) return;
      await deleteLog(b.dataset.deleteLog);
      await refresh();
    }),
  );
}
