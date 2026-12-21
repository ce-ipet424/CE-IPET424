/* ==========================================
    WIDGETS
========================================== */

/* ==========================================
    WIDGET DE PROXIMO FERIADO
========================================== */
export async function initHolidaysWidget() {
    const container = document.getElementById("widget-holidays-content");
    try {
        // Cargar el JSON de feriados
        const response = await fetch("/data/holidays.json");
        if (!response.ok) throw new Error("No se pudo cargar holidays.json");
        const holidays = (await response.json()).items;
        const today = new Date();
        today.setHours(0, 0, 0, 0); // Limpiar horas para comparación limpia
        // Mapear y procesar fechas
        let futureHolidays = holidays
            .map((holiday) => {
                const [year, month, day] = holiday.fecha.split("-");
                // Crear objeto fecha nativo
                const holidayDate = new Date(Number(year), Number(month) - 1, Number(day));
                return { ...holiday, holidayObj: holidayDate };
            })
            .filter((holiday) => holiday.holidayObj >= today);
        // Ordenar de menor a mayor por la fecha más cercana
        futureHolidays.sort((a, b) => a.holidayObj - b.holidayObj);
        // Si no se encuentran feriados para el año en curso, notificar en el widget
        if (futureHolidays.length === 0) {
            container.innerHTML = `<p class="no-holidays">No hay más feriados programados para este año.</p>`;
            return;
        }
        const nextHoliday = futureHolidays[0];
        // Cálculo de días faltantes
        const timeDifference = nextHoliday.holidayObj - today;
        const remainingDays = Math.ceil(timeDifference / (1000 * 60 * 60 * 24));
        let remainingText = "";
        if (remainingDays === 0) {
            remainingText = "¡Es hoy!";
        } else if (remainingDays === 1) {
            remainingText = "Falta 1 día";
        } else {
            remainingText = `Faltan ${remainingDays} días`;
        }
        // Formato legible de fecha en español (ej: Viernes, 1 de Enero)
        const dateOptions = { weekday: "long", day: "numeric", month: "long" };
        let formattedDate = nextHoliday.holidayObj.toLocaleDateString("es-AR", dateOptions);
        // Capitalizar la primera letra del día
        formattedDate = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);
        // Renderizar el contenido final
        container.innerHTML = `
            <div class="widget-holiday-info">
                <span class="widget-holiday-badge ${nextHoliday.tipo}">${nextHoliday.tipo.toUpperCase()}</span>
                <h4 class="widget-holiday-title">${nextHoliday.nombre}</h4>
                <p class="widget-holiday-date">${formattedDate}</p>
                <span class="widget-holiday-countdown">${remainingText}</span>
            </div>
        `;
    } catch (error) {
        console.error("Error al cargar el widget de feriados:", error);
        container.innerHTML = `<p class="error">No se pudo cargar el próximo feriado.</p>`;
    }
}

/* ==========================================
    WIDGET DE EFEMÉRIDES (DÍA DE...)
========================================== */
export async function initDaysWidget() {
    const dayTitleContainer = document.getElementById("widget-day-title");
    const dayTextContainer = document.getElementById("widget-day-text");
    if (!dayTextContainer) return;
    try {
        const response = await fetch("/data/days.json");
        if (!response.ok) throw new Error("No se pudo cargar days.json");
        const { items: daysList } = await response.json();
        if (!daysList || daysList.length === 0) {
            if (dayTitleContainer) dayTitleContainer.textContent = "Sin efemérides";
            dayTextContainer.textContent = "No hay registros disponibles para hoy.";
            return;
        }
        // Obtener mes y día actual en formato MM-DD (ej: "11-05")
        const now = new Date();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");
        const todayString = `${month}-${day}`;
        // Buscar si hay una efeméride para hoy
        const todayEvent = daysList.find((item) => item.fecha === todayString);
        if (todayEvent) {
            if (dayTitleContainer) dayTitleContainer.textContent = todayEvent.titulo;
            dayTextContainer.textContent = todayEvent.descripcion;
        } else {
            if (dayTitleContainer) dayTitleContainer.textContent = "Jornada habitual";
            dayTextContainer.textContent = "Sin efemérides destacadas.";
        }
    } catch (error) {
        console.error("Error al cargar el widget de efemérides:", error);
        if (dayTitleContainer) dayTitleContainer.textContent = "Aviso";
        dayTextContainer.textContent = "Efemérides no disponibles temporalmente.";
    }
}

