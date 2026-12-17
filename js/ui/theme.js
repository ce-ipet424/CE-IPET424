/* ==========================================
    SISTEMA GLOBAL DE TEMAS Y MODOS VISUALES
========================================== */
const THEMES = {
    light: {
        class: "",
        favicon: "/assets/img/favicons/light.png",
        themeColor: "#0088FF",
        buttonText: "Modo Oscuro",
    },
    dark: {
        class: "dark-mode",
        favicon: "/assets/img/favicons/dark.png",
        themeColor: "#000423",
        buttonText: "Modo Claro",
    },
    "high-contrast": {
        class: "high-contrast-mode",
        favicon: "/assets/img/favicons/dark.png",
        themeColor: "#000000",
        buttonText: "Modo Alto Contraste",
    },
    code: {
        class: "code-mode",
        favicon: "/assets/img/favicons/dark.png",
        themeColor: "#0a0a0a",
        buttonText: "Modo Código",
    },
    colorblind: {
        class: "colorblind-mode",
        favicon: "/assets/img/favicons/light.png",
        themeColor: "#0b131e",
        buttonText: "Modo Daltónico",
    },
    mistery: {
        class: "mistery-mode",
        favicon: "/assets/img/favicons/dark.png",
        themeColor: "#120d1a",
        buttonText: "Modo Misterio",
    },
    holidays: {
        class: "holidays-mode",
        favicon: "/assets/img/favicons/light.png",
        themeColor: "#120606",
        buttonText: "Modo Navidad",
    },
    summer: {
        class: "summer-mode",
        favicon: "/assets/img/favicons/light.png",
        themeColor: "#004e7c",
        buttonText: "Modo Verano",
    },
    pink: {
        class: "pink-mode",
        favicon: "/assets/img/favicons/light.png",
        themeColor: "#0088FF",
        buttonText: "Modo Rosa",
    },
    arg: {
        class: "arg-mode",
        favicon: "/assets/img/favicons/light.png",
        themeColor: "#0088FF",
        buttonText: "Modo Argentina",
    },
};

