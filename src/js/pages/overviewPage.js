import { renderPageLayout } from "../layouts/pageLayout.js";
import { renderSplitPageLayout } from "../layouts/splitPageLayout.js";
import { t, getCurrentLanguage } from "../i18n/i18n.js";
import { getFields, getLogs } from "../services/farmService.js";
import { loadTxt } from "../services/txtService.js";
import { computeStats } from "../fn/stats.js";
import { renderMap, bindMapEvents } from "../components/map.js";
import { renderOverviewText } from "../components/overviewText.js";
import { renderInfoModal, bindInfoModalEvents } from "../components/infoModal.js";
import { renderSummaryCards } from "../components/summaryCards.js";
import { renderLogTable } from "../components/logTable.js";

export async function renderOverviewPage() {
  const app = document.getElementById("app");
  app.innerHTML = renderPageLayout({ id: "overview", content: `<p>${t("common.loading")}</p>` });

  try {
    const [fields, logs] = await Promise.all([getFields(), getLogs(), loadTxt()]);

    app.innerHTML =
      renderSplitPageLayout({
        pageId: "overview",
        pageTitle: t("overview.title"),
        leftContent: renderMap(),
        rightContent: renderOverviewText(getCurrentLanguage()),
      }) +
      `<section class="section pt-0">
        <div class="container">
          ${renderSummaryCards(computeStats(fields, logs))}
          <div class="box">
            <h2 class="title is-5">${t("overview.recent")}</h2>
            ${renderLogTable(logs.slice(0, 5), fields, { actions: false })}
          </div>
        </div>
      </section>` +
      renderInfoModal();

    bindInfoModalEvents();
    await bindMapEvents(fields, logs);
  } catch (e) {
    console.error(e);
    app.innerHTML = renderPageLayout({ id: "overview", content: `<p class="notification is-danger">${t("common.error")}</p>` });
  }
}
