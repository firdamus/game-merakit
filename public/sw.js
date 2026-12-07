// public/sw.js - Service worker untuk versi web (PWA). Tidak dipakai di APK.
// Strategi: halaman = jaringan dulu (cadangan cache), berkas lain = cache dulu lalu diperbarui diam-diam.
const NAMA_CACHE = "rakitpc-laravel-v12";

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== NAMA_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  if (req.headers.has("range")) return; // audio/video: biarkan browser menangani
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // font Google dll. tidak di-cache
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/auth/") || req.url.endsWith("daftar-foto.json")) return; // selalu ambil yang terbaru dari server Laravel

  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const salinan = res.clone();
          caches.open(NAMA_CACHE).then((c) => c.put("/", salinan));
          return res;
        })
        .catch(() => caches.match("/"))
    );
    return;
  }

  e.respondWith(
    caches.open(NAMA_CACHE).then((cache) =>
      cache.match(req).then((tersimpan) => {
        const dariJaringan = fetch(req)
          .then((res) => {
            if (res.ok && res.type === "basic") cache.put(req, res.clone());
            return res;
          })
          .catch(() => tersimpan || Response.error());
        return tersimpan || dariJaringan;
      })
    )
  );
});
