/* ==========================================
    MÓDULO TRANSCRIPTORES (MORSE + BRAILLE)
========================================== */

const TEXT_TO_MORSE = {
    a: ".-",
    b: "-...",
    c: "-.-.",
    d: "-..",
    e: ".",
    f: "..-.",
    g: "--.",
    h: "....",
    i: "..",
    j: ".---",
    k: "-.-",
    l: ".-..",
    m: "--",
    n: "-.",
    ñ: "--.--",
    o: "---",
    p: ".--.",
    q: "--.-",
    r: ".-.",
    s: "...",
    t: "-",
    u: "..-",
    v: "...-",
    w: ".--",
    x: "-..-",
    y: "-.--",
    z: "--..",
    0: "-----",
    1: ".----",
    2: "..---",
    3: "...--",
    4: "....-",
    5: ".....",
    6: "-....",
    7: "--...",
    8: "---..",
    9: "----.",
    ".": ".-.-.-",
    ",": "--..--",
    "?": "..--..",
    "!": "-.-.--",
    "/": "-..-.",
    "-": "-....-",
    "(": "-.--.",
    ")": "-.--.-",
    ":": "---...",
    ";": "-.-.-.",
    "=": "-...-",
    "+": ".-.-.",
    "@": ".--.-.",
};

const MORSE_TO_TEXT = Object.fromEntries(Object.entries(TEXT_TO_MORSE).map(([char, code]) => [code, char]));

// Puntos activos (1..6) según estándar Braille español
const BRAILLE_DOTS_MAP = {
    a: [1],
    b: [1, 2],
    c: [1, 4],
    d: [1, 4, 5],
    e: [1, 5],
    f: [1, 2, 4],
    g: [1, 2, 4, 5],
    h: [1, 2, 5],
    i: [2, 4],
    j: [2, 4, 5],
    k: [1, 3],
    l: [1, 2, 3],
    m: [1, 3, 4],
    n: [1, 3, 4, 5],
    ñ: [1, 2, 4, 5, 6],
    o: [1, 3, 5],
    p: [1, 2, 3, 4],
    q: [1, 2, 3, 4, 5],
    r: [1, 2, 3, 5],
    s: [2, 3, 4],
    t: [2, 3, 4, 5],
    u: [1, 3, 6],
    v: [1, 2, 3, 6],
    w: [2, 4, 5, 6],
    x: [1, 3, 4, 6],
    y: [1, 3, 4, 5, 6],
    z: [1, 3, 5, 6],
    á: [1, 2, 3, 5, 6],
    é: [2, 3, 4, 6],
    í: [3, 4],
    ó: [3, 4, 6],
    ú: [2, 3, 4, 5, 6],
    ü: [1, 2, 5, 6],
    ".": [2, 5, 6],
    ",": [2],
    ";": [2, 3],
    ":": [2, 5],
    "?": [2, 6],
    "!": [2, 3, 5],
    "-": [3, 6],
    "(": [1, 2, 6],
    ")": [3, 4, 5],
};

const DIGIT_TO_BRAILLE_LETTER = {
    1: "a",
    2: "b",
    3: "c",
    4: "d",
    5: "e",
    6: "f",
    7: "g",
    8: "h",
    9: "i",
    0: "j",
};

const NUMBER_SIGN_DOTS = [3, 4, 5, 6]; // ⠼

function dotsToMask(dots) {
    let mask = 0;
    for (const d of dots) {
        if (d >= 1 && d <= 6) {
            mask |= 1 << (d - 1);
        }
    }
    return mask;
}

const NUMBER_SIGN_MASK = dotsToMask(NUMBER_SIGN_DOTS);

const BRAILLE_LETTER_TO_DIGIT = Object.fromEntries(
    Object.entries(DIGIT_TO_BRAILLE_LETTER).map(([digit, letter]) => {
        const mask = dotsToMask(BRAILLE_DOTS_MAP[letter] || []);
        return [mask, digit];
    }),
);

