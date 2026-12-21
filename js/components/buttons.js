/* ==========================================
    BOTONES DE INTERFAZ Y UTILIDADES
========================================== */
import { playSound } from "/js/general/sound.js";

function getAsideLabels(aside, isOpen) {
    const id = aside?.id || "";
    if (id === "aside-drawer-news") {
        return {
            ariaLabel: isOpen ? "Cerrar panel de novedades" : "Abrir panel de novedades",
            title: isOpen ? "Cerrar panel" : "Abrir panel",
        };
    }
    if (id === "aside-drawer-widgets") {
        return {
            ariaLabel: isOpen ? "Cerrar panel de widgets" : "Abrir panel de widgets",
            title: isOpen ? "Cerrar panel" : "Abrir panel",
        };
    }
    return {
        ariaLabel: isOpen ? "Cerrar panel lateral" : "Abrir panel lateral",
        title: isOpen ? "Cerrar panel" : "Abrir panel",
    };
}

function syncAsideToggle(aside, buttonToggle, isOpen) {
    if (!buttonToggle) return;
    const { ariaLabel, title } = getAsideLabels(aside, isOpen);
    buttonToggle.classList.toggle("open", isOpen);
    buttonToggle.setAttribute("aria-expanded", String(isOpen));
    buttonToggle.setAttribute("aria-label", ariaLabel);
    buttonToggle.setAttribute("title", title);
}

export function initButtons() {
    // Botón de copiar enlace con feedback toast
    document.addEventListener("click", (e) => {
        if (e.target.closest("#button-copy-link")) {
            navigator.clipboard.writeText(window.location.href).then(() => {
                const toastCopied = document.getElementById("toast-copied-link");
                if (toastCopied) {
                    toastCopied.classList.add("visible");
                    // Reproducí el sonido del Toast justo al mostrar el cartel
                    playSound("toast.mp3", 0.3);
                    setTimeout(() => toastCopied.classList.remove("visible"), 3500);
                }
            });
        }
    });
    // Control de asides desplegables (independientes)
    const allAsides = document.querySelectorAll(".aside-drawer");
    allAsides.forEach((aside) => {
        // Obtenemos una clave única basada en el ID (o una clase si no tiene ID)
        const asideKey = `asideState_${aside.id || aside.classList[1]}`;
        const savedState = localStorage.getItem(asideKey);
        const isOpen = savedState === "open";
        const buttonToggle = aside.querySelector(".aside-button-toggle");
        // Restauramos estado visual y atributos de accesibilidad iniciales
        aside.classList.toggle("open", isOpen);
        syncAsideToggle(aside, buttonToggle, isOpen);
    });
    document.addEventListener("click", (e) => {
        const buttonToggle = e.target.closest(".aside-button-toggle");
        if (buttonToggle) {
            const currentAside = buttonToggle.closest(".aside-drawer");
            if (currentAside) {
                // Alternamos la clase .open
                const isOpen = currentAside.classList.toggle("open");
                syncAsideToggle(currentAside, buttonToggle, isOpen);
                // Clave única para localStorage
                const asideKey = `asideState_${currentAside.id || currentAside.classList[1]}`;
                localStorage.setItem(asideKey, isOpen ? "open" : "closed");
            }
        }
    });
    // Botón de volver arriba
    const buttonScrollTop = document.getElementById("button-scroll-top");
    if (buttonScrollTop) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 150) {
                buttonScrollTop.classList.add("visible");
            } else {
                buttonScrollTop.classList.remove("visible");
            }
        });
        buttonScrollTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });
        });
    }
    // Control para desplegar/ocultar el panel de personalización
    // En buttons.js
    const CUSTOMIZE_PANEL_STORAGE_KEY = "ipet424_customize_panel_open";

    function syncCustomizePanelUI(button, panel, isOpen, { scroll = false } = {}) {
        panel.style.display = isOpen ? "grid" : "none";
        panel.classList.toggle("open", isOpen);
        button.textContent = isOpen ? "Cerrar opciones" : "Abrir opciones";
        button.setAttribute("aria-expanded", String(isOpen));
        button.setAttribute("aria-controls", "customize-panel");

        if (isOpen && scroll) {
            requestAnimationFrame(() => {
                panel.scrollIntoView({ behavior: "smooth", block: "start" });
            });
        }
    }

    const buttonToggleCustomize = document.getElementById("button-toggle-customize");
    const customizePanel = document.getElementById("customize-panel");

    if (buttonToggleCustomize && customizePanel) {
        const savedState = localStorage.getItem(CUSTOMIZE_PANEL_STORAGE_KEY);
        const initialOpen = savedState !== null ? savedState === "true" : customizePanel.style.display === "grid";

        syncCustomizePanelUI(buttonToggleCustomize, customizePanel, initialOpen);

        buttonToggleCustomize.addEventListener("click", () => {
            const nextState = customizePanel.style.display !== "grid";
            localStorage.setItem(CUSTOMIZE_PANEL_STORAGE_KEY, String(nextState));
            syncCustomizePanelUI(buttonToggleCustomize, customizePanel, nextState, { scroll: nextState });
        });
    }

    // Botón de compartir sitio
    const buttonShare = document.getElementById("button-share");
    if (!buttonShare) return;
    buttonShare.addEventListener("click", async () => {
        const shareData = {
            title: "Centro de Estudiantes IPET N° 424",
            text: "¡Entrá a la web oficial del Centro de Estudiantes del IPET 424 para ver las novedades, proyectos y trámites!",
            url: window.location.href,
        };
        // Si el navegador soporta el menú nativo de compartir
        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch (err) {
                // El usuario simplemente cerró la ventana de compartir
            }
        } else {
            // FALLBACK PARA COMPUS VIEJAS: Copia el enlace y muestra el Toast
            navigator.clipboard.writeText(shareData.url);
            const toast = document.getElementById("toast-copied-link");
            if (toast) {
                toast.classList.add("visible");
                setTimeout(() => toast.classList.remove("visible"), 2500);
            }
        }
    });
}
