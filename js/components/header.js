/* ==========================================
    VENTANAS MODALES DEL HEADER
========================================== */
import { initWebSettingsControls } from "/js/general/pwa-install.js";

// Variable global en el archivo para guardar el índice una vez descargado
let searchIndexCache = null;
const ADMIN_PASSKEY = "CE2027";
const ADMIN_URL = "/admin/index.html";

// Escapa texto antes de insertarlo como HTML (el índice lo editan personas desde el panel)
function escapeHtml(text) {
    return String(text ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

export function initHeader() {
    const modal = document.getElementById("header-modal");
    if (!modal) return;
    const modalTitle = document.getElementById("modal-title");
    const modalBody = document.getElementById("modal-body");
    const closebutton = document.getElementById("button-close-header-modal");
    const overlay = document.getElementById("modal-overlay");
    const modalMap = {
        "header-button-search": { title: "Buscador del Sitio", contentId: "content-search" },
        "header-mobile-button-search": { title: "Buscador del Sitio", contentId: "content-search" },
        "header-button-themes": { title: "Temas y Colores", contentId: "content-themes" },
        "header-button-accessibility": { title: "Accesibilidad", contentId: "content-accessibility" },
        "header-button-info": { title: "Información", contentId: "content-info" },
        "header-button-settings": { title: "Opciones de Interfaz", contentId: "content-settings" },
        "header-button-share": { title: "Compartir Sitio", contentId: "content-share" },
        "header-button-admin": { title: "Acceso a Administración", contentId: "content-admin" },
    };
    let activeContentNode = null;
    let activeSourceContainer = null;
    const openModal = (key) => {
        const config = modalMap[key];
        if (!config) return;
        modalTitle.textContent = config.title;
        modalBody.innerHTML = "";
        activeSourceContainer = document.getElementById(config.contentId);
        if (activeSourceContainer) {
            activeContentNode = activeSourceContainer.firstElementChild;
            while (activeSourceContainer.firstChild) {
                modalBody.appendChild(activeSourceContainer.firstChild);
            }
        }
        modal.classList.add("is-active");
        modal.setAttribute("aria-hidden", "false");
        // Si abrió el buscador, enfocamos el input automáticamente
        if (key === "header-button-search" || key === "header-mobile-button-search") {
            setTimeout(() => {
                const searchInput = document.getElementById("modal-search-input");
                if (searchInput) searchInput.focus();
                initLiveSearch();
            }, 100);
        }
        // Si abrió "Compartir Sitio", inicializamos el botón del QR del sitio
        if (key === "header-button-share") {
            initSiteShareQr();
        }
        // Si abrió "Admin"
        if (key === "header-button-admin") {
            initAdminAccessModal();
        }
    };
    const closeModal = () => {
        if (activeSourceContainer && modalBody.hasChildNodes()) {
            while (modalBody.firstChild) {
                activeSourceContainer.appendChild(modalBody.firstChild);
            }
        }
        modal.classList.remove("is-active");
        modal.setAttribute("aria-hidden", "true");
    };
    Object.keys(modalMap).forEach((id) => {
        const button = document.getElementById(id);
        if (button) {
            button.addEventListener("click", (e) => {
                if (id === "header-button-admin") {
                    e.preventDefault();
                }
                openModal(id);
            });
        }
    });
    if (closebutton) closebutton.addEventListener("click", closeModal);
    if (overlay) overlay.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("is-active")) {
            closeModal();
        }
    });
    initWebSettingsControls();
    initMobileSettingsModal();
}