const MASK_TO_CHAR = (() => {
    const map = new Map();
    for (const [char, dots] of Object.entries(BRAILLE_DOTS_MAP)) {
        const mask = dotsToMask(dots);
        if (!map.has(mask)) {
            map.set(mask, char);
        }
    }
    return map;
})();

function normalizeForMorse(char) {
    const lower = char.toLowerCase();
    if (TEXT_TO_MORSE[lower]) return lower;
    if (lower === "ü") return "u";
    const stripped = lower.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return TEXT_TO_MORSE[stripped] ? stripped : lower;
}

function encodeToMorse(text) {
    if (!text.trim()) return "";
    return text
        .trim()
        .split(/\s+/)
        .map((word) =>
            Array.from(word)
                .map((ch) => {
                    const normalized = normalizeForMorse(ch);
                    return TEXT_TO_MORSE[normalized] || "?";
                })
                .join(" "),
        )
        .join(" / ");
}

function decodeFromMorse(morseInput) {
    const cleaned = morseInput.trim();
    if (!cleaned) return "";
    return cleaned
        .split(/\s*\/\s*|\s{3,}/)
        .map((wordChunk) =>
            wordChunk
                .trim()
                .split(/\s+/)
                .filter(Boolean)
                .map((symbol) => MORSE_TO_TEXT[symbol] || "?")
                .join(""),
        )
        .join(" ");
}

function dotsToUnicode(dots) {
    return String.fromCharCode(0x2800 + dotsToMask(dots));
}

function textToBrailleCells(text) {
    const cells = [];
    let inNumberMode = false;
    for (const ch of text) {
        if (/\s/.test(ch)) {
            inNumberMode = false;
            cells.push({
                dots: [],
                unicode: "⠀",
                label: ch === "\n" ? "↵" : "␣",
            });
            continue;
        }
        if (/[0-9]/.test(ch)) {
            if (!inNumberMode) {
                cells.push({
                    dots: NUMBER_SIGN_DOTS,
                    unicode: dotsToUnicode(NUMBER_SIGN_DOTS),
                    label: "#",
                });
                inNumberMode = true;
            }
            const mappedLetter = DIGIT_TO_BRAILLE_LETTER[ch];
            const dots = BRAILLE_DOTS_MAP[mappedLetter] || [];
            cells.push({
                dots,
                unicode: dotsToUnicode(dots),
                label: ch,
            });
            continue;
        }
        inNumberMode = false;
        const lower = ch.toLowerCase();
        const dots = BRAILLE_DOTS_MAP[lower];
        if (dots) {
            cells.push({
                dots,
                unicode: dotsToUnicode(dots),
                label: ch,
            });
        } else {
            cells.push({
                dots: [1, 2, 3, 4, 5, 6],
                unicode: dotsToUnicode([1, 2, 3, 4, 5, 6]),
                label: ch,
            });
        }
    }
    return cells;
}

function parseBrailleInputToMasks(input) {
    const items = [];
    if (/[\u2800-\u28FF]/.test(input)) {
        for (const ch of input) {
            const code = ch.charCodeAt(0);
            if (code >= 0x2800 && code <= 0x28ff) {
                items.push({ type: "cell", mask: code - 0x2800 });
            } else if (ch === "\n") {
                items.push({ type: "newline" });
            } else if (/\s/.test(ch)) {
                items.push({ type: "space" });
            }
        }
        return items;
    }
    const lines = input.split(/\r\n|\r|\n/);
    lines.forEach((line, lineIdx) => {
        const tokens = line.trim().split(/\s+/).filter(Boolean);
        for (const token of tokens) {
            if (token === "/" || token === "|") {
                items.push({ type: "space" });
                continue;
            }
            const dots = token
                .split(/[,.-]/)
                .map((n) => Number(n.trim()))
                .filter((n) => Number.isInteger(n) && n >= 1 && n <= 6);
            if (dots.length > 0) {
                items.push({ type: "cell", mask: dotsToMask(dots) });
            }
        }
        if (lineIdx < lines.length - 1) {
            items.push({ type: "newline" });
        }
    });
    return items;
}

