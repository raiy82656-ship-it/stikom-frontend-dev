import { router, navigateTo, BASE_PATH } from "./router.js";

// klik pada <a data-link> untuk navigasi SPA
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[data-link]");
  if (!a) return;
  e.preventDefault();
  
  const href = a.getAttribute("href");
  // pastikan path dimulai dengan /
  const normalized = href.startsWith("/") ? href : "/" + href;
  navigateTo(normalized);
});

window.addEventListener("DOMContentLoaded", () => {
  router();
});

window.addEventListener("popstate", () => {
  router();
});