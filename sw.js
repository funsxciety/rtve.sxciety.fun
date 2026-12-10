const CACHE_PREFIX = "rtve-estudio-pwa-";
const CACHE_NAME = "rtve-estudio-pwa-cheatsheet-20261210i";
const CACHE_FILES = [
  "./app.js?v=c5364b2",
  "./cheatsheet.js?v=progreso-temas",
  "./cheatsheet.css?v=progreso-temas",
  "./assets/0026-get-fonts.gstatic.com__s_dmsans_v17_rP2Hp2ywxg089UriCZOIHTWEBlw-BNY05QUC.woff2",
  "./assets/0031-get-s.gstatic.com__s_geistmono_v6_or3nQ6H-1_WfwkMZI_qYFrodmhHkjkotbA-0GQ79yac.woff2",
  "./assets/0032-get-fonts.gstatic.com__s_dmsans_v17_rP2Fp2ywxg089UriCZa4ET-DJF4e8BH9-Dn8Y1iLA.woff2",
  "./assets/0033-get-fonts.gstatic.com__s_dmsans_v17_rP2Fp2ywxg089UriCZa4Hz-DJF4e8A-ll47TIEM.woff2",
  "./assets/0034-get-fonts.gstatic.com__s_dmsans_v17_rP2Hp2ywxg089UriCZ2IHTWEBlwu8Q-BH18Pfgv.woff2",
  "./assets/0037-get-bolsrounded_v384_sykg-zNym6YjUruM-QrEh7-nyTnjDwKNJ_190FjzaqkNCeE-D-cqmuIS.woff2",
  "./assets/0038-get-s.gstatic.com__s_geistmono_v6_or3nQ6H-1_WfwkMZI_qYFrMdmhHkjkotbA-C58l5Ba4.woff2",
  "./assets/0039-get-.gstatic.com__s_geistmono_v6_or3nQ6H-1_WfwkMZI_qYFg08vz7MhEIVVeA-iW2ugney.woff2",
  "./assets/0040-get-s.gstatic.com__s_geistmono_v6_or3nQ6H-1_WfwkMZI_qYFrgdmhHkjkotbA-DqVHphH-.woff2",
  "./assets/0041-get-s.gstatic.com__s_geistmono_v6_or3nQ6H-1_WfwkMZI_qYFrkdmhHkjkotbA-Dyk9XLrL.woff2",
  "./assets/0042-get-onts.gstatic.com__s_geistmono_v6_or3nQ6H-1_WfwkMZI_qYFrcdmhHkjko-pyAoGB9p.woff2",
  "./assets/index-BfqNxbAB.js?v=c5364b2",
  "./assets/index-DJOxkLuZ.css",
  "./exam-media/TEI-2020-032.webp",
  "./exam-media/TEI-2023-027.webp",
  "./exam-media/TEI-2023-085.webp",
  "./exam-media/TEI-P2025-007.webp",
  "./exam-media/TEI-P2025-014.webp",
  "./exam-media/TEI-P2025-019.webp",
  "./exam-media/TEI-P2025-023.webp",
  "./exam-media/TEI-P2025-025.webp",
  "./exam-media/TEI-P2025-029.webp",
  "./exam-media/TEI-P2025-030.webp",
  "./exam-media/TEI-P2025-034.webp",
  "./icons/favicon.ico",
  "./icons/icon-1024.png",
  "./icons/icon-120.png",
  "./icons/icon-128.png",
  "./icons/icon-144.png",
  "./icons/icon-152.png",
  "./icons/icon-16.png",
  "./icons/icon-167.png",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-256.png",
  "./icons/icon-32.png",
  "./icons/icon-384.png",
  "./icons/icon-48.png",
  "./icons/icon-512.png",
  "./icons/icon-64.png",
  "./icons/icon-72.png",
  "./icons/icon-96.png",
  "./icons/icon-maskable-192.png",
  "./icons/icon-maskable-512.png",
  "./index.html",
  "./manifest.webmanifest",
  "./pocket-assets/devault/edge.worker.js",
  "./pocket-assets/devault/engine.js",
  "./pocket-assets/devault/fonts.css",
  "./pocket-assets/devault/geist-mono-cyrillic-ext-wght-normal-X_5orZeX.woff2",
  "./pocket-assets/devault/geist-mono-cyrillic-wght-normal-DiZS0aHC.woff2",
  "./pocket-assets/devault/geist-mono-latin-ext-wght-normal-Bwz-egvJ.woff2",
  "./pocket-assets/devault/geist-mono-latin-wght-normal-XN7g48iV.woff2",
  "./pocket-assets/devault/geist-mono-symbols2-wght-normal-CO5SzqOn.woff2",
  "./pocket-assets/devault/geist-mono-vietnamese-wght-normal-DadHysG0.woff2",
  "./pocket-assets/devault-renderer.js",
  "./pocket-background.js",
  "./pocket.html"
];
const ASSETS = new Map(CACHE_FILES.map(path => {
  const url = new URL(path, self.registration.scope);
  return [url.pathname, url.href];
}));
const HOME_URL = new URL("./index.html", self.registration.scope).href;
const ROOT_PATH = new URL("./", self.registration.scope).pathname;

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CACHE_FILES)));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(names => Promise.all(names
    .filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
    .map(name => caches.delete(name)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  const assetUrl = url.pathname === ROOT_PATH ? HOME_URL : ASSETS.get(url.pathname);
  if (!assetUrl) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch(request);
      if (response.ok) {
        event.waitUntil(cache.put(assetUrl, response.clone()).catch(() => {}));
        return response;
      }
      return await cache.match(assetUrl) || response;
    } catch {
      const cached = await cache.match(assetUrl);
      return cached || new Response("Sin conexión. Abre la aplicación con conexión una vez para guardarla.", {
        status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    }
  })());
});
