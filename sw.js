const CACHE_NAME = "jomexplore-v2";
const FILES = [
  "index.html",
  "style.css",
  "app.js",
  "manifest.json",
  "images/a_famosa.png",
  "images/background_skyline.png",
  "images/background_sunset_kl.png",
  "images/bangunan_bersejarah.png",
  "images/logo_jomexplore.png",
  "images/tagline.png",
  "images/trofi_keputusan.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(FILES)));
});

self.addEventListener("fetch", e => {
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});