/* ==========================================
    MÓDULO DE CALENDARIO DESCARGABLE
========================================== */
export function initCalendar() {
    const calendarContainer = document.getElementById("calendar-container");
    if (!calendarContainer) return;
    const selectYear = document.getElementById("select-year");
    const selectView = document.getElementById("select-view");
    const selectFont = document.getElementById("select-font");
    const buttonDownload = document.getElementById("button-download-calendar");

    const toggleHighlightHolidays = document.getElementById("toggle-highlight-holidays");
    const toggleHighlightSundays = document.getElementById("toggle-highlight-sundays");
    const toggleHighlightSaturdays = document.getElementById("toggle-highlight-saturdays");

    // NOTA: El botón "Personalizar" (#button-toggle-customize) y el panel
    // ya se manejan automáticamente de forma global en buttons.js,
    // por lo que no hace falta duplicar su listener aquí.
    // Configuración para los 5 selectores de color personalizados con cuadrícula
    const colorPickersConfig = [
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
    ];
    colorPickersConfig.forEach((item) => {
        const input = document.getElementById(item.id);
        const button = document.getElementById(item.buttonId);
        const dropdown = document.getElementById(item.dropdownId);
        if (input && button && dropdown) {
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
                    calendarContainer.style.setProperty(item.cssVar, selectedColor);
                    button.style.backgroundColor = selectedColor;
                    input.value = selectedColor;
                    dropdown.classList.remove("show");
                });
            });
            input.addEventListener("input", (e) => {
                const customColor = e.target.value;
                calendarContainer.style.setProperty(item.cssVar, customColor);
                button.style.backgroundColor = customColor;
                dropdown.classList.remove("show");
            });
        }
    });
    document.addEventListener("click", () => {
        document.querySelectorAll(".color-dropdown").forEach((d) => {
            d.classList.remove("show");
        });
    });

    const monthNames = [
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
    const dayNames = ["L", "M", "X", "J", "V", "S", "D"];

    let holidayDatesSet = new Set();

    function updateHighlightClasses() {
        calendarContainer.classList.toggle("highlight-holidays", Boolean(toggleHighlightHolidays?.checked));
        calendarContainer.classList.toggle("highlight-sundays", Boolean(toggleHighlightSundays?.checked));
        calendarContainer.classList.toggle("highlight-saturdays", Boolean(toggleHighlightSaturdays?.checked));
    }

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

    // Función principal para renderizar el calendario completo
    function renderCalendar() {
        const selectedYear = parseInt(selectYear.value) || 2026;
        const formatoVista = selectView.value;
        const chosenFont = selectFont?.value;

        // Mantener la clase base y actualizar la vista dinámicamente sin borrar clases previas
        calendarContainer.className = `calendar-container calendar-grid-${formatoVista}`;
        updateHighlightClasses();
        calendarContainer.innerHTML = "";

        // Generar los 12 meses
        for (let month = 0; month < 12; month++) {
            const monthDiv = document.createElement("div");
            monthDiv.className = "month-card";
            // Título del Mes (toma el color directamente de la clase CSS conectada a la variable)
            const monthTitle = document.createElement("h3");
            monthTitle.className = "month-title";
            monthTitle.textContent = `${monthNames[month]} ${selectedYear}`;
            monthDiv.appendChild(monthTitle);
            // Grilla de días de la semana
            const daysGrid = document.createElement("div");
            daysGrid.className = "grid-month-days";
            dayNames.forEach((day) => {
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
                const dayOfWeek = new Date(selectedYear, month, day).getDay(); // 0 = Domingo, 6 = Sábado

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

        if (chosenFont) {
            calendarContainer.style.fontFamily = chosenFont;
            const cards = calendarContainer.querySelectorAll(".month-card, .month-title, .header-day, .cell-day");
            cards.forEach((el) => {
                el.style.fontFamily = chosenFont;
            });
        }
    }

    // Eventos para actualizar en tiempo real
    selectYear.addEventListener("change", renderCalendar);
    selectView.addEventListener("change", renderCalendar);
    toggleHighlightHolidays?.addEventListener("change", updateHighlightClasses);
    toggleHighlightSundays?.addEventListener("change", updateHighlightClasses);
    toggleHighlightSaturdays?.addEventListener("change", updateHighlightClasses);

    // Evento para cambiar la tipografía en todo el calendario
    selectFont.addEventListener("change", (e) => {
        const chosenFont = e.target.value;
        calendarContainer.style.fontFamily = chosenFont;
        // Forzamos la tipografía a todas las tarjetas y textos hijos creados dinámicamente
        const cards = calendarContainer.querySelectorAll(".month-card, .month-title, .header-day, .cell-day");
        cards.forEach((el) => {
            el.style.fontFamily = chosenFont;
        });
    });
    // ==========================================
    // CONTROL DE TAMAÑO DE TEXTO ESPECÍFICO DEL CALENDARIO
    // ==========================================
    const LEVELS = [80, 85, 90, 95, 100, 105, 110, 115, 120, 125, 130, 135, 140]; // Porcentajes de escala
    let currentLevelIndex = 4; // Por defecto 100% (índice 4)
    const buttonDecrease = document.getElementById("controls-button-font-decrease");
    const buttonIncrease = document.getElementById("controls-button-font-increase");
    const buttonReset = document.getElementById("controls-button-font-reset");
    const indicator = document.getElementById("controls-font-size-indicator");
    function updateCalendarFontSize() {
        const scalePercent = LEVELS[currentLevelIndex];
        // Aplicamos una variable CSS local al contenedor del calendario para escalar las fuentes
        calendarContainer.style.setProperty("--calendar-font-scale", `${scalePercent}%`);
        if (indicator) indicator.textContent = `${scalePercent}%`;
        if (buttonDecrease) buttonDecrease.disabled = currentLevelIndex === 0;
        if (buttonIncrease) buttonIncrease.disabled = currentLevelIndex === LEVELS.length - 1;
    }
    if (buttonDecrease) {
        buttonDecrease.addEventListener("click", () => {
            if (currentLevelIndex > 0) {
                currentLevelIndex--;
                updateCalendarFontSize();
            }
        });
    }
    if (buttonIncrease) {
        buttonIncrease.addEventListener("click", () => {
            if (currentLevelIndex < LEVELS.length - 1) {
                currentLevelIndex++;
                updateCalendarFontSize();
            }
        });
    }
    if (buttonReset) {
        buttonReset.addEventListener("click", () => {
            currentLevelIndex = 4;
            updateCalendarFontSize();
        });
    }
    // ==========================================
    // BORDE INTERNO DE CELDAS (OUTLINE)
    // ==========================================
    const selectCellOutlineWidth = document.getElementById("select-cell-outline-width");
    const colorCellOutline = document.getElementById("color-cell-outline");
    function updateCellOutline() {
        calendarContainer.classList.remove("cell-outline-thin", "cell-outline-thick");
        const mode = selectCellOutlineWidth?.value || "none";
        if (mode === "thin") {
            calendarContainer.classList.add("cell-outline-thin");
        } else if (mode === "thick") {
            calendarContainer.classList.add("cell-outline-thick");
        }
    }
    if (selectCellOutlineWidth) {
        selectCellOutlineWidth.addEventListener("change", updateCellOutline);
    }
    if (colorCellOutline) {
        colorCellOutline.addEventListener("input", (e) => {
            calendarContainer.style.setProperty("--cell-outline-color", e.target.value);
        });
    }
    // Función de descarga dual (PDF multipágina o Imagen)
    buttonDownload.addEventListener("click", async () => {
        const downloadFormat = document.getElementById("select-format").value;
        const formatoVista = selectView.value; // "12-hojas" o "1-hoja"
        buttonDownload.textContent = "Generando...";
        buttonDownload.disabled = true;
        try {
            if (downloadFormat === "image") {
                // OPCIÓN A: DESCARGAR COMO IMAGEN PNG
                const canvas = await html2canvas(calendarContainer, { scale: 2 });
                const imgData = canvas.toDataURL("image/png");
                const enlace = document.createElement("a");
                enlace.download = `Calendario Anual ${selectYear.value} - CE IPET 424.png`;
                enlace.href = imgData;
                enlace.click();
            } else {
                // OPCIÓN B: DESCARGAR COMO PDF CON jspdf
                const { jsPDF } = window.jspdf;
                if (formatoVista === "12-hojas") {
                    // --- MODO MULTIPÁGINA: 1 PÁGINA A4 POR MES (12 PÁGINAS) ---
                    const monthCards = calendarContainer.querySelectorAll(".month-card");
                    // Creamos el PDF en formato A4 Horizontal (Landscape)
                    const pdf = new jsPDF({
                        orientation: "landscape",
                        unit: "mm",
                        format: "a4",
                    });
                    const pdfWidth = pdf.internal.pageSize.getWidth();
                    const pdfHeight = pdf.internal.pageSize.getHeight();
                    for (let i = 0; i < monthCards.length; i++) {
                        const card = monthCards[i];
                        // Capturamos cada tarjeta de mes individualmente
                        const canvas = await html2canvas(card, { scale: 2 });
                        const imgData = canvas.toDataURL("image/png");
                        // Calculamos dimensiones para centrar el mes en la página A4 con margen
                        const imgWidth = pdfWidth - 20; // 10mm de margen a cada lado
                        const imgHeight = (canvas.height * imgWidth) / canvas.width;
                        const yPosition = (pdfHeight - imgHeight) / 2; // Centrado vertical
                        // Si no es la primera página (Enero), agregamos una nueva hoja al PDF
                        if (i > 0) {
                            pdf.addPage();
                        }
                        // Dibujamos la imagen del mes centreada
                        pdf.addImage(imgData, "PNG", 10, Math.max(yPosition, 10), imgWidth, imgHeight);
                    }
                    pdf.save(`Calendario Mensual ${selectYear.value} - CE IPET 424.pdf`);
                } else {
                    // --- MODO 1 HOJA: TODO EL AÑO EN UNA SOLA PÁGINA A4 VERTICAL ---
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
    // Renderizado inicial y carga de feriados
    renderCalendar();
    loadHolidays();
    // ==========================================
    // RESTABLECER ESTILOS POR DEFECTO
    // ==========================================
    const buttonResetStyles = document.getElementById("button-reset-styles");
    const defaultCalendarColors = {
        "color-title": { cssVar: "--title-color", value: "#2b6cb0", buttonId: "button-color-title" },
        "color-dayheader": { cssVar: "--dayheader-color", value: "#010f8f", buttonId: "button-color-dayheader" },
        "color-cell": { cssVar: "--cell-bg", value: "#eeeeee", buttonId: "button-color-cell" },
        "color-monthbg": { cssVar: "--monthbg-color", value: "#ffffff", buttonId: "button-color-monthbg" },
        "color-calendarbg": { cssVar: "--calendar-bg", value: "transparent", buttonId: "button-color-calendarbg" },
    };
    if (buttonResetStyles) {
        buttonResetStyles.addEventListener("click", () => {
            // 1. Restaurar los 5 colores a sus valores iniciales
            Object.entries(defaultCalendarColors).forEach(([inputId, cfg]) => {
                const input = document.getElementById(inputId);
                const btn = document.getElementById(cfg.buttonId);
                calendarContainer.style.setProperty(cfg.cssVar, cfg.value);
                if (input && cfg.value !== "transparent") {
                    input.value = cfg.value;
                }
                if (btn) {
                    btn.style.backgroundColor = cfg.value;
                }
            });
            // 2. Restaurar tipografía en el selector, contenedor e hijos
            if (selectFont) {
                selectFont.value = "Nunito";
            }
            calendarContainer.style.fontFamily = "Nunito";
            const cards = calendarContainer.querySelectorAll(".month-card, .month-title, .header-day, .cell-day");
            cards.forEach((el) => {
                el.style.fontFamily = "Nunito";
            });
            // 3. Restaurar tamaño de texto (100% -> índice 4 en LEVELS)
            currentLevelIndex = 4;
            updateCalendarFontSize();
            // 4. Restaurar borde interno y resaltado de días
            if (selectCellOutlineWidth) selectCellOutlineWidth.value = "none";
            updateCellOutline();
            if (colorCellOutline) colorCellOutline.value = "#000745";
            calendarContainer.style.setProperty("--cell-outline-color", "#000745");

            if (toggleHighlightHolidays) toggleHighlightHolidays.checked = false;
            if (toggleHighlightSundays) toggleHighlightSundays.checked = false;
            if (toggleHighlightSaturdays) toggleHighlightSaturdays.checked = false;
            updateHighlightClasses();
        });
    }
}

// EJECUCIÓN AUTOMÁTICA AL CARGAR LA PÁGINA
document.addEventListener("DOMContentLoaded", () => {
    initCalendar();
});
