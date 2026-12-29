/* ==========================================
    SERVICE WORKER — CE IPET N° 424
    (Preparado en la raíz, aún sin registrar)
========================================== */

const CACHE_NAME = "ce-ipet424-v1";

// Recursos mínimos del "app shell" que existen desde el inicio
const PRECACHE_ASSETS = [
    "/",
    "/index.html",
    "/data/manifest.json",
    "/css/styles.css",
    "/js/main.js",
    "/assets/img/logos/app/light-192.png",
    "/assets/img/logos/app/light-512.png",
    "/assets/img/logos/app/maskable-512.png",
];

// Instalación: guarda en caché los recursos esenciales
self.addEventListener("install", (event) => {
    event.waitUntil(
        caches
            .open(CACHE_NAME)
            .then((cache) => cache.addAll(PRECACHE_ASSETS))
            .then(() => self.skipWaiting()),
    );
});

// Activación: limpia cachés viejas cuando cambies CACHE_NAME
self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
            .then(() => self.clients.claim()),
    );
});

// Intercepción de peticiones
self.addEventListener("fetch", (event) => {
    const { request } = event;

    // Solo interceptar GET del mismo origen y evitar el panel /admin/
    if (request.method !== "GET") return;

    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;
    if (url.pathname.startsWith("/admin")) return;

    // Navegación / páginas HTML: primero red, si falla usa caché
    if (request.mode === "navigate" || request.headers.get("accept")?.includes("text/html")) {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    const copy = response.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
                    return response;
                })
                .catch(async () => {
                    const cached = await caches.match(request);
                    return cached || caches.match("/index.html");
                }),
        );
        return;
    }

    // Estáticos locales (CSS, JS, imágenes, JSON, etc.): caché rápida + actualización en segundo plano
    event.respondWith(
        caches.match(request).then((cached) => {
            const networkFetch = fetch(request)
                .then((response) => {
                    if (response && response.status === 200 && response.type === "basic") {
                        const copy = response.clone();
                        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
                    }
                    return response;
                })
                .catch(() => cached);

            return cached || networkFetch;
        }),
    );
});
