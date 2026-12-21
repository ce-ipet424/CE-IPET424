/* ==========================================
    MÓDULO DE DESCARGA DE HORARIOS
========================================== */

// ==========================================
// CONFIGURACIÓN Y CONSTANTES
// ==========================================
const STORAGE_KEYS = {
    course: "ipet424_schedule_course",
    styles: "ipet424_schedule_styles",
};

const FONT_SCALE_LEVELS = [80, 85, 90, 95, 100, 105, 110, 115, 120, 125];
const DEFAULT_FONT_SCALE_INDEX = 4; // 100%
const DEFAULT_FONT_FAMILY = "Nunito";
const MORNING_COURSES = ["1_A", "2_A", "3_A", "4_A", "5_A", "6_A"];

const COLOR_PICKERS_CONFIG = [
    { id: "color-header", buttonId: "button-color-header", dropdownId: "dropdown-header", cssVar: "--header-bg" },
    { id: "color-time", buttonId: "button-color-time", dropdownId: "dropdown-time", cssVar: "--time-bg" },
    { id: "color-break", buttonId: "button-color-break", dropdownId: "dropdown-break", cssVar: "--break-bg" },
    {
        id: "color-subjects",
        buttonId: "button-color-subjects",
        dropdownId: "dropdown-subjects",
        cssVar: "--subject-bg",
    },
    { id: "color-grid", buttonId: "button-color-grid", dropdownId: "dropdown-grid", cssVar: "--grid-bg" },
    {
        id: "color-header-text",
        buttonId: "button-color-header-text",
        dropdownId: "dropdown-header-text",
        cssVar: "--header-text",
    },
    {
        id: "color-cell-text",
        buttonId: "button-color-cell-text",
        dropdownId: "dropdown-cell-text",
        cssVar: "--cell-text",
    },
    {
        id: "color-cell-outline",
        buttonId: "button-color-cell-outline",
        dropdownId: "dropdown-cell-outline",
        cssVar: "--cell-outline-color",
    },
];

const DEFAULT_SCHEDULE_COLORS = {
    "color-header": { cssVar: "--header-bg", value: "#0088ff", buttonId: "button-color-header" },
    "color-time": { cssVar: "--time-bg", value: "#e2e8f0", buttonId: "button-color-time" },
    "color-break": { cssVar: "--break-bg", value: "#cbd5e1", buttonId: "button-color-break" },
    "color-subjects": { cssVar: "--subject-bg", value: "#ffffff", buttonId: "button-color-subjects" },
    "color-grid": { cssVar: "--grid-bg", value: "#eeeeee", buttonId: "button-color-grid" },
    "color-header-text": { cssVar: "--header-text", value: "#ffffff", buttonId: "button-color-header-text" },
    "color-cell-text": { cssVar: "--cell-text", value: "#000423", buttonId: "button-color-cell-text" },
    "color-cell-outline": { cssVar: "--cell-outline-color", value: "#000745", buttonId: "button-color-cell-outline" },
};

const SCHEDULE_THEME_PRESETS = {
    default: {
        outlineWidth: "none",
        colors: {
            "color-header": "#0088ff",
            "color-time": "#e2e8f0",
            "color-break": "#cbd5e1",
            "color-subjects": "#ffffff",
            "color-grid": "#eeeeee",
            "color-header-text": "#ffffff",
            "color-cell-text": "#000423",
            "color-cell-outline": "#000745",
        },
    },
    dark: {
        outlineWidth: "none",
        colors: {
            "color-header": "#012eab",
            "color-time": "#010f8f",
            "color-break": "#010f8f",
            "color-subjects": "#000745",
            "color-grid": "#000423",
            "color-header-text": "#a8e4fa",
            "color-cell-text": "#a8e4fa",
            "color-cell-outline": "#0088ff",
        },
    },
    "high-contrast": {
        outlineWidth: "thick",
        colors: {
            "color-header": "#000000",
            "color-time": "#000000",
            "color-break": "#000000",
            "color-subjects": "#000000",
            "color-grid": "#000000",
            "color-header-text": "#ffff00",
            "color-cell-text": "#ffffff",
            "color-cell-outline": "#00ffff",
        },
    },
};

