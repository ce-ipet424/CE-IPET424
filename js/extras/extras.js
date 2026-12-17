/* ==========================================
    EASTER EGGS: IMPORTACIÓN Y ACTIVACIÓN
========================================== */
import { initFlip } from "/js/extras/flip.js";
import { initKonami } from "/js/extras/konami.js";
import { initMatrix } from "/js/extras/matrix.js";
import { initMenu } from "/js/extras/menu.js";
import { initPaint } from "/js/extras/paint.js";
import { initParty } from "/js/extras/party.js";
import { initTerminal } from "/js/extras/terminal.js";

export function initExtras() {
    initFlip();
    initKonami();
    initMatrix();
    initMenu();
    initPaint();
    initParty();
    initTerminal();
}
