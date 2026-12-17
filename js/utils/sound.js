/* ==========================================
    MÓDULO DE EFECTOS DE SONIDO (UI SOUNDS)
========================================== */
const VOLUME_STORAGE_KEY = "soundVolume";
const savedVolume = parseFloat(localStorage.getItem(VOLUME_STORAGE_KEY));

let soundEnabled = localStorage.getItem("soundEffects") !== "false";
let soundVolume = Number.isFinite(savedVolume) ? Math.min(1, Math.max(0, savedVolume)) : 0.5;

export function getSoundVolume() {
    return soundVolume;
}

export function setSoundVolume(value) {
    soundVolume = Math.min(1, Math.max(0, Number(value)));
    localStorage.setItem(VOLUME_STORAGE_KEY, String(soundVolume));
    updateVolumeUI();
}

export function updateVolumeUI() {
    const percent = Math.round(soundVolume * 100);
    const controls = document.querySelectorAll("#sound-volume-control");

    controls.forEach((control) => {
        const slider = control.querySelector("#input-sound-volume");
        const labelValue = control.querySelector("#sound-volume-value");

        if (slider && document.activeElement !== slider) {
            slider.value = String(percent);
        }
        if (labelValue) {
            labelValue.textContent = `${percent}%`;
        }
    });
}

/**
 * Función principal para reproducir sonidos de la carpeta assets/audio
 * @param {string} fileName - Nombre del archivo de audio (ej: 'pop.mp3')
 * @param {number} volume - Volumen de 0.0 a 1.0 (sugerido: 0.2 o 0.3)
 */
export function playSound(fileName, volume = 0.25) {
    if (!fileName) {
        console.trace("⚠️ Se intentó reproducir un sonido sin especificar el nombre desde:");
        return;
    }
    if (!soundEnabled) return;

    const audio = new Audio(`/assets/audio/effects/${fileName}`);
    audio.volume = Math.min(1, Math.max(0, volume * soundVolume));
    audio.currentTime = 0;
    audio.play().catch(() => {
        // Ignora bloqueos automáticos de autoplay del navegador
    });
}

/**
 * Activa o desactiva los efectos de sonido y guarda en localStorage
 * @param {boolean} state - true para activar, false para desactivar
 */
export function setSoundState(state) {
    soundEnabled = state;
    localStorage.setItem("soundEffects", String(state));
    updateSoundButton();
}

// Sincroniza la preferencia almacenada con el botón de la interfaz y el slider
export function initSound() {
    updateSoundButton();
    updateVolumeUI();
}

function updateSoundButton() {
    const buttons = document.querySelectorAll("#button-sound");
    buttons.forEach((buttonSound) => {
        buttonSound.textContent = soundEnabled ? "Sonido: sí" : "Sonido: no";
        buttonSound.setAttribute("aria-pressed", String(soundEnabled));
    });
}

document.addEventListener("click", (e) => {
    const buttonSound = e.target.closest("#button-sound");
    if (buttonSound) {
        setSoundState(!soundEnabled);
    }

    // Refresca el slider al abrir el modal de opciones
    if (e.target.closest("#header-button-settings")) {
        requestAnimationFrame(updateVolumeUI);
    }
});

document.addEventListener("input", (e) => {
    const slider = e.target.closest("#input-sound-volume");
    if (slider) {
        setSoundVolume(Number(slider.value) / 100);
    }
});

document.addEventListener("change", (e) => {
    const slider = e.target.closest("#input-sound-volume");
    if (slider && soundEnabled && soundVolume > 0) {
        playSound("pop-medium.mp3", 0.5);
    }
});

/* ==========================================
    LISTENERS GLOBALES PARA EFECTOS DE SONIDO
========================================== */
document.addEventListener("click", (e) => {
    const isButton = e.target.closest(
        ".button, .aside-button-toggle, .button-scroll-top, .home-mascot-button, .button-close-modal",
    );
    const isLink = e.target.closest("summary, .nav-menu-link, .header-icon-button, .footer-link, .header-nav-link");
    if (isButton) {
        playSound("pop-medium.mp3", 0.5);
    }
    if (isLink) {
        playSound("pop-high.mp3", 0.5);
    }
});
