/* ==========================================
    SUBRAYADO ACTIVO SEGÚN LA SECCIÓN VISIBLE
========================================== */
export function initNavScrollSpy() {
    const navLinks = Array.from(document.querySelectorAll('#nav-menu .nav-menu-link[href^="#"]'));
    if (!navLinks.length) return;

    // Asociamos cada enlace con su sección correspondiente por ID
    const sectionsById = new Map();
    const sections = [];

    navLinks.forEach((link) => {
        const id = link.getAttribute("href").slice(1);
        if (!id) return;
        const targetSection = document.getElementById(id);
        if (targetSection) {
            sectionsById.set(id, link);
            sections.push(targetSection);
        }
    });

    if (!sections.length) return;

    function setActiveLink(activeId) {
        navLinks.forEach((link) => {
            const linkId = link.getAttribute("href").slice(1);
            link.classList.toggle("is-active", Boolean(activeId) && linkId === activeId);
        });
    }

    // Mantiene qué secciones están visibles actualmente
    const visibleSections = new Set();

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    visibleSections.add(entry.target.id);
                } else {
                    visibleSections.delete(entry.target.id);
                }
            });

            if (visibleSections.size > 0) {
                // Elegimos la primera sección visible según el orden del documento
                const currentSection = sections.find((sec) => visibleSections.has(sec.id));
                if (currentSection) {
                    setActiveLink(currentSection.id);
                }
            }
        },
        {
            // Margen superior compensando header + nav sticky, y zona central de lectura
            rootMargin: "-140px 0px -55% 0px",
            threshold: 0,
        },
    );

    sections.forEach((sec) => observer.observe(sec));

    // Si el usuario hace clic directo en un link del nav, marcamos ese al instante
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            const id = link.getAttribute("href").slice(1);
            setActiveLink(id);
        });
    });

    // Si está arriba de todo antes de la primera sección, limpiamos el subrayado activo
    window.addEventListener(
        "scroll",
        () => {
            if (window.scrollY < 80) {
                setActiveLink(null);
            }
        },
        { passive: true },
    );
}