function brailleToText(input) {
    if (!input.trim()) return "";
    const items = parseBrailleInputToMasks(input);
    let result = "";
    let inNumberMode = false;
    for (const item of items) {
        if (item.type === "newline") {
            inNumberMode = false;
            result += "\n";
            continue;
        }
        if (item.type === "space") {
            inNumberMode = false;
            result += " ";
            continue;
        }
        const mask = item.mask;
        if (mask === 0) {
            inNumberMode = false;
            result += " ";
            continue;
        }
        if (mask === NUMBER_SIGN_MASK) {
            inNumberMode = true;
            continue;
        }
        if (inNumberMode) {
            if (BRAILLE_LETTER_TO_DIGIT[mask]) {
                result += BRAILLE_LETTER_TO_DIGIT[mask];
                continue;
            }
            inNumberMode = false;
        }
        result += MASK_TO_CHAR.get(mask) || "?";
    }
    return result;
}

export function initTranscribers() {
    const modeSelect = document.getElementById("select-transcriber-mode");
    const directionSelect = document.getElementById("select-transcriber-direction");
    const panelMorse = document.getElementById("panel-morse");
    const panelBraille = document.getElementById("panel-braille");
    const morseInput = document.getElementById("input-morse-source");
    const morseOutput = document.getElementById("output-morse-result");
    const buttonPlay = document.getElementById("button-morse-play");
    const buttonStop = document.getElementById("button-morse-stop");
    const buttonCopy = document.getElementById("button-morse-copy");
    const buttonClear = document.getElementById("button-morse-clear");
    const brailleInput = document.getElementById("input-braille-source");
    const brailleOutput = document.getElementById("braille-output-container");

    if (!modeSelect || !panelMorse || !panelBraille) return;

    const MODE_STORAGE_KEY = "ce_transcriber_mode";
    const VALID_MODES = new Set(["morse", "braille"]);

    let audioCtx = null;
    let playbackTimers = [];
    let isPlaying = false;

    function getInitialMode() {
        const params = new URLSearchParams(window.location.search);
        const urlMode = params.get("modo");
        if (urlMode && VALID_MODES.has(urlMode)) {
            return urlMode;
        }
        try {
            const savedMode = localStorage.getItem(MODE_STORAGE_KEY);
            if (savedMode && VALID_MODES.has(savedMode)) {
                return savedMode;
            }
        } catch {
            // Ignorar si localStorage no está disponible
        }
        return "morse";
    }

    function persistMode(mode) {
        if (!VALID_MODES.has(mode)) return;
        try {
            localStorage.setItem(MODE_STORAGE_KEY, mode);
        } catch {
            // Ignorar si localStorage no está disponible
        }
        const url = new URL(window.location.href);
        if (url.searchParams.get("modo") !== mode) {
            url.searchParams.set("modo", mode);
            window.history.replaceState({}, "", url);
        }
    }

    function stopMorseAudio() {
        playbackTimers.forEach((id) => clearTimeout(id));
        playbackTimers = [];
        isPlaying = false;
        if (audioCtx && audioCtx.state === "running") {
            audioCtx.suspend().catch(() => {});
        }
    }

    function playMorseSequence(morseString) {
        stopMorseAudio();
        const validSymbols = morseString.replace(/[^.\-\s/]/g, "").trim();
        if (!validSymbols) return;
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        if (!audioCtx) {
            audioCtx = new AudioContextClass();
        }
        if (audioCtx.state === "suspended") {
            audioCtx.resume().catch(() => {});
        }
        const unitMs = 90;
        const frequency = 680;
        let elapsedMs = 0;
        isPlaying = true;
        for (const ch of validSymbols) {
            if (ch === "." || ch === "-") {
                const durationUnits = ch === "." ? 1 : 3;
                const durationSec = (durationUnits * unitMs) / 1000;
                const startTime = audioCtx.currentTime + elapsedMs / 1000;
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = "sine";
                osc.frequency.setValueAtTime(frequency, startTime);
                gain.gain.setValueAtTime(0.0001, startTime);
                gain.gain.exponentialRampToValueAtTime(0.18, startTime + 0.01);
                gain.gain.setValueAtTime(0.18, startTime + Math.max(0.015, durationSec - 0.01));
                gain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.start(startTime);
                osc.stop(startTime + durationSec + 0.01);
                elapsedMs += (durationUnits + 1) * unitMs;
            } else if (ch === " ") {
                elapsedMs += 2 * unitMs;
            } else if (ch === "/") {
                elapsedMs += 4 * unitMs;
            }
        }
        const endTimer = setTimeout(() => {
            isPlaying = false;
        }, elapsedMs + 80);
        playbackTimers.push(endTimer);
    }

    function updateMorseTranslation() {
        if (!morseInput || !morseOutput) return;
        const raw = morseInput.value;
        const dir = directionSelect?.value || "to-code";
        morseOutput.value = dir === "to-code" ? encodeToMorse(raw) : decodeFromMorse(raw);
    }

    function renderBrailleOutput() {
        if (!brailleInput || !brailleOutput) return;
        const raw = brailleInput.value;
        const dir = directionSelect?.value || "to-code";
        if (!raw.trim()) {
            brailleOutput.innerHTML =
                dir === "to-code"
                    ? `<p class="placeholder-text">Escribí un texto arriba para ver su transcripción en Braille.</p>`
                    : `<p class="placeholder-text">Pegá caracteres Braille (⠓⠕⠇⠁) o puntos (1,2,5 1,3,5...) para traducir a texto.</p>`;
            return;
        }
        const visualOrder = [1, 4, 2, 5, 3, 6];
        if (dir === "to-code") {
            const cells = textToBrailleCells(raw);
            const unicodeText = cells.map((c) => c.unicode).join("");
            const cellsHtml = cells
                .map((cell) => {
                    const dotsHtml = visualOrder
                        .map((dotNum) => {
                            const active = cell.dots.includes(dotNum) ? " is-active" : "";
                            return `<span class="braille-dot${active}" title="Punto ${dotNum}"></span>`;
                        })
                        .join("");
                    return `
                        <div class="braille-cell-card" title="${cell.label} → ${cell.unicode}">
                            <div class="braille-dots-matrix">${dotsHtml}</div>
                            <span class="braille-cell-char">${cell.label}</span>
                        </div>
                    `;
                })
                .join("");
            brailleOutput.innerHTML = `
                <div class="braille-toolbar">
                    <button type="button" id="button-braille-copy" class="button button-small">Copiar Braille</button>
                    <button type="button" id="button-braille-clear" class="button button-small">Limpiar</button>
                </div>
                <div id="braille-unicode-text" class="braille-unicode-box" aria-label="Texto en Braille">${unicodeText}</div>
                <div class="braille-cells-grid">${cellsHtml}</div>
            `;
            document.getElementById("button-braille-copy")?.addEventListener("click", async (e) => {
                const button = e.currentTarget;
                const original = button.textContent;
                try {
                    await navigator.clipboard.writeText(unicodeText);
                    button.textContent = "¡Copiado!";
                } catch {
                    button.textContent = "No se pudo copiar";
                }
                setTimeout(() => {
                    button.textContent = original;
                }, 1500);
            });
        } else {
            const decodedText = brailleToText(raw);
            const parsedItems = parseBrailleInputToMasks(raw);
            const cellsHtml = parsedItems
                .filter((item) => item.type === "cell")
                .map((item) => {
                    const activeDots = [];
                    for (let d = 1; d <= 6; d++) {
                        if (item.mask & (1 << (d - 1))) activeDots.push(d);
                    }
                    const dotsHtml = visualOrder
                        .map((dotNum) => {
                            const active = activeDots.includes(dotNum) ? " is-active" : "";
                            return `<span class="braille-dot${active}" title="Punto ${dotNum}"></span>`;
                        })
                        .join("");
                    const unicodeChar = String.fromCharCode(0x2800 + item.mask);
                    const label =
                        item.mask === 0
                            ? "␣"
                            : item.mask === NUMBER_SIGN_MASK
                              ? "#"
                              : MASK_TO_CHAR.get(item.mask) || "?";
                    return `
                        <div class="braille-cell-card" title="${unicodeChar} → ${label}">
                            <div class="braille-dots-matrix">${dotsHtml}</div>
                            <span class="braille-cell-char">${label}</span>
                        </div>
                    `;
                })
                .join("");
            brailleOutput.innerHTML = `
                <div class="braille-toolbar">
                    <button type="button" id="button-braille-copy" class="button button-small">Copiar texto</button>
                    <button type="button" id="button-braille-clear" class="button button-small">Limpiar</button>
                </div>
                <div id="braille-decoded-text" class="braille-unicode-box" aria-label="Texto traducido">${decodedText}</div>
                <div class="braille-cells-grid">${cellsHtml}</div>
            `;
            document.getElementById("button-braille-copy")?.addEventListener("click", async (e) => {
                const button = e.currentTarget;
                const original = button.textContent;
                try {
                    await navigator.clipboard.writeText(decodedText);
                    button.textContent = "¡Copiado!";
                } catch {
                    button.textContent = "No se pudo copiar";
                }
                setTimeout(() => {
                    button.textContent = original;
                }, 1500);
            });
        }
        document.getElementById("button-braille-clear")?.addEventListener("click", () => {
            brailleInput.value = "";
            renderBrailleOutput();
            brailleInput.focus();
        });
    }

    function updateModeView() {
        stopMorseAudio();
        const mode = VALID_MODES.has(modeSelect.value) ? modeSelect.value : "morse";
        const isMorse = mode === "morse";
        panelMorse.classList.toggle("is-active", isMorse);
        panelMorse.hidden = !isMorse;
        panelBraille.classList.toggle("is-active", !isMorse);
        panelBraille.hidden = isMorse;
        persistMode(mode);
        updateMorseTranslation();
        renderBrailleOutput();
    }

    modeSelect.addEventListener("change", updateModeView);
    window.addEventListener("popstate", () => {
        modeSelect.value = getInitialMode();
        updateModeView();
    });

    directionSelect?.addEventListener("change", () => {
        stopMorseAudio();
        updateMorseTranslation();
        renderBrailleOutput();
    });
    morseInput?.addEventListener("input", updateMorseTranslation);
    brailleInput?.addEventListener("input", renderBrailleOutput);
    buttonPlay?.addEventListener("click", () => {
        if (!morseOutput || !morseInput) return;
        const dir = directionSelect?.value || "to-code";
        const morseToPlay = dir === "to-code" ? morseOutput.value : morseInput.value;
        if (!morseToPlay.trim()) return;
        if (isPlaying) {
            stopMorseAudio();
            return;
        }
        playMorseSequence(morseToPlay);
    });
    buttonStop?.addEventListener("click", stopMorseAudio);
    buttonCopy?.addEventListener("click", async () => {
        if (!morseOutput?.value) return;
        const original = buttonCopy.textContent;
        try {
            await navigator.clipboard.writeText(morseOutput.value);
            buttonCopy.textContent = "¡Copiado!";
        } catch {
            morseOutput.select();
            document.execCommand("copy");
            buttonCopy.textContent = "¡Copiado!";
        }
        setTimeout(() => {
            buttonCopy.textContent = original;
        }, 1500);
    });
    buttonClear?.addEventListener("click", () => {
        stopMorseAudio();
        if (morseInput) morseInput.value = "";
        if (morseOutput) morseOutput.value = "";
        morseInput?.focus();
    });

    modeSelect.value = getInitialMode();
    updateModeView();
}

document.addEventListener("DOMContentLoaded", () => {
    initTranscribers();
});