/* ==========================================
    WIDGET DE FRASE DIARIA
========================================== */
export async function initDailyQuoteWidget() {
    const quoteTextContainer = document.getElementById("widget-quote-text");
    const quoteAuthorContainer = document.getElementById("widget-quote-author");
    if (!quoteTextContainer) return;
    try {
        const response = await fetch("/data/quotes.json");
        if (!response.ok) throw new Error("Failed to load quotes.json");
        const { items: quotesList } = await response.json();
        if (!quotesList || quotesList.length === 0) {
            quoteTextContainer.textContent = "No quotes available at the moment.";
            return;
        }
        // Calculate the current day of the year (0 - 365)
        const currentDate = new Date();
        const startOfYear = new Date(currentDate.getFullYear(), 0, 0);
        const timeDifference = currentDate - startOfYear;
        const oneDayInMs = 1000 * 60 * 60 * 24;
        const dayOfYear = Math.floor(timeDifference / oneDayInMs);
        // Select a quote deterministically based on today's date
        const selectedIndex = dayOfYear % quotesList.length;
        const dailyQuote = quotesList[selectedIndex];
        // Render to DOM
        quoteTextContainer.textContent = `"${dailyQuote.quote}"`;
        if (quoteAuthorContainer) {
            quoteAuthorContainer.textContent = dailyQuote.author ? `— ${dailyQuote.author}` : "";
        }
    } catch (error) {
        console.error("Error loading the daily quote:", error);
        quoteTextContainer.textContent = "Today's effort is tomorrow's success.";
    }
}

/* ==========================================
    WIDGETS DE DATOS CURIOSOS
========================================== */
let factsList = [];
let lastIndex = -1;
let copyTimeoutId = null;
/* Carga el archivo JSON con los datos curiosos */
export async function initFactsWidget() {
    const factText = document.getElementById("widget-fact-text");
    const rerollButton = document.getElementById("button-reroll-fact");
    const copyButton = document.getElementById("button-copy-fact");
    if (!factText || !rerollButton) return;
    try {
        const response = await fetch("/data/facts.json");
        if (!response.ok) throw new Error("No se pudo cargar facts.json");
        factsList = (await response.json()).items;
        if (factsList.length > 0) {
            displayRandomFact();
            // Evento para el botón de Reroll
            rerollButton.addEventListener("click", () => {
                displayRandomFact();
            });
        } else {
            factText.textContent = "No hay datos curiosos disponibles por el momento.";
        }
    } catch (error) {
        console.error("Error al inicializar el widget de datos:", error);
        factText.textContent = "No se pudieron cargar los datos curiosos.";
    }
    // Evento para copiar el dato actual
    if (copyButton) {
        copyButton.addEventListener("click", async () => {
            const textToCopy = (factText.textContent || "").trim();
            if (!textToCopy || textToCopy === "Cargando dato curioso...") return;
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(textToCopy);
                } else {
                    const tempArea = document.createElement("textarea");
                    tempArea.value = textToCopy;
                    tempArea.setAttribute("readonly", "");
                    tempArea.style.position = "fixed";
                    tempArea.style.opacity = "0";
                    document.body.appendChild(tempArea);
                    tempArea.select();
                    document.execCommand("copy");
                    document.body.removeChild(tempArea);
                }
                const originalText = copyButton.dataset.originalText || copyButton.textContent.trim();
                copyButton.dataset.originalText = originalText;
                copyButton.textContent = "¡Copiado!";
                if (copyTimeoutId) clearTimeout(copyTimeoutId);
                copyTimeoutId = setTimeout(() => {
                    copyButton.textContent = originalText;
                }, 1800);
            } catch (error) {
                console.warn("No se pudo copiar el dato:", error);
            }
        });
    }
}

/* Selecciona y muestra un dato aleatorio garantizando que no sea el mismo que el anterior */
function displayRandomFact() {
    const factText = document.getElementById("widget-fact-text");
    if (!factText || factsList.length === 0) return;

    let newIndex;
    // Si hay más de 1 dato, evitamos repetir el dato actual de forma consecutiva
    if (factsList.length > 1) {
        do {
            newIndex = Math.floor(Math.random() * factsList.length);
        } while (newIndex === lastIndex);
    } else {
        newIndex = 0;
    }
    lastIndex = newIndex;
    const currentFact = factsList[newIndex];
    const categoryLabel =
        typeof currentFact === "string" ? "Dato" : currentFact.categoria || currentFact.category || "Dato";
    const factContent = typeof currentFact === "string" ? currentFact : currentFact.dato || currentFact.fact || "";
    const factBadge = document.getElementById("widget-fact-badge");
    if (factBadge) {
        factBadge.textContent = categoryLabel;
    }
    // Pequeña animación de transición al cambiar el texto
    factText.classList.add("fade-out");
    setTimeout(() => {
        factText.textContent = factContent;
        factText.classList.remove("fade-out");
    }, 150);
}