const LONG_SUBJECT_KEYWORDS = [
    "PROGRAMACIÓN",
    "EMPRENDIMIENTO",
    "TECNOLOGÍAS",
    "ORGANIZACIONES",
    "APLICACIONES",
    "TELECOMUNICACIONES",
];

export function initSchedules() {
    // ==========================================
    // 1. REFERENCIAS DEL DOM Y GUARDIA
    // ==========================================
    const container = document.getElementById("schedule-container");
    if (!container) return;

    const selectYear = document.getElementById("select-year");
    const selectFont = document.getElementById("select-font");
    const selectScheduleTheme = document.getElementById("select-schedule-theme");
    const selectCellOutlineWidth = document.getElementById("select-cell-outline-width");
    const toggleTeachers = document.getElementById("toggle-teachers");

    const buttonDownload = document.getElementById("button-download-schedule");
    const buttonResetStyles = document.getElementById("button-reset-styles");
    const buttonDecrease = document.getElementById("controls-button-font-decrease");
    const buttonIncrease = document.getElementById("controls-button-font-increase");
    const buttonReset = document.getElementById("controls-button-font-reset");
    const fontSizeIndicator = document.getElementById("controls-font-size-indicator");

    // ==========================================
    // 2. ESTADO DEL MÓDULO
    // ==========================================
    let dataSchedules = {};
    let currentLevelIndex = DEFAULT_FONT_SCALE_INDEX;

    // ==========================================
    // 3. FUNCIONES AUXILIARES Y URL DINÁMICA
    // ==========================================
    function getTurnoByCurso(claveCurso) {
        return MORNING_COURSES.includes(claveCurso) ? "Turno Mañana" : "Turno Tarde";
    }

    function formatCourseBannerTitle(claveCurso, rawYear) {
        const turno = getTurnoByCurso(claveCurso);
        const [cursoBase, especialidad] = rawYear.split(" - ");
        return especialidad ? `${cursoBase} - ${turno} - Especialidad: ${especialidad}` : `${cursoBase} - ${turno}`;
    }

    function renderCell(dayData) {
        if (!dayData || !dayData.subject) {
            return `<div class="schedule-cell"></div>`;
        }

        const subjectUpper = dayData.subject.toUpperCase();
        const isLongName =
            LONG_SUBJECT_KEYWORDS.some((keyword) => subjectUpper.includes(keyword)) || dayData.subject.length > 30;
        const cellClass = isLongName ? "schedule-cell subject-small" : "schedule-cell";

        return `
            <div class="${cellClass}">
                <span class="subject-name">${dayData.subject}</span>
                <span class="teacher-name">${dayData.teacher}</span>
            </div>
        `;
    }

    function closeAllColorDropdowns(exceptDropdown = null) {
        document.querySelectorAll(".color-dropdown").forEach((dropdown) => {
            if (dropdown !== exceptDropdown) {
                dropdown.classList.remove("show");
            }
        });
    }

    function getCourseFromURL() {
        const params = new URLSearchParams(window.location.search);
        const courseParam = params.get("curso");
        return courseParam ? courseParam.trim() : "";
    }

    function updateCourseURL(claveCurso) {
        const url = new URL(window.location.href);
        if (claveCurso) {
            url.searchParams.set("curso", claveCurso);
        } else {
            url.searchParams.delete("curso");
        }
        window.history.replaceState({}, "", url.toString());
    }

    // ==========================================
    // 4. ACTUALIZACIONES VISUALES (ESTILOS)
    // ==========================================
    function applyColorValue(inputId, value) {
        const cfg = DEFAULT_SCHEDULE_COLORS[inputId];
        if (!cfg || !value) return;

        const input = document.getElementById(inputId);
        const button = document.getElementById(cfg.buttonId);

        container.style.setProperty(cfg.cssVar, value);
        if (input) input.value = value;
        if (button) button.style.backgroundColor = value;
    }

    function updateScheduleFontSize() {
        const scalePercent = FONT_SCALE_LEVELS[currentLevelIndex];
        container.style.setProperty("--schedule-font-scale", `${scalePercent}%`);

        if (fontSizeIndicator) fontSizeIndicator.textContent = `${scalePercent}%`;
        if (buttonDecrease) buttonDecrease.disabled = currentLevelIndex === 0;
        if (buttonIncrease) buttonIncrease.disabled = currentLevelIndex === FONT_SCALE_LEVELS.length - 1;
    }

    function updateCellOutline() {
        container.classList.remove("cell-outline-thin", "cell-outline-thick");
        const mode = selectCellOutlineWidth?.value || "none";

        if (mode === "thin") {
            container.classList.add("cell-outline-thin");
        } else if (mode === "thick") {
            container.classList.add("cell-outline-thick");
        }
    }

    function applyScheduleThemePreset(themeName) {
        const preset = SCHEDULE_THEME_PRESETS[themeName] || SCHEDULE_THEME_PRESETS.default;

        Object.entries(preset.colors).forEach(([inputId, value]) => {
            applyColorValue(inputId, value);
        });

        if (selectCellOutlineWidth) {
            selectCellOutlineWidth.value = preset.outlineWidth;
            updateCellOutline();
        }
    }

    function resetScheduleStyles() {
        Object.entries(DEFAULT_SCHEDULE_COLORS).forEach(([inputId, cfg]) => {
            applyColorValue(inputId, cfg.value);
        });

        if (selectFont) selectFont.value = DEFAULT_FONT_FAMILY;
        container.style.fontFamily = DEFAULT_FONT_FAMILY;

        currentLevelIndex = DEFAULT_FONT_SCALE_INDEX;
        updateScheduleFontSize();

        if (toggleTeachers) toggleTeachers.checked = false;
        container.classList.remove("no-teachers");

        if (selectCellOutlineWidth) selectCellOutlineWidth.value = "none";
        updateCellOutline();

        if (selectScheduleTheme) selectScheduleTheme.value = "default";

        localStorage.removeItem(STORAGE_KEYS.styles);
    }

    // ==========================================
    // 5. PERSISTENCIA DE PREFERENCIAS
    // ==========================================
    function saveScheduleStyles() {
        const colors = {};
        Object.entries(DEFAULT_SCHEDULE_COLORS).forEach(([inputId, cfg]) => {
            const input = document.getElementById(inputId);
            colors[inputId] = input?.value || cfg.value;
        });

        const prefs = {
            theme: selectScheduleTheme?.value || "default",
            fontFamily: selectFont?.value || DEFAULT_FONT_FAMILY,
            fontScaleIndex: currentLevelIndex,
            hideTeachers: Boolean(toggleTeachers?.checked),
            outlineWidth: selectCellOutlineWidth?.value || "none",
            colors,
        };

        localStorage.setItem(STORAGE_KEYS.styles, JSON.stringify(prefs));
    }

    function loadScheduleStyles() {
        const raw = localStorage.getItem(STORAGE_KEYS.styles);
        if (!raw) return;

        try {
            const prefs = JSON.parse(raw);

            if (selectScheduleTheme && prefs.theme && SCHEDULE_THEME_PRESETS[prefs.theme]) {
                selectScheduleTheme.value = prefs.theme;
            }

            if (prefs.colors && typeof prefs.colors === "object") {
                Object.entries(DEFAULT_SCHEDULE_COLORS).forEach(([inputId]) => {
                    applyColorValue(inputId, prefs.colors[inputId]);
                });
            }

            if (prefs.fontFamily) {
                if (selectFont) selectFont.value = prefs.fontFamily;
                container.style.fontFamily = prefs.fontFamily;
            }

            if (
                typeof prefs.fontScaleIndex === "number" &&
                prefs.fontScaleIndex >= 0 &&
                prefs.fontScaleIndex < FONT_SCALE_LEVELS.length
            ) {
                currentLevelIndex = prefs.fontScaleIndex;
                updateScheduleFontSize();
            }

            const hideTeachers = Boolean(prefs.hideTeachers);
            if (toggleTeachers) toggleTeachers.checked = hideTeachers;
            container.classList.toggle("no-teachers", hideTeachers);

            if (selectCellOutlineWidth && prefs.outlineWidth) {
                selectCellOutlineWidth.value = prefs.outlineWidth;
                updateCellOutline();
            }
        } catch (error) {
            console.warn("No se pudieron cargar las preferencias de estilo:", error);
            localStorage.removeItem(STORAGE_KEYS.styles);
        }
    }

    // ==========================================
    // 6. CARGA DE DATOS Y RENDERIZADO
    // ==========================================
    function renderSchedule(claveCurso) {
        if (!claveCurso || !dataSchedules[claveCurso]) {
            container.innerHTML = `<p class="placeholder-text">Seleccioná un curso arriba para ver su horario.</p>`;
            return;
        }

        const yearData = dataSchedules[claveCurso];
        const bannerTitle = formatCourseBannerTitle(claveCurso, yearData.year);

        let html = `
            <div class="schedule-course-banner">${bannerTitle}</div>
            <div class="schedule-header schedule-header-time">HORARIO</div>
            <div class="schedule-header">LUNES</div>
            <div class="schedule-header">MARTES</div>
            <div class="schedule-header">MIÉRCOLES</div>
            <div class="schedule-header">JUEVES</div>
            <div class="schedule-header">VIERNES</div>
        `;

        yearData.rows.forEach((row) => {
            if (row.type === "break") {
                html += `<div class="schedule-break-row">${row.text}</div>`;
            } else {
                html += `
                    <div class="schedule-time">${row.time}</div>
                    ${renderCell(row.monday)}
                    ${renderCell(row.tuesday)}
                    ${renderCell(row.wednesday)}
                    ${renderCell(row.thursday)}
                    ${renderCell(row.friday)}
                `;
            }
        });

        container.innerHTML = html;
    }

    async function loadData() {
        try {
            const answer = await fetch("/data/schedules.json");
            if (!answer.ok) {
                throw new Error(`HTTP ${answer.status}`);
            }

            dataSchedules = await answer.json();

            if (selectYear) {
                selectYear.innerHTML = '<option value="">Seleccioná tu curso...</option>';
                for (const key in dataSchedules) {
                    selectYear.innerHTML += `<option value="${key}">${dataSchedules[key].year}</option>`;
                }
            }

            const urlCourse = getCourseFromURL();
            const savedCourse = localStorage.getItem(STORAGE_KEYS.course);

            let initialCourse = "";
            if (urlCourse && dataSchedules[urlCourse]) {
                initialCourse = urlCourse;
                localStorage.setItem(STORAGE_KEYS.course, urlCourse);
            } else if (savedCourse && dataSchedules[savedCourse]) {
                initialCourse = savedCourse;
                updateCourseURL(savedCourse);
            }

            if (initialCourse && selectYear) {
                selectYear.value = initialCourse;
                renderSchedule(initialCourse);
            }
        } catch (error) {
            console.error("Error al cargar los horarios:", error);
        }
    }

    // ==========================================
    // 7. EVENTOS DE INTERACCIÓN
    // ==========================================
    function bindColorPickers() {
        COLOR_PICKERS_CONFIG.forEach((item) => {
            const input = document.getElementById(item.id);
            const button = document.getElementById(item.buttonId);
            const dropdown = document.getElementById(item.dropdownId);
            if (!input || !button || !dropdown) return;

            button.addEventListener("click", (e) => {
                e.stopPropagation();
                closeAllColorDropdowns(dropdown);
                dropdown.classList.toggle("show");
            });

            dropdown.querySelectorAll(".color-swatch[data-color]").forEach((swatch) => {
                swatch.addEventListener("click", () => {
                    const selectedColor = swatch.getAttribute("data-color");
                    applyColorValue(item.id, selectedColor);
                    dropdown.classList.remove("show");
                    saveScheduleStyles();
                });
            });

            input.addEventListener("input", (e) => {
                applyColorValue(item.id, e.target.value);
                dropdown.classList.remove("show");
                saveScheduleStyles();
            });
        });

        document.addEventListener("click", () => closeAllColorDropdowns());
    }

    function bindEvents() {
        selectYear?.addEventListener("change", (e) => {
            const value = e.target.value;
            if (value) {
                localStorage.setItem(STORAGE_KEYS.course, value);
            } else {
                localStorage.removeItem(STORAGE_KEYS.course);
            }

            updateCourseURL(value);
            renderSchedule(value);

            if (value && dataSchedules[value]) {
                requestAnimationFrame(() => {
                    container.scrollIntoView({ behavior: "smooth", block: "start" });
                });
            }
        });

        selectFont?.addEventListener("change", (e) => {
            container.style.fontFamily = e.target.value;
            saveScheduleStyles();
        });

        toggleTeachers?.addEventListener("change", (e) => {
            container.classList.toggle("no-teachers", e.target.checked);
            saveScheduleStyles();
        });

        buttonDecrease?.addEventListener("click", () => {
            if (currentLevelIndex > 0) {
                currentLevelIndex--;
                updateScheduleFontSize();
                saveScheduleStyles();
            }
        });

        buttonIncrease?.addEventListener("click", () => {
            if (currentLevelIndex < FONT_SCALE_LEVELS.length - 1) {
                currentLevelIndex++;
                updateScheduleFontSize();
                saveScheduleStyles();
            }
        });

        buttonReset?.addEventListener("click", () => {
            currentLevelIndex = DEFAULT_FONT_SCALE_INDEX;
            updateScheduleFontSize();
            saveScheduleStyles();
        });

        selectCellOutlineWidth?.addEventListener("change", () => {
            updateCellOutline();
            saveScheduleStyles();
        });

        selectScheduleTheme?.addEventListener("change", (e) => {
            applyScheduleThemePreset(e.target.value);
            saveScheduleStyles();
        });

        buttonResetStyles?.addEventListener("click", resetScheduleStyles);

        bindColorPickers();
    }

    // ==========================================
    // 8. EXPORTACIÓN (PNG / PDF)
    // ==========================================
    function bindDownload() {
        if (!buttonDownload) return;

        buttonDownload.addEventListener("click", () => {
            if (!selectYear?.value) {
                alert("Por favor, seleccioná un curso antes de descargar.");
                return;
            }

            closeAllColorDropdowns();

            const currentYear = new Date().getFullYear();
            const downloadFormat = document.getElementById("select-format")?.value || "image";

            buttonDownload.textContent = "Generando...";
            buttonDownload.disabled = true;

            html2canvas(container, { scale: 2 })
                .then((canvas) => {
                    const imgData = canvas.toDataURL("image/png");

                    if (downloadFormat === "image") {
                        const enlace = document.createElement("a");
                        enlace.download = `Horario ${selectYear.value} - CE IPET 424 - ${currentYear}.png`;
                        enlace.href = imgData;
                        enlace.click();
                    } else {
                        const { jsPDF } = window.jspdf;
                        const pdf = new jsPDF({
                            orientation: "portrait",
                            unit: "mm",
                            format: "a4",
                        });
                        const pdfWidth = pdf.internal.pageSize.getWidth();
                        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
                        pdf.addImage(imgData, "PNG", 0, 10, pdfWidth, pdfHeight);
                        pdf.save(`Horario ${selectYear.value} - CE IPET 424 - ${currentYear}.pdf`);
                    }
                })
                .catch((error) => {
                    console.error("Error al generar la descarga:", error);
                    alert("Ocurrió un error al generar el archivo.");
                })
                .finally(() => {
                    buttonDownload.textContent = "Descargar";
                    buttonDownload.disabled = false;
                });
        });
    }

    // ==========================================
    // 9. ARRANQUE
    // ==========================================
    bindEvents();
    bindDownload();
    updateScheduleFontSize();
    updateCellOutline();
    loadScheduleStyles();
    loadData();
}

document.addEventListener("DOMContentLoaded", () => {
    initSchedules();
});
