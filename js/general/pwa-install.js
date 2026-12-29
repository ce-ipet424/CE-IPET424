import { isWhatsNewDisabled, setWhatsNewDisabled } from "/js/components/modals.js";

let deferredPrompt = null;
let listenersBound = false;

function isStandaloneMode() {
    return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

function syncInstallButton() {
    const btn = document.getElementById("button-install-app");
    if (!btn) return;

    if (isStandaloneMode()) {
        btn.disabled = true;
        btn.textContent = "App ya instalada";
        return;
    }

    if (deferredPrompt) {
        btn.disabled = false;
        btn.textContent = "Instalar app";
    } else {
        btn.disabled = true;
        btn.textContent = "Instalar app: no disponible";
    }
}

function syncWhatsNewButton() {
    const btn = document.getElementById("button-toggle-whats-new");
    if (!btn) return;

    const disabled = isWhatsNewDisabled();
    btn.textContent = disabled ? "Novedades: no" : "Novedades: sí";
    btn.setAttribute("aria-pressed", String(!disabled));
}

export function initWebSettingsControls() {
    if (!listenersBound) {
        listenersBound = true;

        window.addEventListener("beforeinstallprompt", (e) => {
            e.preventDefault();
            deferredPrompt = e;
            syncInstallButton();
        });

        window.addEventListener("appinstalled", () => {
            deferredPrompt = null;
            syncInstallButton();
        });

        document.addEventListener("click", async (e) => {
            const installBtn = e.target.closest("#button-install-app");
            if (installBtn && deferredPrompt) {
                deferredPrompt.prompt();
                const { outcome } = await deferredPrompt.userChoice;
                if (outcome === "accepted") {
                    deferredPrompt = null;
                }
                syncInstallButton();
                return;
            }

            const whatsNewBtn = e.target.closest("#button-toggle-whats-new");
            if (whatsNewBtn) {
                setWhatsNewDisabled(!isWhatsNewDisabled());
                syncWhatsNewButton();
            }
        });
    }

    syncInstallButton();
    syncWhatsNewButton();
}
