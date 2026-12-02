/* ==========================================
    BANNERS / READING-PROGRESS-BAR
========================================== */
import { playSound } from "../utils/sound.js";

export function initBanners() {
    // Header Fijo e Indicador de Progreso de Lectura - Mide la altura del scroll y calcula el porcentaje
    window.addEventListener("scroll", () => {
        const bar = document.getElementById("header-progress-bar");
        if (!bar) return;
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        bar.style.width = scrolled + "%";
    });
    // JS: Añade la clase .scrolled al pasar los 20px de scroll
    window.addEventListener("scroll", () => {
        const header = document.querySelector(".header-card");
        if (header) {
            if (window.scrollY > 20) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        }
    });
    // Banner de sin conexión a internet (offline toast)
    // Banner de sin conexión a internet (offline toast)
    function offlineBanner() {
        let banner = document.getElementById("offline-banner");
        if (!banner) {
            banner = document.createElement("div");
            banner.id = "offline-banner";
            banner.className = "offline-banner";

            const icon = document.createElement("img");
            icon.src = "../../assets/img/icons/no-wifii.svg"; // ajustá la ruta a tu archivo
            icon.alt = "";
            icon.setAttribute("aria-hidden", "true");
            icon.className = "offline-banner-icon";

            const text = document.createElement("span");
            text.textContent = "Sin conexión a internet. Mostrando versión guardada.";

            banner.append(icon, text);
            document.body.prepend(banner);
        }
        return banner;
    }
    window.addEventListener("offline", () => {
        const banner = offlineBanner();
        banner.classList.add("visible");
        playSound("offline.mp3", 0.3);
    });
    window.addEventListener("online", () => {
        const banner = document.getElementById("offline-banner");
        if (banner) banner.classList.remove("visible");
    });
}
