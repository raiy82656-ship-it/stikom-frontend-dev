import { store } from "../../store.js";

export async function loadAbout() {
  const url = "./components/about/about.html";
  const html = await fetch(url).then(r => {
    if (!r.ok) throw new Error("Gagal memuat komponen about: " + r.status);
    return r.text();
  });

  const app = document.getElementById("app");
  app.innerHTML = html;

  // elements
  const globalEl = document.getElementById("global-pageviews-about");

  // init data page view dari objek store (state global)
  globalEl.textContent = store.state.pageViews ?? 0;

  // update saat state global berubah
  const onStateChange = (e) => {
    globalEl.textContent = e.detail.pageViews ?? 0;
  };
  window.addEventListener("statechange", onStateChange);
}