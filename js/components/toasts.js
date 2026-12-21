/* ==========================================
    TOASTS
========================================== */

/* ==========================================
    TOAST AUTOMÁTICO DE NUEVA VERSIÓN
========================================== */
import { getVersion } from "/js/general/version.js";

const SESSION_VERSION_KEY = "tabInitialVersion";
const CHECK_INTERVAL_MS = 5 * 60 * 1000; // cada 5 minutos

export async function initUpdateToast() {
    const toast = document.getElementById("toast-update");
    const reloadButton = document.getElementById("button-reload-page");
    const closeButton = document.getElementById("button-close-update");
    if (!toast) return;
    let initialVersion = sessionStorage.getItem(SESSION_VERSION_KEY);
    if (!initialVersion) {
        try {
            const initialData = await getVersion({ forceRefresh: true });
            initialVersion = initialData.label;
            sessionStorage.setItem(SESSION_VERSION_KEY, initialVersion);
        } catch (error) {
            console.warn("No se pudo obtener la versión inicial de la pestaña.", error);
            return;
        }
    }
    async function checkForNewVersion() {
        try {
            const latestData = await getVersion({ forceRefresh: true });
            const latestVersion = latestData.label;
            if (latestVersion && latestVersion !== initialVersion) {
                toast.classList.add("visible");
            }
        } catch (error) {
            console.warn("No se pudo comprobar si hay versión nueva.", error);
        }
    }
    // Chequeo inicial y luego cada 5 minutos
    checkForNewVersion();
    const intervalId = setInterval(checkForNewVersion, CHECK_INTERVAL_MS);
    // También chequea cuando el usuario vuelve a mirar la pestaña
    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") {
            checkForNewVersion();
        }
    });
    if (reloadButton) {
        reloadButton.addEventListener(
            "click",
            () => {
                clearInterval(intervalId);
                sessionStorage.removeItem(SESSION_VERSION_KEY);
                window.location.reload();
            },
            { once: true },
        );
    }
    if (closeButton) {
        closeButton.addEventListener("click", async () => {
            toast.classList.remove("visible");
            try {
                const latestData = await getVersion({ forceRefresh: true });
                initialVersion = latestData.label;
                sessionStorage.setItem(SESSION_VERSION_KEY, initialVersion);
            } catch {
                // Si falla, queda como estaba
            }
        });
    }
}
