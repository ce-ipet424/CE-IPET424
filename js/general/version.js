/* ==========================================
    NÚMERO DE VERSIÓN DESDE JSON
========================================== */
let cachedVersion = null;

export async function getVersion({ forceRefresh = false } = {}) {
    if (cachedVersion && !forceRefresh) return cachedVersion;
    const url = forceRefresh ? `/data/version.json?t=${Date.now()}` : "/data/version.json";
    const response = await fetch(url, {
        cache: forceRefresh ? "no-store" : "default",
    });
    if (!response.ok) throw new Error("No se pudo cargar version.json");
    const data = await response.json();
    if (!forceRefresh) cachedVersion = data;
    return data;
}

export async function initVersion() {
    const targets = document.querySelectorAll("[data-version]");
    if (!targets.length) return;
    try {
        const data = await getVersion();
        targets.forEach((el) => {
            const value = data[el.dataset.version];
            if (value) el.textContent = value;
        });
    } catch {
        // Si falla la carga, queda el texto de respaldo del HTML
    }
}
