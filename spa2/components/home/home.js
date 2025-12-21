import { store } from "../../store.js";

export async function loadHome() {
    
  const url = "./components/home/home.html";
  const html = await fetch(url).then(r => {
    if (!r.ok) throw new Error("Gagal memuat komponen home: " + r.status);
    return r.text();
  });
  
  const app = document.getElementById("app");
  app.innerHTML = html;

  // elements
  const globalPageviewsEl = document.getElementById("global-pageviews");
  const btnIncrementGlobal = document.getElementById("btn-increment-global");
  const localLikeCountEl = document.getElementById("local-like-count");
  const btnLikeLocal = document.getElementById("btn-like-local");

  // state lokal
  let localLikes = 0;
  function renderLocal() {
    localLikeCountEl.textContent = localLikes;
  }
  renderLocal();
  
  // init data page view dari objek store (state global)
  globalPageviewsEl.textContent = store.state.pageViews ?? 0;

  // tombol yang memodifikasi state global
  btnIncrementGlobal.addEventListener("click", () => {
    store.setState({ pageViews: (store.state.pageViews || 0) + 1 });
  });

  // tombol lokal hanya memodifikasi local state
  btnLikeLocal.addEventListener("click", () => {
    localLikes++;
    renderLocal();
  });

  // mengamati perubahan state global
  const onStateChange = (e) => {
    globalPageviewsEl.textContent = e.detail.pageViews ?? 0;
  };
  window.addEventListener("statechange", onStateChange);

}