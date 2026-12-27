/* ==========================================
    MÓDULO DE CALENDARIO DESCARGABLE
========================================== */
export function initCalendar() {
    // ==========================================
    // 1. CONSTANTES Y CONFIGURACIÓN
    // ==========================================
    const STORAGE_KEYS = {
        styles: "ipet424_calendar_styles",
    };

    const FONT_SCALE_LEVELS = [80, 85, 90, 95, 100, 105, 110, 115, 120, 125, 130, 135, 140];
    const DEFAULT_FONT_SCALE_INDEX = 4; // 100%

    const MONTH_NAMES = [
        "Enero",
        "Febrero",
        "Marzo",
        "Abril",
        "Mayo",
        "Junio",
        "Julio",
        "Agosto",
        "Septiembre",
        "Octubre",
        "Noviembre",
        "Diciembre",
    ];
    const DAY_NAMES = ["L", "M", "X", "J", "V", "S", "D"];
    const DAY_POSITIONS = [
        "top-left",
        "top-center",
        "top-right",
        "middle-left",
        "center",
        "middle-right",
        "bottom-left",
        "bottom-center",
        "bottom-right",
    ];

    const COLOR_PICKERS_CONFIG = [
        { id: "color-title", buttonId: "button-color-title", dropdownId: "dropdown-title", cssVar: "--title-color" },
        {
            id: "color-dayheader",
            buttonId: "button-color-dayheader",
            dropdownId: "dropdown-dayheader",
            cssVar: "--dayheader-color",
        },
        { id: "color-cell", buttonId: "button-color-cell", dropdownId: "dropdown-cell", cssVar: "--cell-bg" },
        {
            id: "color-monthbg",
            buttonId: "button-color-monthbg",
            dropdownId: "dropdown-monthbg",
            cssVar: "--monthbg-color",
        },
        {
            id: "color-calendarbg",
            buttonId: "button-color-calendarbg",
            dropdownId: "dropdown-calendarbg",
            cssVar: "--calendar-bg",
        },
        {
            id: "color-number",
            buttonId: "button-color-number",
            dropdownId: "dropdown-number",
            cssVar: "--number-color",
        },
        {
            id: "color-cell-outline",
            buttonId: "button-color-cell-outline",
            dropdownId: "dropdown-cell-outline",
            cssVar: "--cell-outline-color",
        },
    ];

    const DEFAULT_COLORS = {
        "color-title": "#2b6cb0",
        "color-dayheader": "#010f8f",
        "color-cell": "#eeeeee",
        "color-monthbg": "#ffffff",
        "color-calendarbg": "transparent",
        "color-number": "#010f8f",
        "color-cell-outline": "#000745",
    };

    const THEME_PRESETS = {
        light: {
            ...DEFAULT_COLORS,
        },
        dark: {
            "color-title": "#93c5fd",
            "color-dayheader": "#bfdbfe",
            "color-cell": "#1e293b",
            "color-monthbg": "#0f172a",
            "color-calendarbg": "#020617",
            "color-number": "#f8fafc",
            "color-cell-outline": "#475569",
        },
        "high-contrast": {
            "color-title": "#ffff00",
            "color-dayheader": "#ffff00",
            "color-cell": "#000000",
            "color-monthbg": "#000000",
            "color-calendarbg": "#000000",
            "color-number": "#ffffff",
            "color-cell-outline": "#ffff00",
        },
    };

    // ==========================================
    // 2. REFERENCIAS AL DOM
    // ==========================================
    const calendarContainer = document.getElementById("calendar-container");
    if (!calendarContainer) return;

    const selectYear = document.getElementById("select-year");
    const selectView = document.getElementById("select-view");
    const selectFormat = document.getElementById("select-format");
    const selectTheme = document.getElementById("select-calendar-theme");
    const selectFont = document.getElementById("select-font");
    const selectCellOutlineWidth = document.getElementById("select-cell-outline-width");
    const selectDayPosition = document.getElementById("select-day-position");

    const toggleHighlightHolidays = document.getElementById("toggle-highlight-holidays");
    const toggleHighlightSundays = document.getElementById("toggle-highlight-sundays");
    const toggleHighlightSaturdays = document.getElementById("toggle-highlight-saturdays");

    const buttonDecrease = document.getElementById("controls-button-font-decrease");
    const buttonIncrease = document.getElementById("controls-button-font-increase");
    const buttonResetFont = document.getElementById("controls-button-font-reset");
    const fontSizeIndicator = document.getElementById("controls-font-size-indicator");

    const buttonDownload = document.getElementById("button-download-calendar");
    const buttonResetStyles = document.getElementById("button-reset-styles");

    // ==========================================
    // 3. ESTADO DEL MÓDULO
    // ==========================================
    let currentLevelIndex = DEFAULT_FONT_SCALE_INDEX;
    let holidayDatesSet = new Set();

    // ==========================================
    // 4. UTILIDADES DE URL Y LOCALSTORAGE
    // ==========================================
    function getURLParams() {
        const params = new URLSearchParams(window.location.search);
        return {
            year: params.get("anio"),
            view: params.get("vista"),
        };
    }

    function updateURLParams() {
        const url = new URL(window.location.href);
        if (selectYear?.value) url.searchParams.set("anio", selectYear.value);
        if (selectView?.value) url.searchParams.set("vista", selectView.value);
        window.history.replaceState({}, "", url.toString());
    }

    function getCurrentColors() {
        const colors = {};
        COLOR_PICKERS_CONFIG.forEach((item) => {
            const button = document.getElementById(item.buttonId);
            const input = document.getElementById(item.id);
            const cssVal = calendarContainer.style.getPropertyValue(item.cssVar).trim();
            colors[item.id] = cssVal || button?.style.backgroundColor || input?.value || DEFAULT_COLORS[item.id];
        });
        return colors;
    }

    function saveCalendarPreferences() {
        const prefs = {
            year: selectYear?.value || "2026",
            view: selectView?.value || "12-hojas",
            format: selectFormat?.value || "image",
            theme: selectTheme?.value || "light",
            font: selectFont?.value || "Nunito",
            fontScaleIndex: currentLevelIndex,
            outlineWidth: selectCellOutlineWidth?.value || "none",
            dayPosition: selectDayPosition?.value || "center",
            highlightHolidays: Boolean(toggleHighlightHolidays?.checked),
            highlightSundays: Boolean(toggleHighlightSundays?.checked),
            highlightSaturdays: Boolean(toggleHighlightSaturdays?.checked),
            colors: getCurrentColors(),
        };
        try {
            localStorage.setItem(STORAGE_KEYS.styles, JSON.stringify(prefs));
        } catch (error) {
            console.warn("No se pudieron guardar las preferencias:", error);
        }
    }

    function loadCalendarPreferences() {
        const urlParams = getURLParams();
        let saved = null;

        try {
            const raw = localStorage.getItem(STORAGE_KEYS.styles);
            if (raw) saved = JSON.parse(raw);
        } catch (error) {
            console.warn("No se pudieron leer las preferencias:", error);
        }

        // Año y vista: la URL tiene prioridad sobre localStorage
        const validYears = Array.from(selectYear?.options || []).map((o) => o.value);
        const validViews = Array.from(selectView?.options || []).map((o) => o.value);

        const initialYear = validYears.includes(urlParams.year)
            ? urlParams.year
            : validYears.includes(saved?.year)
              ? saved.year
              : selectYear?.value || "2026";
        const initialView = validViews.includes(urlParams.view)
            ? urlParams.view
            : validViews.includes(saved?.view)
              ? saved.view
              : selectView?.value || "12-hojas";

        if (selectYear) selectYear.value = initialYear;
        if (selectView) selectView.value = initialView;

        if (saved) {
            if (selectFormat && saved.format) selectFormat.value = saved.format;
            if (selectTheme && saved.theme && THEME_PRESETS[saved.theme]) selectTheme.value = saved.theme;
            if (selectFont && saved.font) selectFont.value = saved.font;

            if (
                typeof saved.fontScaleIndex === "number" &&
                saved.fontScaleIndex >= 0 &&
                saved.fontScaleIndex < FONT_SCALE_LEVELS.length
            ) {
                currentLevelIndex = saved.fontScaleIndex;
            }

            if (selectCellOutlineWidth && saved.outlineWidth) selectCellOutlineWidth.value = saved.outlineWidth;
            if (selectDayPosition && saved.dayPosition && DAY_POSITIONS.includes(saved.dayPosition)) {
                selectDayPosition.value = saved.dayPosition;
            }

            if (toggleHighlightHolidays) toggleHighlightHolidays.checked = Boolean(saved.highlightHolidays);
            if (toggleHighlightSundays) toggleHighlightSundays.checked = Boolean(saved.highlightSundays);
            if (toggleHighlightSaturdays) toggleHighlightSaturdays.checked = Boolean(saved.highlightSaturdays);

            if (saved.colors && typeof saved.colors === "object") {
                applyColorsMap(saved.colors);
            }
        }

        applyFontFamily(selectFont?.value || "Nunito");
        updateCalendarFontSize();
        updateCellOutline();
        updateDayPosition();
        updateHighlightClasses();
        updateURLParams();
    }

    // ==========================================
    // 5. COLORES, TEMAS Y ESTILOS VISUALES
    // ==========================================
    function applyColor(configItem, colorValue) {
        if (!configItem || !colorValue) return;
        const input = document.getElementById(configItem.id);
        const button = document.getElementById(configItem.buttonId);

        calendarContainer.style.setProperty(configItem.cssVar, colorValue);
        if (button) button.style.backgroundColor = colorValue;
        if (input && colorValue !== "transparent") input.value = colorValue;
    }

    function applyColorsMap(colorsMap) {
        COLOR_PICKERS_CONFIG.forEach((item) => {
            if (colorsMap[item.id]) {
                applyColor(item, colorsMap[item.id]);
            }
        });
    }

    function applyThemePreset(themeKey) {
        const preset = THEME_PRESETS[themeKey];
        if (!preset) return;
        applyColorsMap(preset);
    }

    function applyFontFamily(fontName) {
        calendarContainer.style.fontFamily = fontName;
        const cards = calendarContainer.querySelectorAll(".month-card, .month-title, .header-day, .cell-day");
        cards.forEach((el) => {
            el.style.fontFamily = fontName;
        });
    }

    function updateCalendarFontSize() {
        const scalePercent = FONT_SCALE_LEVELS[currentLevelIndex];
        calendarContainer.style.setProperty("--calendar-font-scale", `${scalePercent}%`);
        if (fontSizeIndicator) fontSizeIndicator.textContent = `${scalePercent}%`;
        if (buttonDecrease) buttonDecrease.disabled = currentLevelIndex === 0;
        if (buttonIncrease) buttonIncrease.disabled = currentLevelIndex === FONT_SCALE_LEVELS.length - 1;
    }

    function updateCellOutline() {
        calendarContainer.classList.remove("cell-outline-thin", "cell-outline-thick");
        const mode = selectCellOutlineWidth?.value || "none";
        if (mode === "thin") calendarContainer.classList.add("cell-outline-thin");
        if (mode === "thick") calendarContainer.classList.add("cell-outline-thick");
    }

    function updateHighlightClasses() {
        calendarContainer.classList.toggle("highlight-holidays", Boolean(toggleHighlightHolidays?.checked));
        calendarContainer.classList.toggle("highlight-sundays", Boolean(toggleHighlightSundays?.checked));
        calendarContainer.classList.toggle("highlight-saturdays", Boolean(toggleHighlightSaturdays?.checked));
    }

    function updateDayPosition() {
        DAY_POSITIONS.forEach((pos) => calendarContainer.classList.remove(`day-pos-${pos}`));
        const chosen = selectDayPosition?.value || "center";
        calendarContainer.classList.add(`day-pos-${chosen}`);
    }

    function resetAllStyles() {
        if (selectTheme) selectTheme.value = "light";
        applyColorsMap(DEFAULT_COLORS);

        if (selectFont) selectFont.value = "Nunito";
        applyFontFamily("Nunito");

        currentLevelIndex = DEFAULT_FONT_SCALE_INDEX;
        updateCalendarFontSize();

        if (selectCellOutlineWidth) selectCellOutlineWidth.value = "none";
        updateCellOutline();

        if (toggleHighlightHolidays) toggleHighlightHolidays.checked = false;
        if (toggleHighlightSundays) toggleHighlightSundays.checked = false;
        if (toggleHighlightSaturdays) toggleHighlightSaturdays.checked = false;
        updateHighlightClasses();

        if (selectDayPosition) selectDayPosition.value = "center";
        updateDayPosition();

        localStorage.removeItem(STORAGE_KEYS.styles);
    }

    // ==========================================
    // 6. DATOS (FERIADOS) Y RENDERIZADO
    // ==========================================
    async function loadHolidays() {
        try {
            const res = await fetch("/data/holidays.json");
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            const items = Array.isArray(data.items) ? data.items : [];
            holidayDatesSet = new Set(items.map((item) => item?.fecha).filter(Boolean));
            renderCalendar();
        } catch (error) {
            console.warn("No se pudieron cargar los feriados:", error);
        }
    }

    function renderCalendar() {
        const selectedYear = parseInt(selectYear?.value, 10) || 2026;
        const formatoVista = selectView?.value || "12-hojas";
        const chosenFont = selectFont?.value;

        calendarContainer.className = `calendar-container calendar-grid-${formatoVista}`;
        updateHighlightClasses();
        updateCellOutline();
        updateDayPosition();
        calendarContainer.innerHTML = "";

        for (let month = 0; month < 12; month++) {
            const monthDiv = document.createElement("div");
            monthDiv.className = "month-card";

            const monthTitle = document.createElement("h3");
            monthTitle.className = "month-title";
            monthTitle.textContent = `${MONTH_NAMES[month]} ${selectedYear}`;
            monthDiv.appendChild(monthTitle);

            const daysGrid = document.createElement("div");
            daysGrid.className = "grid-month-days";

            DAY_NAMES.forEach((day) => {
                const headerDay = document.createElement("div");
                headerDay.className = "header-day";
                headerDay.textContent = day;
                daysGrid.appendChild(headerDay);
            });

            const firstDayOfMonth = new Date(selectedYear, month, 1).getDay();
            const weekStartMonday = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;
            const totalMonthDays = new Date(selectedYear, month + 1, 0).getDate();

            for (let i = 0; i < weekStartMonday; i++) {
                const emptySpace = document.createElement("div");
                emptySpace.className = "cell-day empty";
                daysGrid.appendChild(emptySpace);
            }

            const mm = String(month + 1).padStart(2, "0");
            for (let day = 1; day <= totalMonthDays; day++) {
                const dd = String(day).padStart(2, "0");
                const dateKey = `${selectedYear}-${mm}-${dd}`;
                const dayOfWeek = new Date(selectedYear, month, day).getDay();

                const cellDay = document.createElement("div");
                cellDay.className = "cell-day";
                if (dayOfWeek === 6) cellDay.classList.add("is-saturday");
                if (dayOfWeek === 0) cellDay.classList.add("is-sunday");
                if (holidayDatesSet.has(dateKey)) cellDay.classList.add("is-holiday");

                const spanNum = document.createElement("span");
                spanNum.className = "number-day";
                spanNum.textContent = day;
                cellDay.appendChild(spanNum);
                daysGrid.appendChild(cellDay);
            }

            monthDiv.appendChild(daysGrid);
            calendarContainer.appendChild(monthDiv);
        }

        if (chosenFont) applyFontFamily(chosenFont);
    }

    // ==========================================
    // 7. EVENTOS DE INTERFAZ
    // ==========================================
    function bindColorPickers() {
        COLOR_PICKERS_CONFIG.forEach((item) => {
            const input = document.getElementById(item.id);
            const button = document.getElementById(item.buttonId);
            const dropdown = document.getElementById(item.dropdownId);
            if (!input || !button || !dropdown) return;

            button.addEventListener("click", (e) => {
                e.stopPropagation();
                document.querySelectorAll(".color-dropdown").forEach((d) => {
                    if (d !== dropdown) d.classList.remove("show");
                });
                dropdown.classList.toggle("show");
            });

            dropdown.querySelectorAll(".color-swatch[data-color]").forEach((swatch) => {
                swatch.addEventListener("click", () => {
                    const selectedColor = swatch.getAttribute("data-color");
                    applyColor(item, selectedColor);
                    dropdown.classList.remove("show");
                    saveCalendarPreferences();
                });
            });

            input.addEventListener("input", (e) => {
                applyColor(item, e.target.value);
                dropdown.classList.remove("show");
                saveCalendarPreferences();
            });
        });

        document.addEventListener("click", () => {
            document.querySelectorAll(".color-dropdown").forEach((d) => d.classList.remove("show"));
        });
    }

    function bindEvents() {
        selectYear?.addEventListener("change", () => {
            updateURLParams();
            renderCalendar();
            saveCalendarPreferences();
        });

        selectView?.addEventListener("change", () => {
            updateURLParams();
            renderCalendar();
            saveCalendarPreferences();
        });

        selectFormat?.addEventListener("change", saveCalendarPreferences);

        selectTheme?.addEventListener("change", (e) => {
            applyThemePreset(e.target.value);
            saveCalendarPreferences();
        });

        selectFont?.addEventListener("change", (e) => {
            applyFontFamily(e.target.value);
            saveCalendarPreferences();
        });

        buttonDecrease?.addEventListener("click", () => {
            if (currentLevelIndex > 0) {
                currentLevelIndex--;
                updateCalendarFontSize();
                saveCalendarPreferences();
            }
        });

        buttonIncrease?.addEventListener("click", () => {
            if (currentLevelIndex < FONT_SCALE_LEVELS.length - 1) {
                currentLevelIndex++;
                updateCalendarFontSize();
                saveCalendarPreferences();
            }
        });

        buttonResetFont?.addEventListener("click", () => {
            currentLevelIndex = DEFAULT_FONT_SCALE_INDEX;
            updateCalendarFontSize();
            saveCalendarPreferences();
        });

        selectCellOutlineWidth?.addEventListener("change", () => {
            updateCellOutline();
            saveCalendarPreferences();
        });

        toggleHighlightHolidays?.addEventListener("change", () => {
            updateHighlightClasses();
            saveCalendarPreferences();
        });

        toggleHighlightSundays?.addEventListener("change", () => {
            updateHighlightClasses();
            saveCalendarPreferences();
        });

        toggleHighlightSaturdays?.addEventListener("change", () => {
            updateHighlightClasses();
            saveCalendarPreferences();
        });

        selectDayPosition?.addEventListener("change", () => {
            updateDayPosition();
            saveCalendarPreferences();
        });

        buttonResetStyles?.addEventListener("click", resetAllStyles);
    }

    // ==========================================
    // 8. EXPORTACIÓN (PNG / PDF)
    // ==========================================
    function bindDownload() {
        buttonDownload?.addEventListener("click", async () => {
            const downloadFormat = selectFormat?.value || "image";
            const formatoVista = selectView?.value || "12-hojas";
            buttonDownload.textContent = "Generando...";
            buttonDownload.disabled = true;

            try {
                if (downloadFormat === "image") {
                    const canvas = await html2canvas(calendarContainer, { scale: 2 });
                    const imgData = canvas.toDataURL("image/png");
                    const enlace = document.createElement("a");
                    enlace.download = `Calendario Anual ${selectYear.value} - CE IPET 424.png`;
                    enlace.href = imgData;
                    enlace.click();
                } else {
                    const { jsPDF } = window.jspdf;
                    if (formatoVista === "12-hojas") {
                        const monthCards = calendarContainer.querySelectorAll(".month-card");
                        const pdf = new jsPDF({
                            orientation: "landscape",
                            unit: "mm",
                            format: "a4",
                        });
                        const pdfWidth = pdf.internal.pageSize.getWidth();
                        const pdfHeight = pdf.internal.pageSize.getHeight();

                        for (let i = 0; i < monthCards.length; i++) {
                            const card = monthCards[i];
                            const canvas = await html2canvas(card, { scale: 2 });
                            const imgData = canvas.toDataURL("image/png");
                            const imgWidth = pdfWidth - 20;
                            const imgHeight = (canvas.height * imgWidth) / canvas.width;
                            const yPosition = (pdfHeight - imgHeight) / 2;

                            if (i > 0) pdf.addPage();
                            pdf.addImage(imgData, "PNG", 10, Math.max(yPosition, 10), imgWidth, imgHeight);
                        }
                        pdf.save(`Calendario Mensual ${selectYear.value} - CE IPET 424.pdf`);
                    } else {
                        const canvas = await html2canvas(calendarContainer, { scale: 2 });
                        const imgData = canvas.toDataURL("image/png");
                        const pdf = new jsPDF({
                            orientation: "portrait",
                            unit: "mm",
                            format: "a4",
                        });
                        const pdfWidth = pdf.internal.pageSize.getWidth();
                        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
                        pdf.addImage(imgData, "PNG", 0, 10, pdfWidth, pdfHeight);
                        pdf.save(`Calendario Anual ${selectYear.value} - CE IPET 424.pdf`);
                    }
                }
            } catch (error) {
                console.error("Error al generar el archivo de descarga:", error);
                alert("Ocurrió un error al generar la descarga.");
            } finally {
                buttonDownload.textContent = "Descargar";
                buttonDownload.disabled = false;
            }
        });
    }

    // ==========================================
    // 9. ARRANQUE
    // ==========================================
    bindColorPickers();
    bindEvents();
    bindDownload();
    loadCalendarPreferences();
    renderCalendar();
    loadHolidays();
}

// EJECUCIÓN AUTOMÁTICA AL CARGAR LA PÁGINA
document.addEventListener("DOMContentLoaded", () => {
    initCalendar();
});