// Lógica de filtrado en tiempo real para el buscador
async function initLiveSearch() {
    const input = document.getElementById("modal-search-input");
    const resultsContainer = document.getElementById("modal-search-results");
    if (!input || !resultsContainer) return;
    // 1. Cargamos el archivo JSON mediante fetch la primera vez
    if (!searchIndexCache) {
        try {
            const response = await fetch("/data/search-index.json");
            if (!response.ok) throw new Error("No se pudo cargar el índice de búsqueda");
            const data = await response.json();
            searchIndexCache = Array.isArray(data) ? data : data.items || [];
        } catch (error) {
            console.error(error);
            resultsContainer.innerHTML = `<p class="modal-search-no-results">Error al cargar el buscador.</p>`;
            return;
        }
    }
    // Limpiamos eventos anteriores para que no se dupliquen si abrís y cerrás el modal
    input.oninput = null;
    input.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase().trim();
        resultsContainer.innerHTML = "";
        if (query.length === 0) {
            resultsContainer.innerHTML = `<p class="modal-search-hint">Escribe algo para comenzar la búsqueda en el sitio...</p>`;
            return;
        }
        // 2. Filtramos evaluando título, descripción, tipo Y el array de keywords
        const filtered = searchIndexCache.filter((item) => {
            if (!item || !item.title) return false;
            const matchTitle = String(item.title).toLowerCase().includes(query);
            const matchDesc = String(item.description || "")
                .toLowerCase()
                .includes(query);
            const matchType = String(item.type || "")
                .toLowerCase()
                .includes(query);
            // Revisamos si alguna de las palabras clave del array coincide con lo que se busca
            const matchKeywords =
                Array.isArray(item.keywords) &&
                item.keywords.some((keyword) => String(keyword).toLowerCase().includes(query));
            return matchTitle || matchDesc || matchType || matchKeywords;
        });
        if (filtered.length === 0) {
            resultsContainer.innerHTML = `<p class="modal-search-no-results">No se encontraron resultados para "${escapeHtml(query)}".</p>`;
            return;
        }
        filtered.forEach((item) => {
            const resultLink = document.createElement("a");
            resultLink.className = "modal-search-result-item";
            if (item.isPdf) {
                // Si es PDF, le inyectamos los atributos para que abra con tu visor modal de lectura existente
                resultLink.setAttribute("href", item.url);
                resultLink.setAttribute("data-pdf-url", item.url);
                resultLink.setAttribute("data-pdf-title", String(item.title));
                resultLink.addEventListener("click", () => {
                    const modal = document.getElementById("header-modal");
                    if (modal) modal.classList.remove("is-active"); // Cierra el modal de búsqueda al abrir el PDF
                });
            } else {
                resultLink.href = item.url;
            }
            resultLink.innerHTML = `
                <span class="modal-search-result-type">${escapeHtml(item.type)}</span>
                <span class="modal-search-result-title">${escapeHtml(item.title)}</span>
                <p class="modal-search-result-description">${escapeHtml(item.description)}</p>
            `;
            resultsContainer.appendChild(resultLink);
        });
    });
}

let siteQrInstance = null;
let qrScriptLoadingPromise = null;

function loadQrLibrary() {
    if (typeof window.QRCodeStyling !== "undefined") {
        return Promise.resolve();
    }
    if (qrScriptLoadingPromise) {
        return qrScriptLoadingPromise;
    }
    qrScriptLoadingPromise = new Promise((resolve, reject) => {
        const existingScript = document.querySelector('script[src*="qr-code-styling"]');
        if (existingScript) {
            existingScript.addEventListener("load", () => resolve(), { once: true });
            existingScript.addEventListener("error", () => reject(new Error("Error al cargar qr-code-styling")), {
                once: true,
            });
            return;
        }
        const script = document.createElement("script");
        script.src = "/assets/libs/qr-code-styling.min.js";
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error("No se pudo cargar assets/libs/qr-code-styling.min.js"));
        document.head.appendChild(script);
    });
    return qrScriptLoadingPromise;
}

function initSiteShareQr() {
    const buttonGenerateQr = document.getElementById("button-generate-qr");
    const qrWrapper = document.getElementById("modal-share-site-qr-wrapper");
    const qrContainer = document.getElementById("modal-share-site-qr-container");
    const qrUrlLabel = document.getElementById("modal-share-site-qr-url");
    if (!buttonGenerateQr || !qrWrapper || !qrContainer) {
        return;
    }
    if (buttonGenerateQr.dataset.qrBound === "true") {
        return;
    }
    buttonGenerateQr.dataset.qrBound = "true";
    buttonGenerateQr.addEventListener("click", async () => {
        try {
            await loadQrLibrary();
        } catch (err) {
            console.error(err);
            return;
        }
        if (typeof window.QRCodeStyling === "undefined") {
            return;
        }
        const currentUrl = window.location.href;
        const CE_LOGO_PATH = "/assets/img/favicons/light.png";
        const presetOptions = {
            width: 200,
            height: 200,
            margin: 8,
            type: "canvas",
            data: currentUrl,
            image: CE_LOGO_PATH,
            dotsOptions: {
                color: "#014cc7",
                type: "rounded",
            },
            cornersSquareOptions: {
                color: "#014cc7",
                type: "rounded",
            },
            cornersDotOptions: {
                color: "#014cc7",
                type: "rounded",
            },
            backgroundOptions: {
                color: "#ffffff",
            },
            imageOptions: {
                crossOrigin: "anonymous",
                margin: 2,
                imageSize: 0.9,
            },
            qrOptions: {
                errorCorrectionLevel: "M",
            },
        };
        qrWrapper.hidden = false;
        if (qrUrlLabel) {
            qrUrlLabel.textContent = currentUrl;
        }
        if (!siteQrInstance) {
            siteQrInstance = new window.QRCodeStyling(presetOptions);
            siteQrInstance.append(qrContainer);
        } else {
            siteQrInstance.update(presetOptions);
        }
    });
}