/* ==========================================
    WIDGET DE HORA, FECHA Y CLIMA
========================================== */
export function initWeatherDateTimeWidget() {
    const timeElement = document.getElementById("widget-weather-time");
    const dateElement = document.getElementById("widget-weather-date");
    if (!timeElement || !dateElement) return;
    function updateDateTime() {
        const now = new Date();
        // 1. Formato de Hora con segundos (Ej: 15:16:55)
        const hours = String(now.getHours()).padStart(2, "0");
        const minutes = String(now.getMinutes()).padStart(2, "0");
        const seconds = String(now.getSeconds()).padStart(2, "0");
        timeElement.textContent = `${hours}:${minutes}:${seconds}`;
        // 2. Formato de Fecha (Ej: Miércoles 12 de octubre de 2026)
        const options = { weekday: "long", day: "numeric", month: "long", year: "numeric" };
        let formattedDate = now.toLocaleDateString("es-AR", options);
        // Capitalizar la primera letra
        formattedDate = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);
        dateElement.textContent = formattedDate;
    }
    // Ejecutar al instante y luego actualizar cada 1 segundo (1000ms)
    updateDateTime();
    setInterval(updateDateTime, 1000);
}

/* ==========================================
    WIDGET DE VISTAS (DIARIAS, MENSUALES, ANUALES)
========================================== */
export function initViewsWidget() {
    const dailyEl = document.getElementById("widget-views-daily");
    const monthlyEl = document.getElementById("widget-views-monthly");
    const annualEl = document.getElementById("widget-views-annual");
    const totalEl = document.getElementById("widget-views-total");
    if (!totalEl) return;
    const storageKey = "ce_ipet424_advanced_views";
    const now = new Date();
    // Obtener fecha actual en formatos clave
    const currentDay = now.toISOString().split("T")[0] || now.toLocaleDateString("en-CA"); // Formato YYYY-MM-DD
    const currentMonth = currentDay.substring(0, 7); // Formato YYYY-MM
    const currentYear = String(now.getFullYear()); // Formato YYYY
    // Recuperar estadísticas guardadas o inicializarlas desde 0 / 1
    let stats = JSON.parse(localStorage.getItem(storageKey));
    if (!stats) {
        stats = {
            daily: { date: currentDay, count: 1 },
            monthly: { month: currentMonth, count: 1 },
            annual: { year: currentYear, count: 1 },
            total: 1,
        };
    } else {
        // Incrementar el total histórico general
        stats.total = Number(stats.total) + 1;
        // Control Diario: Si cambió el día, se reinicia a 1; sino, suma 1
        if (stats.daily.date === currentDay) {
            stats.daily.count += 1;
        } else {
            stats.daily = { date: currentDay, count: 1 };
        }
        // Control Mensual: Si cambió el mes, se reinicia a 1; sino, suma 1
        if (stats.monthly.month === currentMonth) {
            stats.monthly.count += 1;
        } else {
            stats.monthly = { month: currentMonth, count: 1 };
        }
        // Control Anual: Si cambió el año, se reinicia a 1; sino, suma 1
        if (stats.annual.year === currentYear) {
            stats.annual.count += 1;
        } else {
            stats.annual = { year: currentYear, count: 1 };
        }
    }
    // Guardar el objeto actualizado en el navegador
    localStorage.setItem(storageKey, JSON.stringify(stats));
    // Renderizar los valores formateados en el DOM
    if (dailyEl) dailyEl.textContent = stats.daily.count.toLocaleString("es-AR");
    if (monthlyEl) monthlyEl.textContent = stats.monthly.count.toLocaleString("es-AR");
    if (annualEl) annualEl.textContent = stats.annual.count.toLocaleString("es-AR");
    if (totalEl) totalEl.textContent = stats.total.toLocaleString("es-AR");
}

export async function getVillaDoloresWeather() {
    const lat = -31.9458;
    const lon = -65.1883;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
    try {
        const res = await fetch(url);
        const data = await res.json();
        const temp = Math.round(data.current_weather.temperature);
        const code = data.current_weather.weathercode;
        const tempEl = document.getElementById("widget-weather-temp");
        const iconEl = document.getElementById("widget-weather-icon");
        if (tempEl) tempEl.textContent = `${temp}°C`;
        if (iconEl) iconEl.textContent = getWeatherIcon(code);
    } catch (error) {
        console.warn("No se pudo cargar el clima", error);
    }
    function getWeatherIcon(code) {
        if (code === 0) return "☀️";
        if (code >= 1 && code <= 3) return "⛅";
        if (code >= 51 && code <= 67) return "🌧️";
        if (code >= 95) return "⛈️";
        return "☁️";
    }
}

export function initWidgets() {
    initHolidaysWidget();
    initDaysWidget();
    initDailyQuoteWidget();
    initFactsWidget();
    initWeatherDateTimeWidget();
    initViewsWidget();
    getVillaDoloresWeather();
}
