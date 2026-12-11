/* ==========================================
    MÓDULO GENERADOR DE QR
========================================== */

export function initQr() {
    const inputData = document.getElementById("input-qr-data");
    const toggleCustomizeButton = document.getElementById("button-toggle-customize");
    const customizePanel = document.getElementById("customize-panel");
    const imageInput = document.getElementById("input-qr-image");
    const clearImageButton = document.getElementById("button-clear-image");
    const qrMarginInput = document.getElementById("input-qr-margin");
    const dotsTypeSelect = document.getElementById("select-dots-type");
    const dotsColorInput = document.getElementById("color-qr-dots");
    const cornersSquareTypeSelect = document.getElementById("select-corners-square-type");
    const cornersSquareColorInput = document.getElementById("color-corners-square");
    const cornersDotTypeSelect = document.getElementById("select-corners-dot-type");
    const cornersDotColorInput = document.getElementById("color-corners-dot");
    const bgColorInput = document.getElementById("color-qr-bg");
    const formatSelect = document.getElementById("select-qr-format");
    const downloadButton = document.getElementById("button-download-qr");
    const qrContainer = document.getElementById("qr-container");
    const placeholder = document.getElementById("qr-placeholder");
    if (!qrContainer || typeof window.QRCodeStyling === "undefined") {
        return;
    }
    let qrCode = null;
    let uploadedImageDataUrl = "";
    function getQrOptions() {
        const text = inputData?.value.trim() || "https://ceipet424.pages.dev";
        const qrMargin = Math.max(0, Number(qrMarginInput?.value) || 0);
        const hasLogo = Boolean(uploadedImageDataUrl);
        const cornersDotType = cornersDotTypeSelect?.value ?? "dot";
        return {
            width: 250,
            height: 250,
            margin: qrMargin,
            type: formatSelect?.value === "svg" ? "svg" : "canvas",
            data: text,
            image: uploadedImageDataUrl,
            dotsOptions: {
                color: dotsColorInput?.value || "#0088ff",
                type: dotsTypeSelect?.value || "rounded",
            },
            cornersSquareOptions: {
                type: cornersSquareTypeSelect?.value || "extra-rounded",
                color: cornersSquareColorInput?.value || "#0088ff",
            },
            cornersDotOptions: cornersDotType
                ? {
                      type: cornersDotType,
                      color: cornersDotColorInput?.value || "#0088ff",
                  }
                : {
                      type: undefined,
                      color: cornersDotColorInput?.value || "#0088ff",
                  },
            backgroundOptions: {
                color: bgColorInput?.value || "#ffffff",
            },
            imageOptions: {
                crossOrigin: "anonymous",
                imageSize: 0.35,
            },
            qrOptions: {
                errorCorrectionLevel: hasLogo ? "H" : "M",
            },
        };
    }
    function renderQr() {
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
    }
    // Subir imagen de logo desde el dispositivo
    imageInput?.addEventListener("change", (e) => {
        const file = e.target.files?.[0];
        if (!file) {
            uploadedImageDataUrl = "";
            renderQr();
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            uploadedImageDataUrl = typeof reader.result === "string" ? reader.result : "";
            renderQr();
        };
        reader.readAsDataURL(file);
    });
    // Quitar logo cargado
    clearImageButton?.addEventListener("click", () => {
        uploadedImageDataUrl = "";
        if (imageInput) imageInput.value = "";
        renderQr();
    });
    // Mostrar / ocultar panel de opciones
    toggleCustomizeButton?.addEventListener("click", (e) => {
        e.stopImmediatePropagation();
        customizePanel?.classList.toggle("is-open");
    });
    // Actualizar en tiempo real
    [
        inputData,
        qrMarginInput,
        dotsTypeSelect,
        dotsColorInput,
        cornersSquareTypeSelect,
        cornersSquareColorInput,
        cornersDotTypeSelect,
        cornersDotColorInput,
        bgColorInput,
        formatSelect,
    ].forEach((control) => {
        control?.addEventListener("input", renderQr);
        control?.addEventListener("change", renderQr);
    });
    // Descargar QR en PNG, JPEG o SVG
    downloadButton?.addEventListener("click", () => {
        if (!qrCode) return;
        const selectedFormat = formatSelect?.value || "png";
        const extension = selectedFormat === "jpg" ? "jpeg" : selectedFormat;
        qrCode.download({
            name: "Codigo QR",
            extension,
        });
    });
    renderQr();
    // ==========================================
    // RESTABLECER ESTILOS POR DEFECTO
    // ==========================================
    const resetStylesButton = document.getElementById("button-reset-qr-styles");
    if (resetStylesButton) {
        resetStylesButton.addEventListener("click", () => {
            // 1. Quitar logo cargado y limpiar el input de archivo
            uploadedImageDataUrl = "";
            if (imageInput) imageInput.value = "";
            // 2. Restaurar margen y color de fondo
            if (qrMarginInput) qrMarginInput.value = "12";
            if (bgColorInput) bgColorInput.value = "#ffffff";
            // 3. Restaurar formas y colores de puntos y esquinas
            if (dotsTypeSelect) dotsTypeSelect.value = "rounded";
            if (dotsColorInput) dotsColorInput.value = "#000745";
            if (cornersSquareTypeSelect) cornersSquareTypeSelect.value = "rounded";
            if (cornersSquareColorInput) cornersSquareColorInput.value = "#000745";
            if (cornersDotTypeSelect) cornersDotTypeSelect.value = "rounded";
            if (cornersDotColorInput) cornersDotColorInput.value = "#000745";
            // 4. Volver a renderizar el QR manteniendo el texto/enlace actual
            renderQr();
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    initQr();
});
