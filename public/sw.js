const CACHE_NAME = "pan-civil-public-v3";
const APP_SHELL = [
  "/", "/index.html", "/about.html", "/services.html", "/gallery.html", "/contact.html", "/aichatbot.html", "/partnerships.html",
  "/index.css", "/home.css", "/about.css", "/services.css", "/gallery.css", "/contact.css", "/aichatbot.css", "/chat.css",
  "/lead-tools.css", "/lead-tools.js", "/index.js", "/about.js", "/services.js", "/gallery.js", "/contact.js", "/aichatbot.js", "/chat.js",
  "/pancivil.png", "/manifest.json", "/app-icon.svg"
];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if (response && response.ok) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
    }
    return response;
  }).catch(() => request.mode === "navigate" ? caches.match("/index.html") : Response.error())));
});
