/* ==========================================
    EASTER EGG: KONAMI CODE
========================================== */
export function initKonami() {
    const konamiCode = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "6", "7"];
    let konamiIndex = 0;
    document.addEventListener("keydown", (e) => {
        if (e.key.toLowerCase() === konamiCode[konamiIndex].toLowerCase()) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                alert("🚀 ¡Descubriste el modo desarrollador del CE IPET 424!");
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });
}
