/* ==========================================
    GENERADOR DE DEGRADÉ ALEATORIO POR MODO
========================================== */

const RANDOM_GRADIENTS_STORAGE_KEY = "randomGradientsEnabled";
let randomGradientsEnabled = localStorage.getItem(RANDOM_GRADIENTS_STORAGE_KEY) !== "false";

// Modos que NO deben recibir gradiente aleatorio (colores fijos)
const DISABLED_CLASSES = ["high-contrast-mode", "code-mode"];

// Dos paletas por modo: palette1 (más suave/base) y palette2 (más intensa/acento)
const MODE_PALETTES = {
    light: {
        palette1: ["#a8e4fa", "#fff", "#7cd7f8"],
        palette2: ["#50c9f5", "#7cd7f8", "#ab89fc", "#00c4ff", "#0088ff"],
    },
    dark: {
        palette1: ["#000745", "#010f8f", "#012eab", "#014cc7"],
        palette2: ["#000745", "#010f8f", "#012eab", "#014cc7"],
    },
    colorblind: {
        palette1: ["#0b131e", "#121d2d", "#080d14", "#1a293d", "#22344d"],
        palette2: ["#0b131e", "#121d2d", "#080d14", "#1a293d", "#22344d"],
    },
    mistery: {
        palette1: ["#1c1427", "#120d1a"],
        palette2: ["#ff6600", "#9933ff", "#ffcc00", "#7e22ce"],
    },
    holidays: {
        palette1: ["#5E0001", "#1D2E19"],
        palette2: ["#A60B08", "#3B6632", "#76584C"],
    },
    summer: {
        palette1: ["#0077b6", "#8ecae6"],
        palette2: ["#ffb703", "#fb8500", "#004e7c", "#38bdf8"],
    },
    pink: {
        palette1: ["#a8e4fa", "#fff", "#7cd7f8"],
        palette2: ["#50c9f5", "#7cd7f8", "#00c4ff", "#ffdaf1", "#ffb4e2", "#0088ff"],
    },
    arg: {
        palette1: ["#74acdf", "#a8cef0", "#3b7db8"],
        palette2: ["#ffffff"],
    },
};

function getActiveModeKey() {
    const body = document.body;
    if (!body) return "light";
    if (DISABLED_CLASSES.some((cls) => body.classList.contains(cls))) {
        return null;
    }
    if (body.classList.contains("colorblind-mode")) return "colorblind";
    if (body.classList.contains("mistery-mode")) return "mistery";
    if (body.classList.contains("holidays-mode")) return "holidays";
    if (body.classList.contains("summer-mode")) return "summer";
    if (body.classList.contains("pink-mode")) return "pink";
    if (body.classList.contains("dark-mode")) return "dark";
    if (body.classList.contains("arg-mode")) return "arg";
    return "light";
}

function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function clearCardGradients(cards) {
    cards.forEach((card) => {
        card.style.removeProperty("background");
    });
}

function updateRandomGradientsButton() {
    const button = document.getElementById("button-random-gradients");
    if (button) {
        const label = randomGradientsEnabled ? "Gradientes dinámicos: sí" : "Gradientes dinámicos: no";
        if (button.textContent !== label) {
            button.textContent = label;
        }
        button.setAttribute("aria-pressed", String(randomGradientsEnabled));
    }
}

export function setRandomGradientsState(enabled) {
    randomGradientsEnabled = Boolean(enabled);
    localStorage.setItem(RANDOM_GRADIENTS_STORAGE_KEY, String(randomGradientsEnabled));
    updateRandomGradientsButton();
    applyRandomGradients();
}

export function applyRandomGradients() {
    const cards = document.querySelectorAll("[data-random-gradient]");
    if (cards.length === 0) return;

    if (!randomGradientsEnabled) {
        clearCardGradients(cards);
        return;
    }

    const modeKey = getActiveModeKey();
    if (!modeKey) {
        clearCardGradients(cards);
        return;
    }

    const { palette1, palette2 } = MODE_PALETTES[modeKey] || MODE_PALETTES.light;

    cards.forEach((card) => {
        const color1 = pickRandom(palette1);
        let color2 = pickRandom(palette2);

        if (palette2.length > 1) {
            while (color1 === color2) {
                color2 = pickRandom(palette2);
            }
        }

        const angle = Math.floor(Math.random() * 360);
        card.style.background = `linear-gradient(${angle}deg, ${color1}, ${color2})`;
    });
}

export function initRandomGradients() {
    if (!document.body) return;

    applyRandomGradients();
    updateRandomGradientsButton();

    // Reaplica o limpia cuando cambia la clase del <body> al cambiar de tema
    const observer = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
            if (mutation.type === "attributes" && mutation.attributeName === "class") {
                applyRandomGradients();
                break;
            }
        }
    });

    observer.observe(document.body, {
        attributes: true,
        attributeFilter: ["class"],
    });

    // Delegación de clic para el botón en Opciones
    document.addEventListener("click", (e) => {
        const toggleButton = e.target.closest("#button-random-gradients");
        if (toggleButton) {
            setRandomGradientsState(!randomGradientsEnabled);
        }
    });

    // Sincroniza el texto del botón cuando se abre el modal de opciones
    document.addEventListener("click", (e) => {
        if (e.target.closest("#header-button-settings")) {
            requestAnimationFrame(updateRandomGradientsButton);
        }
    });
}
