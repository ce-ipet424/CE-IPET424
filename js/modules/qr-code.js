/* ==========================================
    MÓDULO GENERADOR DE QR
========================================== */

// ==========================================
// 1. CLAVES Y CONFIGURACIÓN GLOBAL
// ==========================================
const QR_STORAGE_KEY = "ceipet424_qr_prefs_v1";
const QR_URL_PARAM = "data";

const QR_DEFAULTS = {
    format: "png",
    margin: 12,
    logoMargin: 4,
    preset: "default",
    bgColor: "#ffffff",
    dotsType: "rounded",
    dotsColor: "#000745",
    cornersSquareType: "rounded",
    cornersSquareColor: "#000745",
    cornersDotType: "rounded",
    cornersDotColor: "#000745",
};

const QR_PRESETS = {
    default: {
        bgColor: "#ffffff",
        dotsColor: "#000745",
        cornersSquareColor: "#000745",
        cornersDotColor: "#000745",
    },
    invertido: {
        bgColor: "#000745",
        dotsColor: "#ffffff",
        cornersSquareColor: "#ffffff",
        cornersDotColor: "#ffffff",
    },
    "alto-contraste": {
        bgColor: "#ffffff",
        dotsColor: "#000000",
        cornersSquareColor: "#000000",
        cornersDotColor: "#000000",
    },
};

const COLOR_PICKERS_CONFIG = [
    { inputId: "color-qr-bg", buttonId: "button-color-qr-bg", dropdownId: "dropdown-qr-bg", key: "bgColor" },
    { inputId: "color-qr-dots", buttonId: "button-color-qr-dots", dropdownId: "dropdown-qr-dots", key: "dotsColor" },
    {
        inputId: "color-corners-square",
        buttonId: "button-color-corners-square",
        dropdownId: "dropdown-corners-square",
        key: "cornersSquareColor",
    },
    {
        inputId: "color-corners-dot",
        buttonId: "button-color-corners-dot",
        dropdownId: "dropdown-corners-dot",
        key: "cornersDotColor",
    },
];

