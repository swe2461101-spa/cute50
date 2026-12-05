import { renderOverviewPage } from "./pages/overviewPage.js";
import { renderFieldsPage } from "./pages/fieldsPage.js";
import { renderLogPage } from "./pages/logPage.js";
import { renderMapPage } from "./pages/mapPage.js";
import { renderReportPage } from "./pages/reportPage.js";
import { renderNotFoundPage } from "./pages/notFoundPage.js";

export const routes = {
  "#/overview": renderOverviewPage,
  "#/fields": renderFieldsPage,
  "#/log": renderLogPage,
  "#/map": renderMapPage,
  "#/report": renderReportPage,
  "#/404": renderNotFoundPage,
};