export function initTheme() {
    function updateFavicon(themeKey) {
        const favicon = document.getElementById("favicon");
        if (favicon && THEMES[themeKey]) {
            favicon.href = THEMES[themeKey].favicon;
        }
    }
    function updateMetaThemeColor(themeKey) {
        const metaTheme = document.getElementById("theme-color");
        if (!metaTheme) return;
        const themeColor = THEMES[themeKey]?.themeColor;
        if (themeColor) {
            metaTheme.setAttribute("content", themeColor);
        }
    }
    const DARK_VARIANT_THEMES = new Set(["dark", "high-contrast", "code"]);
    const FULL_LOGO_THEMES = new Set(["dark", "mistery", "holidays", "summer", "pink", "arg"]);

    function updateLogos(themeKey) {
        const logoHeader = document.getElementById("header-logo-centro");
        const logoFooter = document.getElementById("footer-logo");
        const normalizedTheme = DARK_VARIANT_THEMES.has(themeKey) ? "dark" : themeKey;
        const footerVariant = FULL_LOGO_THEMES.has(normalizedTheme) ? normalizedTheme : "light";
        if (logoHeader) {
            if (normalizedTheme === "dark") {
                logoHeader.src = "/assets/img/logos/ce/dark.png";
            } else if (normalizedTheme === "mistery") {
                logoHeader.src = "/assets/img/logos/ce/mistery.png";
            } else if (normalizedTheme === "holidays") {
                logoHeader.src = "/assets/img/logos/ce/holidays.png";
            } else if (normalizedTheme === "summer") {
                logoHeader.src = "/assets/img/logos/ce/summer.png";
            } else if (normalizedTheme === "pink") {
                logoHeader.src = "/assets/img/logos/ce/pink.png";
            } else if (normalizedTheme === "arg") {
                logoHeader.src = "/assets/img/logos/ce/arg.png";
            } else {
                logoHeader.src = "/assets/img/logos/ce/light.png";
            }
        }
        if (logoFooter) {
            logoFooter.src = `/assets/img/logos/full/${footerVariant}.png`;
        }
    }
    function getMascotSuffix(themeKey) {
        if (themeKey === "dark" || themeKey === "high-contrast" || themeKey === "code") {
            return "-dark";
        }
        if (themeKey === "pink") {
            return "-pink";
        }
        if (themeKey === "holidays") {
            return "-holidays";
        }
        if (themeKey === "arg") {
            // Elige aleatoriamente entre arg1 y arg2 cada vez que se aplica el tema
            return Math.random() < 0.5 ? "-arg1" : "-arg2";
        }
        return "";
    }
    function updateMascots(themeKey) {
        const suffix = getMascotSuffix(themeKey);
        const mascotImages = document.querySelectorAll('img[src*="/assets/img/mascot/"]');
        mascotImages.forEach((img) => {
            const currentSrc = img.getAttribute("src");
            // Extrae el nombre base (happy, hello, normal, wow) quitando cualquier sufijo previo
            const match = currentSrc.match(/assets\/img\/mascot\/(happy|hello|normal|wow)(?:-[a-z0-9]+)?\.svg$/i);
            if (match) {
                const baseName = match[1];
                img.src = `assets/img/mascot/${baseName}${suffix}.svg`;
            }
        });
    }
    function getActiveThemeFromDOM() {
        const body = document.body;
        if (body.classList.contains("dark-mode")) return "dark";
        if (body.classList.contains("high-contrast-mode")) return "high-contrast";
        if (body.classList.contains("code-mode")) return "code";
        if (body.classList.contains("colorblind-mode")) return "colorblind";
        if (body.classList.contains("mistery-mode")) return "mistery";
        if (body.classList.contains("holidays-mode")) return "holidays";
        if (body.classList.contains("summer-mode")) return "summer";
        if (body.classList.contains("pink-mode")) return "pink";
        if (body.classList.contains("arg-mode")) return "arg";
        return "light";
    }
    function applyTheme(themeKey) {
        const body = document.body;
        const html = document.documentElement;
        body.classList.remove(
            "dark-mode",
            "high-contrast-mode",
            "code-mode",
            "colorblind-mode",
            "mistery-mode",
            "holidays-mode",
            "summer-mode",
            "pink-mode",
            "arg-mode",
        );
        html.classList.remove("grayscale-mode");
        if (THEMES[themeKey] && THEMES[themeKey].class) {
            body.classList.add(THEMES[themeKey].class);
            if (themeKey === "grayscale") {
                html.classList.add("grayscale-mode");
            }
        }
        localStorage.setItem("activeTheme", themeKey);
        updateFavicon(themeKey);
        updateLogos(themeKey);
        updateMascots(themeKey);
        updateMetaThemeColor(themeKey);
        syncUIButtons();
    }
    function setRestMode(enabled) {
        const html = document.documentElement;
        html.classList.toggle("rest-mode", enabled);
        localStorage.setItem("restMode", enabled ? "activado" : "desactivado");
        const buttonRestMode = document.getElementById("button-rest");
        if (buttonRestMode) {
            buttonRestMode.textContent = enabled ? "Modo descanso: sí" : "Modo descanso: no";
        }
        const pdfButtonRest = document.getElementById("pdf-reader-button-rest");
        if (pdfButtonRest) {
            pdfButtonRest.textContent = enabled ? "Modo descanso: sí" : "Modo descanso: no";
        }
    }
    function setGrayscaleMode(enabled) {
        const html = document.documentElement;
        html.classList.toggle("grayscale-mode", enabled);
        localStorage.setItem("grayscaleMode", enabled ? "activado" : "desactivado");
        const buttonGrayscale = document.getElementById("button-theme-grayscale");
        if (buttonGrayscale) {
            buttonGrayscale.textContent = enabled ? "Escala de grises: sí" : "Escala de grises: no";
        }
    }
    function syncUIButtons() {
        const currentTheme = getActiveThemeFromDOM();
        const buttonDark = document.getElementById("button-theme-dark");
        if (buttonDark) {
            buttonDark.textContent = currentTheme === "light" ? "Modo oscuro" : "Modo claro";
        }
        const buttonHighContrast = document.getElementById("button-theme-high-contrast");
        if (buttonHighContrast) {
            buttonHighContrast.textContent = currentTheme === "light" ? "Alto contraste" : "Modo claro";
        }
        const buttonCode = document.getElementById("button-theme-code");
        if (buttonCode) {
            buttonCode.textContent = currentTheme === "light" ? "Modo código" : "Modo claro";
        }
        const buttonRest = document.getElementById("button-rest");
        if (buttonRest) {
            const isRestActive = document.documentElement.classList.contains("rest-mode");
            buttonRest.textContent = isRestActive ? "Modo descanso: sí" : "Modo descanso: no";
        }
        const pdfButtonRest = document.getElementById("pdf-reader-button-rest");
        if (pdfButtonRest) {
            const isRestActive = document.documentElement.classList.contains("rest-mode");
            pdfButtonRest.textContent = isRestActive ? "Modo descanso: sí" : "Modo descanso: no";
        }
    }
    function getCurrentTheme() {
        const seasonalTheme = getSeasonalTheme();
        const lastSeason = localStorage.getItem("lastActiveSeason");
        if (seasonalTheme && THEMES[seasonalTheme]) {
            // Si es una NUEVA estación que acaba de empezar (cambió la fecha/temporada respecto a la última registrada)
            if (seasonalTheme !== lastSeason) {
                localStorage.setItem("lastActiveSeason", seasonalTheme);
                localStorage.removeItem("activeTheme");
                return seasonalTheme;
            }
            // Si ya estamos dentro de la misma estación, permitimos que la elección manual del usuario tenga prioridad
            const savedTheme = localStorage.getItem("activeTheme");
            if (savedTheme && THEMES[savedTheme]) {
                return savedTheme;
            }
            return seasonalTheme;
        }
        // Si ya pasó la fecha estacional, limpiamos el registro de estación
        localStorage.removeItem("lastActiveSeason");
        // Elección manual normal fuera de fechas estacionales
        const savedTheme = localStorage.getItem("activeTheme");
        if (savedTheme && THEMES[savedTheme]) {
            return savedTheme;
        }
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        return prefersDark ? "dark" : "light";
    }
    function getSeasonalTheme() {
        const now = new Date();
        const month = now.getMonth() + 1;
        const day = now.getDate();
        if ((month === 1 && day >= 7) || (month === 2 && day <= 20)) {
            return "summer";
        }
        if (
            (month === 5 && day >= 18 && day <= 26) ||
            (month === 6 && day >= 16 && day <= 21) ||
            (month === 7 && day >= 7 && day <= 10)
        ) {
            return "arg";
        }
        if (month === 10 && day >= 1 && day <= 26) {
            return "pink";
        }
        if ((month === 10 && day >= 27) || (month === 11 && day <= 2)) {
            return "mistery";
        }
        if ((month === 12 && day >= 8) || (month === 1 && day <= 6)) {
            return "holidays";
        }
        return null;
    }
    // 1. CARGA INICIAL
    const initialTheme = getCurrentTheme();
    applyTheme(initialTheme);
    if (localStorage.getItem("restMode") === "activado") {
        setRestMode(true);
    }
    if (localStorage.getItem("grayscaleMode") === "activado") {
        setGrayscaleMode(true);
    }
    // 2. DELEGACIÓN DE EVENTOS DE CLIC (BOTONES)
    document.addEventListener("click", (e) => {
        if (e.target.closest("#button-theme-dark")) {
            const currentTheme = getActiveThemeFromDOM();
            const nextTheme = currentTheme === "light" ? "dark" : "light";
            applyTheme(nextTheme);
        } else if (e.target.closest("#button-rest") || e.target.closest("#pdf-reader-button-rest")) {
            const isRestActive = document.documentElement.classList.contains("rest-mode");
            setRestMode(!isRestActive);
        } else if (e.target.closest("#button-theme-grayscale")) {
            const isGrayscaleActive = document.documentElement.classList.contains("grayscale-mode");
            setGrayscaleMode(!isGrayscaleActive);
        } else if (e.target.closest("[data-set-theme]")) {
            const themeButton = e.target.closest("[data-set-theme]");
            const targetTheme = themeButton.dataset.setTheme;
            const currentTheme = getActiveThemeFromDOM();
            if (currentTheme === targetTheme) {
                applyTheme("light");
            } else if (THEMES[targetTheme]) {
                applyTheme(targetTheme);
            }
        }
    });
    // 3. MUTATION OBSERVER (Para botones cargados por fetch en el Aside)
    const observer = new MutationObserver(() => {
        const buttonDark = document.getElementById("button-theme-dark");
        if (buttonDark) {
            syncUIButtons();
            updateMascots(getActiveThemeFromDOM());
            observer.disconnect(); // Detiene el observador inmediatamente
        }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    // 4. ESCUCHAR CAMBIOS EN EL SISTEMA OPERATIVO
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
        if (localStorage.getItem("activeTheme") === null) {
            applyTheme(e.matches ? "dark" : "light");
        }
    });
}
