// Garde la page sur l'iPhone pour qu'elle s'ouvre sans connexion. Aucune donnée ici.
const V = "gl-2", F = ["./", "manifest.webmanifest", "icone.png"];
addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(f => new Request(f, {cache: "reload"})))).then(() => skipWaiting())));
addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("gl-") && x !== V).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener("fetch", e => { if (e.request.method === "GET" && new URL(e.request.url).origin === location.origin)
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request))); });
