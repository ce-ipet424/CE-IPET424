/* ==========================================================================
    MAIN.JS - ARCHIVO PRINCIPAL DE JAVASCRIPT
========================================================================== */
import { initComponents } from "./ui/components.js";
import { initButtons } from "./ui/buttons.js";
import {
    initHolidaysWidget,
    initDaysWidget,
    initDailyQuoteWidget,
    initFactsWidget,
    initWeatherDateTimeWidget,
    initViewsWidget,
} from "./ui/widgets.js";
import { initVersion } from "./ui/version.js";
import { initUpdateToast } from "./ui/toasts.js";
import { initBanners } from "./ui/banners.js";
import { initTheme } from "./ui/theme.js";
import { initModals } from "./ui/modals.js";
import { initHeader } from "./ui/header.js";
import { initPdfReader } from "./ui/pdf-reader.js";
import { initQuickNav } from "./ui/quick-nav.js";
import { initFontSize } from "./utils/font-size.js";
import { initScrollAnimations } from "./utils/animations.js";
import { initRandomGradients } from "./utils/gradients.js";
import { initNavScrollSpy } from "./utils/scrollspy.js";
import { initDyslexia, initAnimations } from "./utils/accessibility.js";
import { initSound, playSound } from "./utils/sound.js";
import { initShortcuts } from "./utils/shortcuts.js";
import { initExtras } from "./extras/extras.js";

document.addEventListener("DOMContentLoaded", async () => {
    await initComponents();
    initButtons();
    initHolidaysWidget();
    initDaysWidget();
    initDailyQuoteWidget();
    initFactsWidget();
    initWeatherDateTimeWidget();
    initViewsWidget();
    initVersion();
    initUpdateToast();
    initBanners();
    initTheme();
    initModals();
    initHeader();
    initFontSize();
    initScrollAnimations();
    initDyslexia();
    initAnimations();
    initRandomGradients();
    initNavScrollSpy();
    initSound();
    initShortcuts();
    initPdfReader();
    initQuickNav();
    initExtras();
});

// Ocultar pantalla de bienvenida 0.4 segundos después de que todo cargue
window.addEventListener("load", () => {
    setTimeout(() => {
        const loader = document.getElementById("loader-screen");
        if (loader) {
            loader.classList.add("fade-out");
        }
    }, 400); // 400 ms de espera
    playSound("toast.mp3", 0.5);
});

/// Ajustar posición del aside para no solapar el footer al hacer scroll (Optimizado con rAF)
let ticking = false;
window.addEventListener("scroll", () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const asides = document.querySelectorAll(".aside-drawer");
            const footer = document.querySelector("#footer-container") || document.querySelector("footer");
            if (asides.length && footer) {
                const footerRect = footer.getBoundingClientRect();
                const windowHeight = window.innerHeight;
                const footerTop = footerRect.top;
                asides.forEach((aside) => {
                    if (footerTop < windowHeight) {
                        const overlap = windowHeight - footerTop;
                        aside.style.transform = `translateY(calc(-50% - ${overlap}px))`;
                    } else {
                        aside.style.transform = "translateY(-50%)";
                    }
                });
            }
            ticking = false;
        });
        ticking = true;
    }
});

console.log("C.E. IPET 424 - Sitio inicializado correctamente");
