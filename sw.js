// Bei jeder Änderung CACHE_VERSION erhöhen, damit Geräte die neue Version laden.
const CACHE_VERSION = "singhalesisch-v3";
const ASSETS = ["./", "./index.html", "./app.js", "./vocab.js", "./manifest.json", "./icon.svg"];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_VERSION);
    await cache.addAll(ASSETS);
    // Audiodateien zusätzlich speichern. Fehlen sie, funktioniert die App trotzdem.
    try {
      const files = await (await fetch("audio/files.json")).json();
      await cache.addAll(files.map((f) => "audio/" + f));
    } catch (e) {
      console.warn("Audiodateien konnten nicht gespeichert werden:", e);
    }
  })());
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Cache zuerst, dann Netzwerk
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const network = fetch(event.request)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then((c) => c.put(event.request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
