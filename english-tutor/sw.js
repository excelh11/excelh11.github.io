/* 영어 튜터 서비스 워커 — 오프라인 앱 껍데기 캐시 */
const CACHE_NAME = "english-tutor-v15";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./words-a.js",
  "./words-b.js",
  "./words-c.js",
  "./words-d.js",
  "./words-e.js",
  "./words-f.js",
  "./where.js",
  "./rel.js",
  "./idioms.js",
  "./content.js",
  "./writing-levels.js",
  "./chat-lily.js",
  "./app.js",
  "./manifest.json",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(APP_SHELL.map((url) => {
        const full = new URL(url, self.location.href).href;
        return fetch(new Request(full, { cache: "reload" })).then((res) => {
          if (!res.ok) throw new Error("cache failed: " + url);
          return cache.put(full, res);
        });
      })))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // 다른 출처(영영사전 API 등)는 브라우저에 맡김
  if (url.origin !== self.location.origin) return;

  // 새로 올린 파일이 한 번에 반영되도록 네트워크를 먼저 보고(캐시는 재검사), 연결이 안 될 때만 캐시를 씁니다
  event.respondWith(
    fetch(req, { cache: "no-cache" })
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        if (req.mode === "navigate") return caches.match("./index.html");
        return Response.error();
      }))
  );
});
