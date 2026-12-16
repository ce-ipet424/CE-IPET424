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
    const expandButton = document.getElementById("pdf-reader-button-expand");
    if (!overlay || !iframe) {
        return;
    }
    let lastTrigger = null;
    // Estado inicial coherente de accesibilidad
    overlay.setAttribute("aria-hidden", overlay.classList.contains("hidden") ? "true" : "false");
    function openPdfModal(pdfUrl, pdfTitle, triggerEl) {
        lastTrigger = triggerEl || null;
        iframe.src = pdfUrl;
        if (titleSpan) {
            titleSpan.textContent = pdfTitle;
        }
        overlay.classList.remove("hidden");
        overlay.setAttribute("aria-hidden", "false");
        if (closeButton) {
            closeButton.focus();
        }
    }
    function closePdfModal() {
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
        if (lastTrigger && typeof lastTrigger.focus === "function") {
            lastTrigger.focus();
            lastTrigger = null;
        }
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
        closeButton.addEventListener("click", closePdfModal);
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
            // Copiamos la URL al portapapeles
            navigator.clipboard
                .writeText(pdfUrl)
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
}
