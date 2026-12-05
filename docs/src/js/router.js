export function initRouter(routes) {
  function renderRoute() {
    const hash = window.location.hash || "#/overview";
    const page = routes[hash];

    if (page) {
      page();
    } else {
      const notFound = routes["#/404"];
      if (notFound) notFound();
    }
    window.scrollTo(0, 0);
  }

  // Хуудас анх ачаалагдахад
  window.addEventListener("load", renderRoute);
  // URL-ийн # хэсэг өөрчлөгдөх бүрд
  window.addEventListener("hashchange", renderRoute);
  // module ачаалагдах үед load event өнгөрсөн байж болно
  if (document.readyState === "complete") renderRoute();
}
