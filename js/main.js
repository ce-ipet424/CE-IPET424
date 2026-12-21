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
    updateLayout();

    const navAsideBackdrop = document.getElementById("nav-aside-backdrop");
    const navAsideDrawer = document.getElementById("nav-aside-drawer");
    const navAsideOpenButton = document.getElementById("header-mobile-button-menu");
    const navAsideCloseButton = document.getElementById("nav-aside-close");
    const navAsideSubpageList = document.getElementById("nav-aside-subpage-list");
    if (navAsideBackdrop && navAsideDrawer && navAsideOpenButton) {
        const sourceNavCard = document.getElementById("nav-card");
        const sourceNavMenu = sourceNavCard ? sourceNavCard.querySelector("#nav-menu, ul") : null;
        const originalParent = sourceNavMenu ? sourceNavMenu.parentElement : null;
        const originalNextSibling = sourceNavMenu ? sourceNavMenu.nextElementSibling : null;
        const desktopMedia = window.matchMedia("(min-width: 1024px)");
        const syncSubpageNav = () => {
            if (!sourceNavMenu || !navAsideSubpageList || !originalParent) return;
            if (desktopMedia.matches) {
                if (sourceNavMenu.parentElement !== originalParent) {
                    originalParent.insertBefore(sourceNavMenu, originalNextSibling);
                }
                if (sourceNavCard) sourceNavCard.style.display = "";
            } else {
                if (sourceNavMenu.parentElement !== navAsideSubpageList) {
                    navAsideSubpageList.innerHTML = "";
                    navAsideSubpageList.appendChild(sourceNavMenu);
                }
                if (sourceNavCard) sourceNavCard.style.display = "none";
            }
        };
        syncSubpageNav();
        desktopMedia.addEventListener("change", syncSubpageNav);
        const closeAllGroups = (exceptGroup = null) => {
            navAsideDrawer.querySelectorAll(".nav-aside-group").forEach((group) => {
                if (group === exceptGroup) return;
                group.classList.remove("open");
                const button = group.querySelector(".nav-aside-trigger");
                if (button) button.setAttribute("aria-expanded", "false");
            });
        };
        const closeAside = () => {
            navAsideDrawer.classList.add("hidden");
            navAsideBackdrop.classList.add("hidden");
            navAsideOpenButton.setAttribute("aria-expanded", "false");
            document.body.classList.remove("nav-aside-open");
            closeAllGroups();
        };
        const openAside = () => {
            syncSubpageNav();
            navAsideDrawer.classList.remove("hidden");
            navAsideBackdrop.classList.remove("hidden");
            navAsideOpenButton.setAttribute("aria-expanded", "true");
            document.body.classList.add("nav-aside-open");
        };
        navAsideOpenButton.addEventListener("click", (e) => {
            e.stopPropagation();
            const isOpen = !navAsideDrawer.classList.contains("hidden");
            if (isOpen) {
                closeAside();
            } else {
                openAside();
            }
        });
        if (navAsideCloseButton) {
            navAsideCloseButton.addEventListener("click", closeAside);
        }
        navAsideBackdrop.addEventListener("click", closeAside);
        navAsideDrawer.querySelectorAll(".nav-aside-trigger").forEach((trigger) => {
            trigger.addEventListener("click", () => {
                const group = trigger.closest(".nav-aside-group");
                if (!group) return;
                const willOpen = !group.classList.contains("open");
                closeAllGroups(group);
                group.classList.toggle("open", willOpen);
                trigger.setAttribute("aria-expanded", String(willOpen));
            });
        });
        navAsideDrawer.addEventListener("click", (e) => {
            const clickedLink = e.target.closest("a");
            if (clickedLink) {
                closeAside();
            }
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && !navAsideDrawer.classList.contains("hidden")) {
                closeAside();
            }
        });
        closeAside();
    }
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
let ticking = false;

function updateLayout() {
    const asides = document.querySelectorAll(".aside-drawer");
    const header = document.querySelector(".header-container") || document.querySelector("header");
    const headerCard = document.querySelector(".header-card");
    const navCard = document.querySelector(".nav-card");
    const footer = document.querySelector("#footer-container") || document.querySelector("footer");
    const windowHeight = window.innerHeight;
    // 1. Activar sombra grande en header y nav al hacer scroll
    const hayScroll = window.scrollY > 10;
    if (headerCard) headerCard.classList.toggle("scrolled", hayScroll);
    if (navCard) navCard.classList.toggle("scrolled", hayScroll);
    // 2. Medir cuánto del header sigue visible arriba (mínimo 0px)
    const headerBottom = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
    document.documentElement.style.setProperty("--header-visible-bottom", `${headerBottom}px`);
    // 3. Medir si el footer aparece por abajo
    let footerOverlap = 0;
    if (footer) {
        const footerTop = footer.getBoundingClientRect().top;
        if (footerTop < windowHeight) {
            footerOverlap = windowHeight - footerTop;
        }
    }
    // 4. Actualizar altura y posición de los asides
    asides.forEach((aside) => {
        aside.style.height = `calc(100vh - ${headerBottom}px - (var(--space-xs) * 2) - ${footerOverlap}px)`;
        aside.style.transform = "translateY(0)";
    });
}

window.addEventListener("scroll", () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            updateLayout();
            ticking = false;
        });
        ticking = true;
    }
});
window.addEventListener("resize", updateLayout);

console.log("C.E. IPET 424 - Sitio inicializado correctamente");
console.log(
    "%c Hola usuario! %c\nTe interesa la programación y querés colaborar en la web del Centro de Estudiantes? Sumate al equipo!",
    "font-size: 1.5rem; font-weight: bold; color: #00C4FF;",
    "font-size: 1rem; color: #ccc;",
);
