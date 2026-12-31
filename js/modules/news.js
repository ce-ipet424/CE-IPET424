/* ==========================================
    NOTICIAS: TARJETAS, EXPANSIÓN, PAGINADO Y COMPARTIR
========================================== */
const NEWS_DATA_URL = "/data/news.json";
const NEWS_PAGE_SIZE = 5;
const MESES = [
    "enero",
    "febrero",
    "marzo",
    "abril",
    "mayo",
    "junio",
    "julio",
    "agosto",
    "septiembre",
    "octubre",
    "noviembre",
    "diciembre",
];

let newsItems = [];
let newsShown = 0;

function escapeHtml(text) {
    return String(text ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// "2026-12-01" -> "1 de diciembre de 2026"
function formatFecha(iso) {
    const [anio, mes, dia] = String(iso || "")
        .split("-")
        .map(Number);
    if (!anio || !mes || !dia) return iso || "";
    return `${dia} de ${MESES[mes - 1]} de ${anio}`;
}

function paragraphs(text) {
    return String(text || "")
        .split(/\n+/)
        .filter((line) => line.trim())
        .map((line) => `<p class="text paragraph">${escapeHtml(line)}</p>`)
        .join("");
}

function renderCard(item) {
    const cardId = `noticia-${item.id}`;
    const bodyId = `${cardId}-cuerpo`;
    const tieneImagen = Boolean(item.imagen);
    const titulo = escapeHtml(item.titulo);

    const imagen = tieneImagen
        ? `<button type="button" class="news-card-image" data-media-viewer data-image-url="${escapeHtml(item.imagen)}"
                data-media-title="${titulo}" aria-label="Ver la imagen de ${titulo} en grande">
                <img src="${escapeHtml(item.imagen)}" alt="${titulo}" loading="lazy" />
           </button>`
        : "";

    return `
        <article class="subpage-card news-card" id="${cardId}" data-news-id="${escapeHtml(item.id)}">
            <div class="news-card-main${tieneImagen ? " has-image" : ""}">
                <div class="news-card-text">
                    <span class="news-card-category">${escapeHtml(item.categoria)}</span>
                    <h3 class="news-card-title">${titulo}</h3>
                    ${item.subtitulo ? `<p class="news-card-subtitle">${escapeHtml(item.subtitulo)}</p>` : ""}
                    <div class="news-card-divider" aria-hidden="true"></div>
                    <time class="news-card-date" datetime="${escapeHtml(item.fecha)}">${escapeHtml(formatFecha(item.fecha))}</time>
                    <div class="news-card-body" id="${bodyId}" data-expanded="false">
                        ${paragraphs(item.descripcion)}
                    </div>
                    <div class="news-card-footer">
                        <button type="button" class="news-toggle" aria-expanded="false" aria-controls="${bodyId}">Leer más →</button>
                        <button type="button" class="news-share-inline" aria-label="Compartir noticia ${titulo}" title="Compartir">
                            <span class="news-share-icon" aria-hidden="true"></span>
                        </button>
                    </div>
                </div>
                ${imagen}
            </div>
        </article>`;
}

function renderList() {
    const list = document.getElementById("news-list");
    const status = document.getElementById("news-status");
    const botonMas = document.getElementById("news-button-more");
    const botonTodas = document.getElementById("news-button-all");

    list.innerHTML = newsItems.slice(0, newsShown).map(renderCard).join("");

    const restantes = newsItems.length - newsShown;
    if (status) status.hidden = true;
    if (botonMas) botonMas.hidden = restantes <= 0;
    if (botonTodas) botonTodas.hidden = restantes <= NEWS_PAGE_SIZE;
}

function mostrarNoticia(cardId) {
    const card = document.getElementById(cardId);
    if (!card) return;
    const boton = card.querySelector(".news-toggle");
    const cuerpo = card.querySelector(".news-card-body");
    if (boton && cuerpo) {
        cuerpo.dataset.expanded = "true";
        boton.setAttribute("aria-expanded", "true");
        boton.textContent = "Leer menos ←";
    }
    requestAnimationFrame(() => card.scrollIntoView({ behavior: "smooth", block: "start" }));
}

function mostrarToast() {
    const toast = document.getElementById("toast-copied-link");
    if (!toast) return;
    toast.classList.add("visible");
    setTimeout(() => toast.classList.remove("visible"), 2500);
}

async function compartirNoticia(card) {
    const id = card.dataset.newsId;
    const titulo = card.querySelector(".news-card-title")?.textContent || "Noticia";
    const url = `${window.location.origin}${window.location.pathname}#noticia-${id}`;

    if (navigator.share) {
        try {
            await navigator.share({
                title: `${titulo} | Centro de Estudiantes IPET N° 424`,
                text: titulo,
                url,
            });
            return;
        } catch {
            // El usuario cerró el menú de compartir: no hace falta hacer nada más
            return;
        }
    }

    try {
        await navigator.clipboard.writeText(url);
        mostrarToast();
    } catch {
        window.prompt("Copiá este enlace:", url);
    }
}

function asegurarVisible(cardId) {
    const index = newsItems.findIndex((item) => `noticia-${item.id}` === cardId);
    if (index === -1) return false;
    if (index >= newsShown) {
        newsShown = Math.ceil((index + 1) / NEWS_PAGE_SIZE) * NEWS_PAGE_SIZE;
        renderList();
    }
    return true;
}

export async function initNews() {
    const list = document.getElementById("news-list");
    if (!list) return;

    const status = document.getElementById("news-status");
    const botonMas = document.getElementById("news-button-more");
    const botonTodas = document.getElementById("news-button-all");

    try {
        const response = await fetch(NEWS_DATA_URL);
        if (!response.ok) throw new Error("No se pudo cargar news.json");
        const data = await response.json();

        newsItems = (data.items || [])
            .filter((item) => item && item.titulo)
            .map((item, index) => ({
                ...item,
                id:
                    item.id ||
                    `${String(item.titulo)
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")}-${index}`,
            }))
            .sort((a, b) => String(b.fecha).localeCompare(String(a.fecha)));
    } catch (error) {
        console.warn(error);
        if (status) status.textContent = "No se pudieron cargar las noticias. Probá de nuevo más tarde.";
        return;
    }

    if (!newsItems.length) {
        if (status) status.textContent = "Todavía no hay noticias publicadas.";
        if (botonMas) botonMas.hidden = true;
        if (botonTodas) botonTodas.hidden = true;
        return;
    }

    newsShown = Math.min(NEWS_PAGE_SIZE, newsItems.length);
    renderList();

    botonMas?.addEventListener("click", () => {
        newsShown = Math.min(newsShown + NEWS_PAGE_SIZE, newsItems.length);
        renderList();
    });

    botonTodas?.addEventListener("click", () => {
        newsShown = newsItems.length;
        renderList();
    });

    // Leer / Ocultar y compartir (delegación de eventos)
    list.addEventListener("click", (e) => {
        const card = e.target.closest(".news-card");
        if (!card) return;

        const toggle = e.target.closest(".news-toggle");
        if (toggle) {
            const cuerpo = card.querySelector(".news-card-body");
            const abierta = cuerpo.dataset.expanded === "true";
            cuerpo.dataset.expanded = String(!abierta);
            toggle.setAttribute("aria-expanded", String(!abierta));
            toggle.textContent = abierta ? "Leer más →" : "Leer menos ←";
            return;
        }

        if (e.target.closest(".news-share-inline")) {
            compartirNoticia(card);
        }
    });

    // Enlace directo: noticias.html#noticia-<id>
    const hash = window.location.hash.slice(1);
    if (hash.startsWith("noticia-") && asegurarVisible(hash)) {
        mostrarNoticia(hash);
    }
}

// EJECUCIÓN AUTOMÁTICA AL CARGAR LA PÁGINA
document.addEventListener("DOMContentLoaded", () => {
    initNews();
});
