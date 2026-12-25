/* ==========================================
    VISOR DE IMÁGENES INTEGRADO (MEDIA VIEWER)
========================================== */
export function initMediaViewer() {
    const overlay = document.getElementById("media-viewer-overlay");
    const card = overlay ? overlay.querySelector(".media-viewer-card") : null;
    const img = document.getElementById("media-viewer-img");
    const titleEl = document.getElementById("media-viewer-title");
    const downloadLink = document.getElementById("media-viewer-download");
    const copyButton = document.getElementById("media-viewer-copy");
    const shareButton = document.getElementById("media-viewer-share");
    const closeButton = document.getElementById("media-viewer-close");

    if (!overlay || !card || !img) return;

    let lastTrigger = null;
    let currentUrl = "";
    let currentRawSrc = "";
    let currentTitle = "Imagen";
    let isRestoringFromHistory = false;

    overlay.setAttribute("aria-hidden", overlay.classList.contains("hidden") ? "true" : "false");

    function getFileSlug(url) {
        if (!url) return "";
        const clean = url.split("?")[0].split("#")[0];
        const fileName = clean.split("/").pop() || "";
        return fileName.replace(/\.[^.]+$/, "");
    }

    function syncMediaUrl(mediaUrl) {
        const url = new URL(window.location.href);
        const slug = getFileSlug(mediaUrl);
        if (slug) {
            url.searchParams.set("media", slug);
        } else {
            url.searchParams.delete("media");
        }
        url.searchParams.delete("pdf");
        if (url.href !== window.location.href) {
            window.history.pushState({ media: slug || null }, "", url.href);
        }
    }

    function clearMediaUrl() {
        const url = new URL(window.location.href);
        if (!url.searchParams.has("media")) return;
        url.searchParams.delete("media");
        window.history.replaceState(null, "", url.href);
    }

    function findTriggerBySlug(slug) {
        if (!slug) return null;
        const triggers = document.querySelectorAll("[data-media-viewer], [data-image-url]");
        for (const trigger of triggers) {
            const nestedImg = trigger.tagName === "IMG" ? trigger : trigger.querySelector("img");
            const src =
                trigger.dataset.imageUrl ||
                trigger.getAttribute("href") ||
                nestedImg?.currentSrc ||
                nestedImg?.getAttribute("src") ||
                "";
            if (getFileSlug(src) === slug) {
                return { trigger, src };
            }
        }
        return null;
    }

    function applyOrientation() {
        const isPortrait = img.naturalHeight > img.naturalWidth;
        card.classList.toggle("is-portrait", isPortrait);
        card.classList.toggle("is-landscape", !isPortrait);
    }

    function guessFilename(url, title) {
        const cleanTitle = (title || "imagen")
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9-_]+/gi, "-");
        const extMatch = url.split("?")[0].match(/\.(png|jpe?g|webp|gif|avif|svg)$/i);
        const ext = extMatch ? extMatch[0].toLowerCase() : ".jpg";
        return `${cleanTitle}${ext}`;
    }

    function openMediaViewer(src, title, triggerEl, { syncUrl = true } = {}) {
        lastTrigger = triggerEl || null;
        currentRawSrc = src;
        currentUrl = new URL(src, window.location.href).href;
        currentTitle = title || "Imagen";

        card.classList.remove("is-portrait");
        card.classList.add("is-landscape");

        if (titleEl) titleEl.textContent = currentTitle;
        if (downloadLink) {
            downloadLink.href = currentUrl;
            downloadLink.setAttribute("download", guessFilename(currentUrl, currentTitle));
        }

        img.onload = applyOrientation;
        img.src = currentUrl;
        img.alt = currentTitle;

        overlay.classList.remove("hidden");
        overlay.setAttribute("aria-hidden", "false");

        if (syncUrl && !isRestoringFromHistory) {
            syncMediaUrl(currentRawSrc);
        }

        if (closeButton) closeButton.focus();
    }

    function closeMediaViewer({ syncUrl = true } = {}) {
        overlay.classList.add("hidden");
        overlay.setAttribute("aria-hidden", "true");
        img.onload = null;
        img.src = "";
        img.alt = "";
        currentUrl = "";
        currentRawSrc = "";

        if (syncUrl && !isRestoringFromHistory) {
            clearMediaUrl();
        }

        if (lastTrigger && typeof lastTrigger.focus === "function") {
            lastTrigger.focus();
            lastTrigger = null;
        }
    }

    if (copyButton) {
        copyButton.addEventListener("click", async () => {
            if (!currentUrl) return;
            try {
                await navigator.clipboard.writeText(window.location.href);
                const prev = copyButton.textContent;
                copyButton.textContent = "¡Copiado!";
                setTimeout(() => (copyButton.textContent = prev), 2000);
            } catch (err) {
                console.error("Error al copiar el enlace:", err);
            }
        });
    }

    // Activar en cualquier elemento con [data-media-viewer] o [data-image-url]
    document.addEventListener("click", (e) => {
        const trigger = e.target.closest("[data-media-viewer], [data-image-url]");
        if (!trigger) return;

        const nestedImg = trigger.tagName === "IMG" ? trigger : trigger.querySelector("img");
        const src = trigger.dataset.imageUrl || trigger.getAttribute("href") || nestedImg?.currentSrc || nestedImg?.src;
        if (!src) return;

        e.preventDefault();
        const title = trigger.dataset.mediaTitle || trigger.dataset.imageTitle || nestedImg?.alt || "Imagen";

        openMediaViewer(src, title, trigger);
    });

    // Descarga segura (evita que CORS bloquee `download` en archivos locales/mismo origen)
    if (downloadLink) {
        downloadLink.addEventListener("click", async (e) => {
            if (!currentUrl) return;
            try {
                const res = await fetch(currentUrl);
                if (!res.ok) return;
                const blob = await res.blob();
                const blobUrl = URL.createObjectURL(blob);

                e.preventDefault();
                const tempA = document.createElement("a");
                tempA.href = blobUrl;
                tempA.download = guessFilename(currentUrl, currentTitle);
                document.body.appendChild(tempA);
                tempA.click();
                tempA.remove();
                setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
            } catch {
                // Si hay CORS externo, deja que el navegador intente el enlace directo
            }
        });
    }

    // Compartir (Web Share API con fallback a copiar enlace)
    if (shareButton) {
        shareButton.addEventListener("click", async () => {
            if (!currentUrl) return;

            if (navigator.share) {
                try {
                    await navigator.share({
                        title: currentTitle,
                        url: window.location.href,
                    });
                    return;
                } catch (err) {
                    if (err?.name === "AbortError") return;
                }
            }

            try {
                await navigator.clipboard.writeText(window.location.href);
                const prev = shareButton.textContent;
                shareButton.textContent = "✓ Enlace copiado";
                setTimeout(() => {
                    shareButton.textContent = prev;
                }, 2000);
            } catch (err) {
                console.error("No se pudo compartir ni copiar el enlace:", err);
            }
        });
    }

    if (closeButton) closeButton.addEventListener("click", () => closeMediaViewer());

    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeMediaViewer();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !overlay.classList.contains("hidden")) {
            closeMediaViewer();
        }
    });

    function restoreFromUrl() {
        const params = new URLSearchParams(window.location.search);
        const slug = params.get("media");
        if (!slug) {
            if (!overlay.classList.contains("hidden")) {
                closeMediaViewer({ syncUrl: false });
            }
            return;
        }
        const match = findTriggerBySlug(slug);
        if (!match) return;
        const title =
            match.trigger.dataset.mediaTitle ||
            match.trigger.dataset.imageTitle ||
            match.trigger.querySelector("img")?.alt ||
            "Imagen";
        openMediaViewer(match.src, title, match.trigger, { syncUrl: false });
    }

    window.addEventListener("popstate", () => {
        isRestoringFromHistory = true;
        restoreFromUrl();
        isRestoringFromHistory = false;
    });

    restoreFromUrl();
}
