/* ==========================================
    MÓDULO EXÁMENES Y COLOQUIOS
========================================== */
const EC_STORAGE_KEY = "ipet424_coloquios_course";

export function initExamsColloquia() {
    const coloquiosPanel = document.getElementById("panel-coloquios");
    const examenesPanel = document.getElementById("panel-examenes");
    if (!coloquiosPanel || !examenesPanel) return;

    const tabButtons = Array.from(document.querySelectorAll("[data-exams-tab]"));
    const selectCourse = document.getElementById("select-coloquio-curso");
    const coloquiosGrid = document.getElementById("coloquios-grid-container");

    const filterTurno = document.getElementById("filter-exam-turno");
    const filterFecha = document.getElementById("filter-exam-fecha");
    const filterSearch = document.getElementById("filter-exam-search");
    const examenesBody = document.getElementById("examenes-general-body");
    const examenesCount = document.getElementById("examenes-count");

    let coloquiosData = { periodo: "", cursos: {} };
    let examenesData = [];

    function escapeHtml(value = "") {
        return String(value)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;");
    }

    function toVerticalList(value, splitPattern, { uppercase = false } = {}) {
        const rawItems = Array.isArray(value)
            ? value
            : String(value || "")
                  .split(splitPattern)
                  .map((s) => s.trim())
                  .filter(Boolean);

        if (!rawItems.length) return "-";

        return `
            <ul class="ec-stack">
                ${rawItems
                    .map((item) => {
                        const text = uppercase ? item.toLocaleUpperCase("es-AR") : item;
                        return `<li>${escapeHtml(text)}</li>`;
                    })
                    .join("")}
            </ul>
        `;
    }

    function formatCapitalized(value = "") {
        const clean = String(value).trim();
        if (!clean) return "-";
        return clean.toLowerCase().replace(/(^|\s|\/)([a-záéíóúñü])/g, (_, sep, ch) => `${sep}${ch.toUpperCase()}`);
    }

    function formatTeacherName(value = "") {
        const clean = String(value).trim();
        if (!clean || clean === "-") return clean || "A confirmar";
        return clean.toLowerCase().replace(/(^|[\s,./(])([a-záéíóúñü])/g, (_, sep, ch) => `${sep}${ch.toUpperCase()}`);
    }

    function setActiveTab(target) {
        const isColoquios = target !== "examenes";
        coloquiosPanel.hidden = !isColoquios;
        examenesPanel.hidden = isColoquios;

        tabButtons.forEach((button) => {
            const active = button.dataset.examsTab === (isColoquios ? "coloquios" : "examenes");
            button.classList.toggle("is-active", active);
            button.setAttribute("aria-selected", String(active));
        });

        const url = new URL(window.location.href);
        url.searchParams.set("vista", isColoquios ? "coloquios" : "examenes");
        window.history.replaceState({}, "", url.toString());
    }

    function renderColoquiosGrid(courseKey) {
        const curso = coloquiosData.cursos?.[courseKey];
        if (!curso) {
            coloquiosGrid.innerHTML = `<p class="placeholder-text">Seleccioná un curso para ver su grilla de coloquios.</p>`;
            return;
        }

        const rowsHtml = (curso.dias || [])
            .map((dayObj) => {
                const materias =
                    Array.isArray(dayObj.materias) && dayObj.materias.length
                        ? dayObj.materias
                        : [{ materia: "Sin materias cargadas", horario: "-", profesor: "-" }];

                return materias
                    .map((item, idx) => {
                        const dayCell =
                            idx === 0
                                ? `<td class="exams-day-cell" rowspan="${materias.length}">${escapeHtml(formatCapitalized(dayObj.dia))}</td>`
                                : "";

                        return `
                            <tr>
                                ${dayCell}
                                <td>${escapeHtml(item.horario || "-")}</td>
                                <td><strong>${escapeHtml(item.materia || "-")}</strong></td>
                                <td><span class="exams-teacher-name">${escapeHtml(formatTeacherName(item.profesor))}</span></td>
                            </tr>
                        `;
                    })
                    .join("");
            })
            .join("");

        coloquiosGrid.innerHTML = `
            <p class="text exams-meta">
                <strong>${escapeHtml(curso.year)}</strong> · Turno: ${escapeHtml(curso.turno || "A confirmar")}
                ${coloquiosData.periodo ? ` · ${escapeHtml(coloquiosData.periodo)}` : ""}
            </p>
            <div class="exams-table-wrap">
                <table class="exams-table">
                    <thead>
                        <tr>
                            <th>Día</th>
                            <th>Horario</th>
                            <th>Espacio Curricular</th>
                            <th>Profesor/a</th>
                        </tr>
                    </thead>
                    <tbody>${rowsHtml}</tbody>
                </table>
            </div>
        `;
    }

    function renderExamenesGrid() {
        const turno = filterTurno?.value || "todos";
        const fecha = filterFecha?.value || "todas";
        const query = (filterSearch?.value || "").trim().toLowerCase();

        const filtered = examenesData.filter((item) => {
            const espacios = Array.isArray(item.espacios)
                ? item.espacios
                : String(item.espacio || "").split(/\s*\/\s*/);
            const docentes = Array.isArray(item.docentes)
                ? item.docentes
                : String(item.docentes || "").split(/\s*,\s*/);

            const matchTurno = turno === "todos" || item.turno === turno;
            const matchFecha = fecha === "todas" || item.fecha === fecha;
            const haystack = `${espacios.join(" ")} ${item.turno} ${item.fecha} ${docentes.join(" ")}`.toLowerCase();
            const matchQuery = !query || haystack.includes(query);
            return matchTurno && matchFecha && matchQuery;
        });

        if (examenesCount) {
            examenesCount.textContent = `${filtered.length} mesa(s) visible(s)`;
        }

        if (!filtered.length) {
            examenesBody.innerHTML = `<tr><td colspan="5">No hay mesas que coincidan con los filtros.</td></tr>`;
            return;
        }

        examenesBody.innerHTML = filtered
            .map(
                (item) => `
                    <tr>
                        <td>${escapeHtml(item.fecha)}</td>
                        <td>${escapeHtml(item.hora)}</td>
                        <td><span class="exams-turno-text">${escapeHtml(formatCapitalized(item.turno))}</span></td>
                        <td><strong>${toVerticalList(item.espacios ?? item.espacio, /\s*\/\s*/, { uppercase: true })}</strong></td>
                        <td>${toVerticalList(item.docentes, /\s*,\s*/)}</td>
                    </tr>
                `,
            )
            .join("");
    }

    async function loadData() {
        try {
            const [resCol, resEx] = await Promise.all([fetch("/data/coloquios.json"), fetch("/data/exams.json")]);

            if (resCol.ok) {
                coloquiosData = await resCol.json();
                const keys = Object.keys(coloquiosData.cursos || {});

                if (selectCourse) {
                    selectCourse.innerHTML =
                        '<option value="">Seleccioná tu curso...</option>' +
                        keys
                            .map(
                                (k) =>
                                    `<option value="${escapeHtml(k)}">${escapeHtml(coloquiosData.cursos[k].year)}</option>`,
                            )
                            .join("");

                    const params = new URLSearchParams(window.location.search);
                    const urlCurso = params.get("curso");
                    const savedCurso = localStorage.getItem(EC_STORAGE_KEY);
                    const initialCurso =
                        (urlCurso && coloquiosData.cursos[urlCurso] && urlCurso) ||
                        (savedCurso && coloquiosData.cursos[savedCurso] && savedCurso) ||
                        keys[0] ||
                        "";

                    selectCourse.value = initialCurso;
                    renderColoquiosGrid(initialCurso);
                }
            }

            if (resEx.ok) {
                const rawEx = await resEx.json();
                examenesData = Array.isArray(rawEx) ? rawEx : rawEx.mesas || [];
                renderExamenesGrid();
            }
        } catch (error) {
            console.error("Error al cargar exámenes y coloquios:", error);
            if (coloquiosGrid) {
                coloquiosGrid.innerHTML = `<p class="placeholder-text">No se pudieron cargar los coloquios.</p>`;
            }
            if (examenesBody) {
                examenesBody.innerHTML = `<tr><td colspan="5">No se pudieron cargar los exámenes.</td></tr>`;
            }
        }
    }

    tabButtons.forEach((button) => {
        button.addEventListener("click", () => setActiveTab(button.dataset.examsTab));
    });

    selectCourse?.addEventListener("change", (e) => {
        const value = e.target.value;
        if (value) {
            localStorage.setItem(EC_STORAGE_KEY, value);
        } else {
            localStorage.removeItem(EC_STORAGE_KEY);
        }

        const url = new URL(window.location.href);
        if (value) url.searchParams.set("curso", value);
        else url.searchParams.delete("curso");
        window.history.replaceState({}, "", url.toString());

        renderColoquiosGrid(value);
    });

    filterTurno?.addEventListener("change", renderExamenesGrid);
    filterFecha?.addEventListener("change", renderExamenesGrid);
    filterSearch?.addEventListener("input", renderExamenesGrid);

    const initialView = new URLSearchParams(window.location.search).get("vista");
    setActiveTab(initialView === "examenes" ? "examenes" : "coloquios");
    loadData();
}

document.addEventListener("DOMContentLoaded", initExamsColloquia);