function initAdminAccessModal(onClose) {
    const form = document.getElementById("modal-admin-access-form");
    const input = document.getElementById("input-admin-password");
    const errorMsg = document.getElementById("modal-admin-error-msg");
    if (!form || !input) return;
    if (errorMsg) errorMsg.hidden = true;
    input.value = "";
    setTimeout(() => input.focus(), 100);
    form.onsubmit = (e) => {
        e.preventDefault();
        if (input.value.trim() === ADMIN_PASSKEY) {
            if (typeof onClose === "function") {
                onClose();
            }
            window.location.href = ADMIN_URL;
        } else {
            if (errorMsg) errorMsg.hidden = false;
            input.select();
        }
    };
}

export function initMobileSettingsModal() {
    const openButton = document.getElementById("header-mobile-button-settings");
    const modal = document.getElementById("mobile-settings-modal");
    const backdrop = document.getElementById("mobile-settings-backdrop");
    const closeButton = document.getElementById("mobile-settings-close");

    if (!openButton || !modal) return;

    const cards = Array.from(modal.querySelectorAll(".mobile-accordion-card"));

    const restoreCardContent = (card) => {
        const contentId = card.dataset.contentId;
        const source = contentId ? document.getElementById(contentId) : null;
        const body = card.querySelector(".mobile-accordion-body");
        if (!source || !body) return;

        while (body.firstChild) {
            source.appendChild(body.firstChild);
        }
    };

    const closeAllCards = (exceptCard = null) => {
        cards.forEach((card) => {
            if (card === exceptCard) return;
            card.classList.remove("open");
            const trigger = card.querySelector(".mobile-accordion-trigger");
            if (trigger) trigger.setAttribute("aria-expanded", "false");
            restoreCardContent(card);
        });
    };

    const closeModal = () => {
        const activeEl = document.activeElement;
        if (activeEl && modal.contains(activeEl)) {
            if (typeof activeEl.blur === "function") activeEl.blur();
            if (openButton && typeof openButton.focus === "function") openButton.focus();
        }

        closeAllCards();
        modal.classList.add("hidden");
        modal.setAttribute("aria-hidden", "true");
        modal.inert = true;
        document.body.classList.remove("mobile-settings-open");
    };

    const openModal = () => {
        modal.inert = false;
        modal.classList.remove("hidden");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("mobile-settings-open");
    };

    openButton.addEventListener("click", (e) => {
        e.stopPropagation();
        if (modal.classList.contains("hidden")) {
            openModal();
        } else {
            closeModal();
        }
    });

    if (closeButton) closeButton.addEventListener("click", closeModal);
    if (backdrop) backdrop.addEventListener("click", closeModal);

    cards.forEach((card) => {
        const trigger = card.querySelector(".mobile-accordion-trigger");
        const body = card.querySelector(".mobile-accordion-body");
        const contentId = card.dataset.contentId;

        if (!trigger || !body || !contentId) return;

        trigger.addEventListener("click", () => {
            const willOpen = !card.classList.contains("open");
            closeAllCards(card);

            if (willOpen) {
                const source = document.getElementById(contentId);
                if (source) {
                    while (source.firstChild) {
                        body.appendChild(source.firstChild);
                    }
                }
                card.classList.add("open");
                trigger.setAttribute("aria-expanded", "true");
            } else {
                card.classList.remove("open");
                trigger.setAttribute("aria-expanded", "false");
                restoreCardContent(card);
            }
        });
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modal.classList.contains("hidden")) {
            closeModal();
        }
    });
}
