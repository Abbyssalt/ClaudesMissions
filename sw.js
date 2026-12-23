// Guarda los archivos para que la app funcione sin internet.
// Si cambias algo y no se actualiza, sube el número de VERSION.
const VERSION = "mision-v6";
const ARCHIVOS = ["./", "index.html", "estilos.css", "misiones.js", "temas.js", "app.js", "manifest.json", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))));
  self.clients.claim();
});

// Primero intenta internet (para tener lo último); si no hay, usa lo guardado.
self.addEventListener("fetch", e => {
  e.respondWith(
    fetch(e.request)
      .then(r => { const copia = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copia)); return r; })
      .catch(() => caches.match(e.request))
  );
});