// ==========================================
// 2. FUNCIONES AUXILIARES (URL, STORAGE, NOMBRES)
// ==========================================
function buildQrFileName(rawValue) {
    const trimmed = (rawValue || "").trim();
    if (!trimmed) return "Codigo QR";

    const candidateUrl = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    try {
        const parsed = new URL(candidateUrl);
        if (parsed.hostname && parsed.hostname.includes(".")) {
            const cleanHost = parsed.hostname.replace(/^www\./i, "");
            const safeHost = cleanHost.replace(/[\\/:*?"<>|]+/g, "-").trim();
            if (safeHost) return `Codigo QR - ${safeHost}`;
        }
    } catch {
        // No es una URL válida; se procesa como texto plano
    }

    const safeText = trimmed
        .replace(/[\\/:*?"<>|]+/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 35);

    return safeText ? `Codigo QR - ${safeText}` : "Codigo QR";
}

function loadQrPreferences() {
    try {
        const raw = localStorage.getItem(QR_STORAGE_KEY);
        if (!raw) return null;
        return { ...QR_DEFAULTS, ...JSON.parse(raw) };
    } catch {
        return null;
    }
}

function saveQrPreferences(prefs) {
    try {
        localStorage.setItem(QR_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
        // Ignorar si localStorage está deshabilitado o lleno
    }
}

function clearQrPreferences() {
    try {
        localStorage.removeItem(QR_STORAGE_KEY);
    } catch {
        // Ignorar
    }
}

function getTextFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get(QR_URL_PARAM) || "";
}

function syncTextToUrl(text) {
    const url = new URL(window.location.href);
    const trimmed = (text || "").trim();

    if (trimmed) {
        url.searchParams.set(QR_URL_PARAM, trimmed);
    } else {
        url.searchParams.delete(QR_URL_PARAM);
    }

    window.history.replaceState({}, "", url);
}

// ==========================================
// 3. INICIALIZACIÓN DEL MÓDULO
// ==========================================
export function initQr() {
    // ------------------------------------------
    // 3.1 Referencias al DOM
    // ------------------------------------------
    const inputData = document.getElementById("input-qr-data");
    const formatSelect = document.getElementById("select-qr-format");
    const downloadButton = document.getElementById("button-download-qr");
    const filenamePreview = document.getElementById("qr-filename-preview");

    const presetSelect = document.getElementById("select-qr-preset");
    const imageInput = document.getElementById("input-qr-image");
    const clearImageButton = document.getElementById("button-clear-image");
    const qrMarginInput = document.getElementById("input-qr-margin");
    const logoMarginInput = document.getElementById("input-qr-logo-margin");

    const dotsTypeSelect = document.getElementById("select-dots-type");
    const dotsColorInput = document.getElementById("color-qr-dots");

    const cornersSquareTypeSelect = document.getElementById("select-corners-square-type");
    const cornersSquareColorInput = document.getElementById("color-corners-square");

    const cornersDotTypeSelect = document.getElementById("select-corners-dot-type");
    const cornersDotColorInput = document.getElementById("color-corners-dot");

    const bgColorInput = document.getElementById("color-qr-bg");
    const resetStylesButton = document.getElementById("button-reset-qr-styles");

    const qrContainer = document.getElementById("qr-container");
    const placeholder = document.getElementById("qr-placeholder");

    if (!qrContainer || typeof window.QRCodeStyling === "undefined") {
        return;
    }

    // ------------------------------------------
    // 3.2 Estado interno
    // ------------------------------------------
    let qrCode = null;
    let uploadedImageDataUrl = "";

    // ------------------------------------------
    // 3.3 Helpers internos de estado y UI
    // ------------------------------------------
    function getCurrentPrefs() {
        return {
            format: formatSelect?.value || QR_DEFAULTS.format,
            margin: Math.max(0, Number(qrMarginInput?.value ?? QR_DEFAULTS.margin) || 0),
            logoMargin: Math.max(0, Number(logoMarginInput?.value ?? QR_DEFAULTS.logoMargin) || 0),
            preset: presetSelect?.value || QR_DEFAULTS.preset,
            bgColor: bgColorInput?.value || QR_DEFAULTS.bgColor,
            dotsType: dotsTypeSelect?.value || QR_DEFAULTS.dotsType,
            dotsColor: dotsColorInput?.value || QR_DEFAULTS.dotsColor,
            cornersSquareType: cornersSquareTypeSelect?.value || QR_DEFAULTS.cornersSquareType,
            cornersSquareColor: cornersSquareColorInput?.value || QR_DEFAULTS.cornersSquareColor,
            cornersDotType: cornersDotTypeSelect?.value || QR_DEFAULTS.cornersDotType,
            cornersDotColor: cornersDotColorInput?.value || QR_DEFAULTS.cornersDotColor,
        };
    }

    function applyColorButton(buttonId, color) {
        const button = document.getElementById(buttonId);
        if (button) button.style.backgroundColor = color;
    }

    function applyPrefsToControls(prefs) {
        if (formatSelect) formatSelect.value = prefs.format;
        if (qrMarginInput) qrMarginInput.value = String(prefs.margin);
        if (logoMarginInput) logoMarginInput.value = String(prefs.logoMargin);
        if (presetSelect) presetSelect.value = prefs.preset;

        if (dotsTypeSelect) dotsTypeSelect.value = prefs.dotsType;
        if (cornersSquareTypeSelect) cornersSquareTypeSelect.value = prefs.cornersSquareType;
        if (cornersDotTypeSelect) cornersDotTypeSelect.value = prefs.cornersDotType;

        if (bgColorInput) bgColorInput.value = prefs.bgColor;
        if (dotsColorInput) dotsColorInput.value = prefs.dotsColor;
        if (cornersSquareColorInput) cornersSquareColorInput.value = prefs.cornersSquareColor;
        if (cornersDotColorInput) cornersDotColorInput.value = prefs.cornersDotColor;

        applyColorButton("button-color-qr-bg", prefs.bgColor);
        applyColorButton("button-color-qr-dots", prefs.dotsColor);
        applyColorButton("button-color-corners-square", prefs.cornersSquareColor);
        applyColorButton("button-color-corners-dot", prefs.cornersDotColor);
    }

    function detectMatchingPreset() {
        if (!presetSelect) return;
        const current = {
            bgColor: (bgColorInput?.value || "").toLowerCase(),
            dotsColor: (dotsColorInput?.value || "").toLowerCase(),
            cornersSquareColor: (cornersSquareColorInput?.value || "").toLowerCase(),
            cornersDotColor: (cornersDotColorInput?.value || "").toLowerCase(),
        };

        const matchedKey = Object.entries(QR_PRESETS).find(([, preset]) => {
            return (
                preset.bgColor.toLowerCase() === current.bgColor &&
                preset.dotsColor.toLowerCase() === current.dotsColor &&
                preset.cornersSquareColor.toLowerCase() === current.cornersSquareColor &&
                preset.cornersDotColor.toLowerCase() === current.cornersDotColor
            );
        })?.[0];
    }

    function getQrOptions() {
        const text = inputData?.value.trim() || "https://ceipet424.pages.dev";
        const prefs = getCurrentPrefs();
        const hasLogo = Boolean(uploadedImageDataUrl);

        return {
            width: 250,
            height: 250,
            margin: prefs.margin,
            type: prefs.format === "svg" ? "svg" : "canvas",
            data: text,
            image: uploadedImageDataUrl,
            dotsOptions: {
                color: prefs.dotsColor,
                type: prefs.dotsType,
            },
            cornersSquareOptions: {
                type: prefs.cornersSquareType,
                color: prefs.cornersSquareColor,
            },
            cornersDotOptions: {
                type: prefs.cornersDotType,
                color: prefs.cornersDotColor,
            },
            backgroundOptions: {
                color: prefs.bgColor,
            },
            imageOptions: {
                crossOrigin: "anonymous",
                imageSize: 0.35,
                margin: prefs.logoMargin,
            },
            qrOptions: {
                errorCorrectionLevel: hasLogo ? "H" : "M",
            },
        };
    }

    function updateFilenamePreview() {
        if (!filenamePreview) return;
        const selectedFormat = formatSelect?.value || "png";
        const extension = selectedFormat === "jpg" ? "jpeg" : selectedFormat;
        const fileName = buildQrFileName(inputData?.value);
        filenamePreview.textContent = `${fileName}.${extension}`;
    }

    function renderQr({ persist = true } = {}) {
        const hasValue = Boolean(inputData?.value.trim());
        if (placeholder) {
            placeholder.style.display = hasValue ? "none" : "block";
        }

        const options = getQrOptions();
        if (!qrCode) {
            qrCode = new window.QRCodeStyling(options);
            qrCode.append(qrContainer);
        } else {
            qrCode.update(options);
        }

        updateFilenamePreview();
        if (persist) {
            saveQrPreferences(getCurrentPrefs());
        }
    }

    // ------------------------------------------
    // 3.4 Carga inicial (URL > localStorage > defaults)
    // ------------------------------------------
    const initialPrefs = loadQrPreferences() || QR_DEFAULTS;
    applyPrefsToControls(initialPrefs);

    const urlText = getTextFromUrl();
    if (urlText && inputData) {
        inputData.value = urlText;
    }

    renderQr({ persist: false });

    // ------------------------------------------
    // 3.5 Eventos: Enlace / URL dinámica
    // ------------------------------------------
    inputData?.addEventListener("input", () => {
        syncTextToUrl(inputData.value);
        renderQr({ persist: false });
    });

    imageInput?.addEventListener("change", (e) => {
        const file = e.target.files?.[0];
        if (!file) {
            uploadedImageDataUrl = "";
            renderQr({ persist: false });
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            uploadedImageDataUrl = typeof reader.result === "string" ? reader.result : "";
            renderQr({ persist: false });
        };
        reader.readAsDataURL(file);
    });

    clearImageButton?.addEventListener("click", () => {
        uploadedImageDataUrl = "";
        if (imageInput) imageInput.value = "";
        renderQr({ persist: false });
    });

    // ------------------------------------------
    // 3.7 Eventos: Presets de colores
    // ------------------------------------------
    presetSelect?.addEventListener("change", () => {
        const preset = QR_PRESETS[presetSelect.value];
        if (!preset) return;

        if (bgColorInput) bgColorInput.value = preset.bgColor;
        if (dotsColorInput) dotsColorInput.value = preset.dotsColor;
        if (cornersSquareColorInput) cornersSquareColorInput.value = preset.cornersSquareColor;
        if (cornersDotColorInput) cornersDotColorInput.value = preset.cornersDotColor;

        applyColorButton("button-color-qr-bg", preset.bgColor);
        applyColorButton("button-color-qr-dots", preset.dotsColor);
        applyColorButton("button-color-corners-square", preset.cornersSquareColor);
        applyColorButton("button-color-corners-dot", preset.cornersDotColor);

        renderQr();
    });

    // ------------------------------------------
    // 3.8 Eventos: Dropdowns de color
    // ------------------------------------------
    COLOR_PICKERS_CONFIG.forEach(({ inputId, buttonId, dropdownId }) => {
        const input = document.getElementById(inputId);
        const button = document.getElementById(buttonId);
        const dropdown = document.getElementById(dropdownId);
        if (!input || !button || !dropdown) return;

        button.addEventListener("click", (e) => {
            e.stopPropagation();
            document.querySelectorAll(".color-dropdown").forEach((d) => {
                if (d !== dropdown) d.classList.remove("show");
            });
            dropdown.classList.toggle("show");
        });

        dropdown.querySelectorAll(".color-swatch[data-color]").forEach((swatch) => {
            const applySwatch = () => {
                const selectedColor = swatch.getAttribute("data-color");
                if (!selectedColor) return;
                input.value = selectedColor;
                button.style.backgroundColor = selectedColor;
                dropdown.classList.remove("show");
                detectMatchingPreset();
                renderQr();
            };

            swatch.addEventListener("click", applySwatch);
            swatch.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    applySwatch();
                }
            });
        });

        input.addEventListener("input", () => {
            button.style.backgroundColor = input.value;
            dropdown.classList.remove("show");
            detectMatchingPreset();
            renderQr();
        });
    });

    document.addEventListener("click", () => {
        document.querySelectorAll(".color-dropdown").forEach((d) => {
            d.classList.remove("show");
        });
    });

    // ------------------------------------------
    // 3.9 Eventos: Márgenes, formas y formato
    // ------------------------------------------
    [
        qrMarginInput,
        logoMarginInput,
        dotsTypeSelect,
        cornersSquareTypeSelect,
        cornersDotTypeSelect,
        formatSelect,
    ].forEach((control) => {
        control?.addEventListener("input", () => renderQr());
        control?.addEventListener("change", () => renderQr());
    });

    // ------------------------------------------
    // 3.10 Eventos: Descargar QR
    // ------------------------------------------
    downloadButton?.addEventListener("click", () => {
        if (!qrCode) return;
        const selectedFormat = formatSelect?.value || "png";
        const extension = selectedFormat === "jpg" ? "jpeg" : selectedFormat;
        const fileName = buildQrFileName(inputData?.value);
        qrCode.download({
            name: fileName,
            extension,
        });
    });

    // ------------------------------------------
    // 3.11 Eventos: Restablecer estilos
    // ------------------------------------------
    resetStylesButton?.addEventListener("click", () => {
        // 1. Quitar logo cargado
        uploadedImageDataUrl = "";
        if (imageInput) imageInput.value = "";
        // 2. Restaurar todos los controles y colores a los valores por defecto
        applyPrefsToControls(QR_DEFAULTS);
        // 3. Limpiar preferencias guardadas en localStorage
        clearQrPreferences();
        // 4. Volver a renderizar manteniendo el texto/enlace y la URL actual
        renderQr({ persist: false });
    });
}

// ==========================================
// 4. EJECUCIÓN AUTOMÁTICA
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    initQr();
});
