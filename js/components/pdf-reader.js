/* ==========================================
    MODO LECTURA DE PDFS INTEGRADO
========================================== */
export function initPdfReader() {
    const overlay = document.getElementById("pdf-reader-overlay");
    const modalCard = overlay ? overlay.querySelector(".pdf-reader-card") : null;
    const iframe = document.getElementById("pdf-iframe");
    const titleSpan = document.getElementById("pdf-reader-title");
    const closeButton = document.getElementById("pdf-reader-button-close");
    const copyButton = document.getElementById("pdf-reader-button-copy");
    const shareButton = document.getElementById("pdf-reader-button-share");
    const expandButton = document.getElementById("pdf-reader-button-expand");

    if (!overlay || !iframe) {
        return;
    }

    let lastTrigger = null;
    let isRestoringFromHistory = false;

    function getFileSlug(url) {
        if (!url) return "";
        const clean = url.split("?")[0].split("#")[0];
        const fileName = clean.split("/").pop() || "";
        return fileName.replace(/\.[^.]+$/, "");
    }

    function syncPdfUrl(pdfUrl) {
        const url = new URL(window.location.href);
        const slug = getFileSlug(pdfUrl);
        if (slug) {
            url.searchParams.set("pdf", slug);
        } else {
            url.searchParams.delete("pdf");
        }
        url.searchParams.delete("media");
        if (url.href !== window.location.href) {
            window.history.pushState({ pdf: slug || null }, "", url.href);
        }
    }

    function clearPdfUrl() {
        const url = new URL(window.location.href);
        if (!url.searchParams.has("pdf")) return;
        url.searchParams.delete("pdf");
        window.history.replaceState(null, "", url.href);
    }

    function findTriggerBySlug(slug) {
        if (!slug) return null;
        const triggers = document.querySelectorAll("[data-pdf-url], [data-pdf-reader]");
        for (const trigger of triggers) {
            const pdfUrl = trigger.getAttribute("href") || trigger.dataset.pdfUrl || "";
            if (getFileSlug(pdfUrl) === slug) {
                return { trigger, pdfUrl };
            }
        }
        return null;
    }

    // Estado inicial coherente de accesibilidad
    overlay.setAttribute("aria-hidden", overlay.classList.contains("hidden") ? "true" : "false");

    function openPdfModal(pdfUrl, pdfTitle, triggerEl, { syncUrl = true } = {}) {
        lastTrigger = triggerEl || null;
        iframe.src = pdfUrl;
        if (titleSpan) {
            titleSpan.textContent = pdfTitle;
        }
        overlay.classList.remove("hidden");
        overlay.setAttribute("aria-hidden", "false");

        if (syncUrl && !isRestoringFromHistory) {
            syncPdfUrl(pdfUrl);
        }

        if (closeButton) {
            closeButton.focus();
        }
    }

    function closePdfModal({ syncUrl = true } = {}) {
        overlay.classList.add("hidden");
        overlay.setAttribute("aria-hidden", "true");
        iframe.src = ""; // Limpiamos el iframe para liberar memoria
        if (modalCard) {
            modalCard.classList.remove("expanded");
        }
        if (expandButton) {
            expandButton.textContent = "⤢ Expandir";
            expandButton.setAttribute("aria-label", "Expandir visor");
        }

        if (syncUrl && !isRestoringFromHistory) {
            clearPdfUrl();
        }

        if (lastTrigger && typeof lastTrigger.focus === "function") {
            lastTrigger.focus();
            lastTrigger = null;
        }
    }

    if (shareButton) {
        shareButton.addEventListener("click", async () => {
            const pdfUrl = iframe.src;
            if (!pdfUrl) return;
            const pdfTitle = titleSpan?.textContent || "Documento PDF";

            if (navigator.share) {
                try {
                    await navigator.share({ title: pdfTitle, url: window.location.href });
                    return;
                } catch (err) {
                    if (err?.name === "AbortError") return;
                }
            }
            try {
                await navigator.clipboard.writeText(window.location.href);
                const prev = shareButton.textContent;
                shareButton.textContent = "✓ Copiado";
                setTimeout(() => (shareButton.textContent = prev), 2000);
            } catch (err) {
                console.error("No se pudo compartir ni copiar el enlace:", err);
            }
        });
    }

    // Escuchamos clics globales en la página para ambos atributos posibles
    document.addEventListener("click", (e) => {
        const trigger = e.target.closest("[data-pdf-url], [data-pdf-reader]");
        if (!trigger) return;
        // Frenamos por completo la navegación por defecto del navegador
        e.preventDefault();
        const pdfUrl = trigger.getAttribute("href") || trigger.dataset.pdfUrl;
        const pdfTitle = trigger.dataset.pdfTitle || "Documento PDF";
        if (!pdfUrl) return;
        console.log("Abriendo PDF en modo lectura:", pdfUrl);
        openPdfModal(pdfUrl, pdfTitle, trigger);
    });

    if (closeButton) {
        closeButton.addEventListener("click", () => closePdfModal());
    }

    // Cerrar haciendo clic en el fondo oscuro (fuera de .pdf-reader-card)
    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) {
            closePdfModal();
        }
    });

    // Cerrar presionando la tecla ESC
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !overlay.classList.contains("hidden")) {
            closePdfModal();
        }
    });

    if (copyButton) {
        copyButton.addEventListener("click", () => {
            const pdfUrl = iframe.src;
            if (!pdfUrl) return;
            // Copiamos la URL de la página con el parámetro activo al portapapeles
            navigator.clipboard
                .writeText(window.location.href)
                .then(() => {
                    copyButton.textContent = "¡Copiado!";
                    setTimeout(() => {
                        copyButton.textContent = "Copiar enlace";
                    }, 2000);
                })
                .catch((err) => {
                    console.error("Error al copiar el enlace: ", err);
                });
        });
    }

    if (expandButton && modalCard) {
        expandButton.addEventListener("click", () => {
            modalCard.classList.toggle("expanded");
            const isExpanded = modalCard.classList.contains("expanded");
            expandButton.textContent = isExpanded ? "🗗 Restaurar" : "⤢ Expandir";
            expandButton.setAttribute("aria-label", isExpanded ? "Restaurar tamaño del visor" : "Expandir visor");
        });
    }

    function restoreFromUrl() {
        const params = new URLSearchParams(window.location.search);
        const slug = params.get("pdf");
        if (!slug) {
            if (!overlay.classList.contains("hidden")) {
                closePdfModal({ syncUrl: false });
            }
            return;
        }
        const match = findTriggerBySlug(slug);
        if (!match) return;
        const title = match.trigger.dataset.pdfTitle || "Documento PDF";
        openPdfModal(match.pdfUrl, title, match.trigger, { syncUrl: false });
    }

    window.addEventListener("popstate", () => {
        isRestoringFromHistory = true;
        restoreFromUrl();
        isRestoringFromHistory = false;
    });

    restoreFromUrl();
}
