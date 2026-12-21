/* ==========================================
    BANNERS
========================================== */
import { playSound } from "/js/general/sound.js";

export function initBanners() {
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
    function offlineBanner() {
        let banner = document.getElementById("offline-banner");
        if (!banner) {
            banner = document.createElement("div");
            banner.id = "offline-banner";
            banner.className = "offline-banner";
            const text = document.createElement("span");
            text.textContent = "Sin conexión a internet. Mostrando versión guardada.";
            banner.append(text);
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
