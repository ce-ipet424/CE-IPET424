/* ==========================================================================
    INTERACTIVIDAD DE LA PORTADA (js/modules/home.js)
========================================================================== */

const MASCOT_MESSAGES = [
    "¡Hola! Tocame o elegí a dónde ir 👇",
    "¿Querés saber qué hay de nuevo? Pasá por Novedades 📣",
    "Armá tu grilla o calendario en Generadores 🗓️",
    "¿Trámites, turnos o propuestas? Mirá Trámites y Proyectos 🚀",
    "¿Nuevo por acá? Conocé el proyecto y la comisión 💻",
    "Buscá info del IPET 424 o materiales en Colegio y Recursos 🏫",
    "¿Tenés dudas o ideas? Escribinos desde Contacto ✉️",
];

const HERO_TITLES = [
    "Tu sitio y tu voz, en el C.E. IPET 424",
    "Tu lugar, tus ideas y tu voz en el C.E. IPET 424",
    "Lo que necesitás en el IPET 424, en un solo lugar",
    "Hecho por estudiantes, pensado para vos",
    "Tu voz, tu curso, tu centro",
];

function randomizeHeroTitle() {
    const titleEl = document.querySelector("#inicio .home-display-title");
    if (!titleEl || HERO_TITLES.length === 0) return;

    const currentText = titleEl.textContent.trim();
    const candidates = HERO_TITLES.filter((phrase) => phrase !== currentText);
    const pool = candidates.length > 0 ? candidates : HERO_TITLES;
    const nextPhrase = pool[Math.floor(Math.random() * pool.length)];

    titleEl.textContent = nextPhrase;
}

export function initHome() {
    const mascotButton = document.getElementById("home-mascot-button");
    const mascotBubble = document.getElementById("home-mascot-bubble");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    randomizeHeroTitle();

    if (mascotButton && mascotBubble) {
        let messageIndex = 0;

        mascotButton.addEventListener("click", () => {
            messageIndex = (messageIndex + 1) % MASCOT_MESSAGES.length;
            mascotBubble.textContent = MASCOT_MESSAGES[messageIndex];

            if (!prefersReducedMotion) {
                mascotButton.classList.remove("is-popping");
                void mascotButton.offsetWidth;
                mascotButton.classList.add("is-popping");
                setTimeout(() => mascotButton.classList.remove("is-popping"), 260);
            }
        });

        if (!prefersReducedMotion && window.matchMedia("(hover: hover)").matches) {
            mascotButton.addEventListener("mousemove", (e) => {
                const rect = mascotButton.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                mascotButton.style.transform = `perspective(500px) rotateX(${(-y * 14).toFixed(1)}deg) rotateY(${(x * 14).toFixed(1)}deg) scale(1.04)`;
            });

            mascotButton.addEventListener("mouseleave", () => {
                mascotButton.style.transform = "";
            });
        }
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHome);
} else {
    initHome();
}
