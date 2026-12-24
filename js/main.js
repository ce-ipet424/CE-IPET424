/* ==========================================================================
    MAIN.JS - ARCHIVO PRINCIPAL DE JAVASCRIPT
========================================================================== */

// 1. Imports por prioridad / capa
import { initAnimations, initDyslexia } from "/js/general/accessibility.js";
import { initScrollAnimations } from "/js/general/animations.js";
import { initFontSize } from "/js/general/font-size.js";
import { initRandomGradients } from "/js/general/gradients.js";
import { initShortcuts } from "/js/general/shortcuts.js";
import { initSound, playSound } from "/js/general/sound.js";
import { initTheme } from "/js/general/theme.js";
import { initVersion } from "/js/general/version.js";

import { initBanners } from "/js/components/banners.js";
import { initButtons } from "/js/components/buttons.js";
import { initComponents } from "/js/components/components.js";
import { initHeader } from "/js/components/header.js";
import { initModals } from "/js/components/modals.js";
import { initPdfReader } from "/js/components/pdf-reader.js";
import { initMediaViewer } from "/js/components/media-viewer.js";
import { initQuickNav } from "/js/components/quick-nav.js";
import { initUpdateToast } from "/js/components/toasts.js";
import { initWidgets } from "/js/components/widgets.js";

import { initExtras } from "/js/extras/extras.js";

// 2. Funciones internas de layout y navegación móvil
let layoutTicking = false;

function updateLayout() {
    const asides = document.querySelectorAll(".aside-drawer");
    const header = document.querySelector(".header-container") || document.querySelector("header");
    const headerCard = document.querySelector(".header-card");
    const navCard = document.querySelector(".nav-card");
    const footer = document.querySelector("#footer-container") || document.querySelector("footer");
    const windowHeight = window.innerHeight;

    const hayScroll = window.scrollY > 10;
    if (headerCard) headerCard.classList.toggle("scrolled", hayScroll);
    if (navCard) navCard.classList.toggle("scrolled", hayScroll);

    const headerBottom = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
    document.documentElement.style.setProperty("--header-visible-bottom", `${headerBottom}px`);

    let footerOverlap = 0;
    if (footer) {
        const footerTop = footer.getBoundingClientRect().top;
        if (footerTop < windowHeight) {
            footerOverlap = windowHeight - footerTop;
        }
    }

    asides.forEach((aside) => {
        aside.style.height = `calc(100vh - ${headerBottom}px - (var(--space-xs) * 2) - ${footerOverlap}px)`;
        aside.style.transform = "translateY(0)";
    });
}

function scheduleLayoutUpdate() {
    if (layoutTicking) return;
    layoutTicking = true;
    window.requestAnimationFrame(() => {
        updateLayout();
        layoutTicking = false;
    });
}

export function initNavScrollSpy() {
    const navLinks = Array.from(document.querySelectorAll('#nav-menu .nav-menu-link[href^="#"]'));
    if (!navLinks.length) return;
    // Asociamos cada enlace con su sección correspondiente por ID
    const sectionsById = new Map();
    const sections = [];
    navLinks.forEach((link) => {
        const id = link.getAttribute("href").slice(1);
        if (!id) return;
        const targetSection = document.getElementById(id);
        if (targetSection) {
            sectionsById.set(id, link);
            sections.push(targetSection);
        }
    });
    if (!sections.length) return;
    function setActiveLink(activeId) {
        navLinks.forEach((link) => {
            const linkId = link.getAttribute("href").slice(1);
            link.classList.toggle("is-active", Boolean(activeId) && linkId === activeId);
        });
    }
    // Mantiene qué secciones están visibles actualmente
    const visibleSections = new Set();
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    visibleSections.add(entry.target.id);
                } else {
                    visibleSections.delete(entry.target.id);
                }
            });
            if (visibleSections.size > 0) {
                // Elegimos la primera sección visible según el orden del documento
                const currentSection = sections.find((sec) => visibleSections.has(sec.id));
                if (currentSection) {
                    setActiveLink(currentSection.id);
                }
            }
        },
        {
            // Margen superior compensando header + nav sticky, y zona central de lectura
            rootMargin: "-140px 0px -55% 0px",
            threshold: 0,
        },
    );
    sections.forEach((sec) => observer.observe(sec));
    // Si el usuario hace clic directo en un link del nav, marcamos ese al instante
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            const id = link.getAttribute("href").slice(1);
            setActiveLink(id);
        });
    });
    // Si está arriba de todo antes de la primera sección, limpiamos el subrayado activo
    window.addEventListener(
        "scroll",
        () => {
            if (window.scrollY < 80) {
                setActiveLink(null);
            }
        },
        { passive: true },
    );
}

function initNavAside() {
    const navAsideBackdrop = document.getElementById("nav-aside-backdrop");
    const navAsideDrawer = document.getElementById("nav-aside-drawer");
    const navAsideOpenButton = document.getElementById("header-mobile-button-menu");
    const navAsideCloseButton = document.getElementById("nav-aside-close");
    const navAsideSubpageList = document.getElementById("nav-aside-subpage-list");

    if (!navAsideBackdrop || !navAsideDrawer || !navAsideOpenButton) return;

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
        } else if (sourceNavMenu.parentElement !== navAsideSubpageList) {
            navAsideSubpageList.innerHTML = "";
            navAsideSubpageList.appendChild(sourceNavMenu);
            if (sourceNavCard) sourceNavCard.style.display = "none";
        }
    };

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

    syncSubpageNav();
    desktopMedia.addEventListener("change", syncSubpageNav);

    navAsideOpenButton.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = !navAsideDrawer.classList.contains("hidden");
        if (isOpen) closeAside();
        else openAside();
    });

    navAsideCloseButton?.addEventListener("click", closeAside);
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
        if (e.target.closest("a")) closeAside();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !navAsideDrawer.classList.contains("hidden")) {
            closeAside();
        }
    });

    closeAside();
}

// 3. Arranque ordenado por prioridad
document.addEventListener("DOMContentLoaded", async () => {
    // P0: Estructura base y preferencias visuales
    await initComponents();
    initTheme();
    initFontSize();
    initDyslexia();
    initAnimations();
    initRandomGradients();

    // P1: Navegación, controles y feedback global
    initHeader();
    initButtons();
    initBanners();
    initUpdateToast();
    initVersion();
    initQuickNav();
    initNavScrollSpy();
    initSound();
    initShortcuts();
    initNavAside();

    // P2: Widgets, lectores y layout
    initWidgets();
    initModals();
    initPdfReader();
    initMediaViewer();
    initScrollAnimations();
    updateLayout();

    // P3: Complementos
    initExtras();
});

// 4. Eventos de ventana y consola
window.addEventListener("load", () => {
    setTimeout(() => {
        const loader = document.getElementById("loader-screen");
        if (loader) loader.classList.add("fade-out");
    }, 400);
    playSound("toast.mp3", 0.5);
});

window.addEventListener("scroll", scheduleLayoutUpdate);
window.addEventListener("resize", updateLayout);

console.log("C.E. IPET 424 - Sitio inicializado correctamente");
console.log(
    "%c Hola usuario! %c\nTe interesa la programación y querés colaborar en la web del Centro de Estudiantes? Sumate al equipo!",
    "font-size: 1.5rem; font-weight: bold; color: #00C4FF;",
    "font-size: 1rem; color: #ccc;",
);
