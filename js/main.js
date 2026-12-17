/* ==========================================================================
    MAIN.JS - ARCHIVO PRINCIPAL DE JAVASCRIPT
========================================================================== */
import { initComponents } from "/js/ui/components.js";
import { initButtons } from "/js/ui/buttons.js";
import {
    initHolidaysWidget,
    initDaysWidget,
    initDailyQuoteWidget,
    initFactsWidget,
    initWeatherDateTimeWidget,
    initViewsWidget,
} from "/js/ui/widgets.js";
import { initVersion } from "/js/ui/version.js";
import { initUpdateToast } from "/js/ui/toasts.js";
import { initBanners } from "/js/ui/banners.js";
import { initTheme } from "/js/ui/theme.js";
import { initModals } from "/js/ui/modals.js";
import { initHeader } from "/js/ui/header.js";
import { initPdfReader } from "/js/ui/pdf-reader.js";
import { initQuickNav } from "/js/ui/quick-nav.js";
import { initFontSize } from "/js/utils/font-size.js";
import { initScrollAnimations } from "/js/utils/animations.js";
import { initRandomGradients } from "/js/utils/gradients.js";
import { initNavScrollSpy } from "/js/utils/scrollspy.js";
import { initDyslexia, initAnimations } from "/js/utils/accessibility.js";
import { initSound, playSound } from "/js/utils/sound.js";
import { initShortcuts } from "/js/utils/shortcuts.js";
import { initExtras } from "/js/extras/extras.js";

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
console.log(
    "%c Hola usuario! %c\nTe interesa la programación y querés colaborar en la web del Centro de Estudiantes? Sumate al equipo!",
    "font-size: 1.5rem; font-weight: bold; color: #00C4FF;",
    "font-size: 1rem; color: #ccc;",
);
