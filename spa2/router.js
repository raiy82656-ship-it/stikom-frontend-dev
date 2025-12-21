// Ubah BASE_PATH sesuai lokasi aplikasi pada server.
// Contoh: jika aplikasi berada di http://localhost/abc -> BASE_PATH = "/abc"
// Jika berada langsung di root (http://localhost/) gunakan BASE_PATH = ""
export const BASE_PATH = "";

// mendapatkan path relative aplikasi, misal: /about dari /abc/about ketika BASE_PATH = /abc
function getRelativePath() {  
  let pathname = location.pathname || "/";
  if (BASE_PATH && pathname.startsWith(BASE_PATH)) {
    pathname = pathname.slice(BASE_PATH.length) || "/";
  }
  return pathname.startsWith("/") ? pathname : "/" + pathname;
}

export function navigateTo(path) {
  const target = (BASE_PATH || "") + path;
  history.pushState(null, null, target);
  router();
}

import { loadHome } from "./components/home/home.js";
import { loadAbout } from "./components/about/about.js";
import { store } from "./store.js";

export function router() {
  const path = getRelativePath();
  const routes = [
    { path: "/", view: loadHome },
    { path: "/about", view: loadAbout }
  ];  

  const match = routes.find(r => r.path === path);

  if (!match) {
    document.getElementById("app").innerHTML = "<h2>404 - Halaman tidak ditemukan</h2>";    
    return;
  }

  // Pemanfaatan state global: increment page view setiap kali view dirender
  store.incrementPageViews();
  
  match.view();
}