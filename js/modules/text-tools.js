/* ==========================================
    MÓDULO CONTADOR Y LIMPIADOR DE TEXTO
========================================== */

const WORDS_PER_MINUTE_READ = 200;
const WORDS_PER_MINUTE_SPEAK = 130;

function formatDuration(minutesExact) {
    if (minutesExact <= 0) return "< 1 min";
    const totalSeconds = Math.max(1, Math.round(minutesExact * 60));
    if (totalSeconds < 60) return `${totalSeconds} seg`;
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return secs > 0 ? `${mins}m ${secs}s` : `${mins} min`;
}

function countWords(text) {
    const trimmed = text.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
}

function countSentences(text) {
    const matches = text.match(/[^.!?…]+([.!?…]+|$)/g);
    if (!matches) return 0;
    return matches.filter((chunk) => /[a-zA-Z0-9áéíóúüñÁÉÍÓÚÜÑ]/.test(chunk)).length;
}

function countLines(text) {
    if (!text) return 0;
    return text.split(/\r\n|\r|\n/).length;
}

function toSentenceCase(text) {
    return text
        .toLowerCase()
        .replace(/(^\s*|[.!?…]\s+)([a-záéíóúüñ])/giu, (_, prefix, letter) => `${prefix}${letter.toUpperCase()}`);
}

function toTitleCase(text) {
    return text
        .toLowerCase()
        .replace(/(^|[\s([{"'“‘])([a-záéíóúüñ])/giu, (_, prefix, letter) => `${prefix}${letter.toUpperCase()}`);
}

export function initTextTools() {
    const textarea = document.getElementById("input-text-editor");
    if (!textarea) return;

    const statWords = document.getElementById("stat-words");
    const statChars = document.getElementById("stat-chars");
    const statCharsNoSpaces = document.getElementById("stat-chars-no-spaces");
    const statSentences = document.getElementById("stat-sentences");
    const statLines = document.getElementById("stat-lines");
    const statReadingTime = document.getElementById("stat-reading-time");

    const buttonCleanPdfBreaks = document.getElementById("button-clean-pdf-breaks");
    const buttonCleanSpaces = document.getElementById("button-clean-spaces");
    const buttonCleanEmptyLines = document.getElementById("button-clean-empty-lines");

    const buttonCaseUpper = document.getElementById("button-case-upper");
    const buttonCaseLower = document.getElementById("button-case-lower");
    const buttonCaseSentence = document.getElementById("button-case-sentence");
    const buttonCaseTitle = document.getElementById("button-case-title");

    const buttonCopyText = document.getElementById("button-copy-text");
    const buttonClearText = document.getElementById("button-clear-text");

    function updateStats() {
        const value = textarea.value;
        const words = countWords(value);
        const chars = value.length;
        const charsNoSpaces = value.replace(/\s/g, "").length;
        const sentences = countSentences(value);
        const lines = countLines(value);

        const readTime = formatDuration(words / WORDS_PER_MINUTE_READ);
        const speakTime = formatDuration(words / WORDS_PER_MINUTE_SPEAK);

        if (statWords) statWords.textContent = String(words);
        if (statChars) statChars.textContent = String(chars);
        if (statCharsNoSpaces) statCharsNoSpaces.textContent = String(charsNoSpaces);
        if (statSentences) statSentences.textContent = String(sentences);
        if (statLines) statLines.textContent = String(lines);
        if (statReadingTime) statReadingTime.textContent = words === 0 ? "< 1 min" : `${readTime} / ${speakTime}`;
    }

    function applyTransform(transformFn) {
        textarea.value = transformFn(textarea.value);
        textarea.dispatchEvent(new Event("input", { bubbles: true }));
        textarea.focus();
    }

    // Une saltos de línea simples (típicos de copiar de un PDF), conservando párrafos dobles
    buttonCleanPdfBreaks?.addEventListener("click", () => {
        applyTransform((text) =>
            text
                .replace(/\r\n|\r/g, "\n")
                .replace(/([a-záéíóúüñ])-\n([a-záéíóúüñ])/giu, "$1$2")
                .replace(/([^\n])\n([^\n])/g, "$1 $2"),
        );
    });

    // Colapsa espacios y tabulaciones repetidas dentro de cada línea
    buttonCleanSpaces?.addEventListener("click", () => {
        applyTransform((text) =>
            text
                .split("\n")
                .map((line) => line.replace(/[ \t]+/g, " ").trim())
                .join("\n"),
        );
    });

    // Elimina líneas en blanco o con solo espacios
    buttonCleanEmptyLines?.addEventListener("click", () => {
        applyTransform((text) =>
            text
                .split(/\r\n|\r|\n/)
                .filter((line) => line.trim().length > 0)
                .join("\n"),
        );
    });

    buttonCaseUpper?.addEventListener("click", () => applyTransform((text) => text.toUpperCase()));
    buttonCaseLower?.addEventListener("click", () => applyTransform((text) => text.toLowerCase()));
    buttonCaseSentence?.addEventListener("click", () => applyTransform(toSentenceCase));
    buttonCaseTitle?.addEventListener("click", () => applyTransform(toTitleCase));

    buttonCopyText?.addEventListener("click", async () => {
        if (!textarea.value) return;
        const originalText = buttonCopyText.textContent;
        try {
            await navigator.clipboard.writeText(textarea.value);
            buttonCopyText.textContent = "¡Copiado!";
        } catch {
            textarea.select();
            document.execCommand("copy");
            buttonCopyText.textContent = "¡Copiado!";
        }
        setTimeout(() => {
            buttonCopyText.textContent = originalText;
        }, 1500);
    });

    buttonClearText?.addEventListener("click", () => {
        textarea.value = "";
        updateStats();
        textarea.focus();
    });

    textarea.addEventListener("input", updateStats);
    updateStats();
}

document.addEventListener("DOMContentLoaded", () => {
    initTextTools();
});
