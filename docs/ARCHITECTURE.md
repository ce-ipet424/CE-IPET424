# Arquitectura del proyecto

Este documento describe cómo está organizado el repositorio, qué hace cada carpeta y cada archivo importante, y cómo se conectan entre sí las piezas principales. Las carpetas marcadas como vacías tienen solo un archivo `.gitkeep`: están reservadas para contenido futuro.

## Árbol de carpetas

```text
CE-IPET424/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.yml                          # Plantilla para reportar errores
│   │   └── feature_request.yml                     # Plantilla para proponer funciones
│   ├── workflows/
│   │   └── static.yml                              # Despliegue automático a GitHub Pages al hacer push a main
│   ├── CODE_OF_CONDUCT.md                      # Código de conducta
│   └── PULL_REQUEST_TEMPLATE.md                # Plantilla para pull requests
├── .well-known/
│   └── security.txt                            # Contacto para reportar fallas de seguridad
├── admin/                                  # Panel de administración (Decap CMS)
│   ├── config.yml                              # Colecciones del CMS, conexión con GitHub y Cloudinary
│   └── index.html                              # Página que carga Decap CMS
├── assets/                                 # Recursos estáticos
│   ├── audio/
│   │   ├── effects/                                # Efectos de sonido de la interfaz (.mp3)
│   │   └── music/                                  # Reservado para música de fondo (vacío)
│   ├── docs/                                   # PDFs descargables
│   │   ├── arg/                                    # Reservado para normativa nacional (vacío)
│   │   └── school/                                 # Documentos del colegio: estatuto, AEC, CUS, ISA, matrícula, etc.
│   ├── fonts/                                  # Tipografías locales en formato .woff2
│   ├── img/
│   │   ├── bg/                                     # Fondos de pantalla
│   │   ├── favicons/                               # Ícono de pestaña para modo claro y oscuro
│   │   ├── gallery/
│   │   │   ├── members/                                # Fotos de integrantes del Centro
│   │   │   └── school/                                 # Fotos de la escuela (vacío)
│   │   ├── icons/
│   │   │   ├── buttons/                                # Reservado para íconos de botones (vacío)
│   │   │   ├── footer/                                 # Íconos del pie de página
│   │   │   ├── header/                                 # Íconos del encabezado
│   │   │   └── widget/                                 # Íconos de los widgets
│   │   ├── logos/
│   │   │   ├── app/                                    # Logos para la app instalable (PWA)
│   │   │   ├── ce/                                     # Insignias del Centro de Estudiantes, por temporada
│   │   │   ├── channel/                                # Logos de canales de difusión
│   │   │   └── ig/                                     # Logos para Instagram
│   │   ├── mascot/                                 # Ilustraciones de la mascota en distintas variantes
│   │   ├── resources/                              # Mapas, bandera, escudo y otros recursos gráficos
│   │   │   ├── emblem/                                 # Símbolos y escudos
│   │   │   ├── flags/                                  # Banderas
│   │   │   └── maps/                                   # Mapas
│   │   └── plano.jpg                               # Plano de las instalaciones
│   ├── libs/                                   # Librerías de terceros incluidas en el repo (html2canvas, jsPDF)
│   ├── models/                                 # Reservado para modelos 3D (vacío)
│   └── videos/                                 # Reservado para videos (vacío)
├── components/                             # Fragmentos HTML que se insertan en todas las páginas
│   ├── _aside-nav.html                         # Barra flotante de navegación (mobile)
│   ├── _aside-news.html                        # Panel de configuración: temas, accesibilidad y opciones
│   ├── _aside-widgets.html                     # Panel de widgets: feriados, efemérides, frase, clima y vistas
│   ├── _footer.html                            # Pie de página
│   ├── _header.html                            # Encabezado, navegación y botones de herramientas
│   ├── _modal-in-dev.html                      # Aviso de sitio en fase alpha
│   └── _modal-media-viewer.html                # Visor de multimedia integrado
│   ├── _modal-pdf-reader.html                  # Visor de pdf integrado
│   ├── _modal-quick-nav.html                   # Modal de navegación rápida entre subpáginas
│   ├── _modal-terms.html                       # Términos y condiciones con aceptación obligatoria
│   └── _modal-whats-new.html                   # Ventana de novedades al cambiar de versión
├── css/                                    # Hojas de estilo
│   ├── base/                                   # Variables, temas, tipografía y reset
│   │   ├── accessibility.css                       # Estilos de las opciones de accesibilidad
│   │   ├── fonts.css                               # Declaración de las tipografías locales
│   │   ├── normalize.css                           # Normalización de estilos entre navegadores
│   │   ├── reset.css                               # Reset y estilos globales base
│   │   ├── seasonal.css                            # Estilos de las temporadas
│   │   ├── themes.css                              # Paletas de color de cada tema
│   │   ├── typography.css                          # Jerarquía y estilos de texto
│   │   └── variables.css                           # Design tokens: colores, espaciados y tiempos
│   ├── components/                             # Estilos de componentes reutilizables
│   │   ├── accordion.css                           # Acordeones
│   │   ├── banners.css                             # Banners de aviso
│   │   ├── buttons.css                             # Botones
│   │   ├── cards.css                               # Tarjetas
│   │   ├── inputs.css                              # Campos de formulario y controles
│   │   ├── modals.css                              # Ventanas modales
│   │   ├── pills.css                               # Pastillas transparentes
│   │   ├── toasts.css                              # Notificaciones flotantes
│   │   └── widgets.css                             # Widgets del panel lateral
│   ├── global/                                 # Estilos de componentes únicos
│   │   ├── loader.css                              # Pantalla de carga
│   │   ├── media-viewer.css                        # Visor de multimedia
│   │   ├── pdf-reader.css                          # Lector de pdf
│   │   ├── quick-nav.css                           # Navegación rápida
│   │   └── scrollbar.css                           # Barra de desplazamiento
│   ├── layout/                                 # Estructura general de la página
│   │   ├── aside-nav.css                           # Panel de navegación
│   │   ├── asides.css                              # Paneles laterales
│   │   ├── content.css                             # Contenedor principal
│   │   ├── footer.css                              # Pie de página
│   │   ├── header.css                              # Encabezado
│   │   └── nav.css                                 # Navegación
│   ├── misc/                                   # Estilos sueltos
│   │   ├── error.css                               # Página 404 y errores
│   │   ├── extras.css                              # Easter eggs
│   │   └── subpages.css                            # Subpáginas
│   ├── modules/                                # Estilos de subpáginas con lógica propia
│   │   ├── calendar.css                            # Calendario
│   │   ├── controls.css                            # Paneles de personalización
│   │   ├── exams.css                               # Panel de exámenes y coloquios
│   │   ├── home.css                                # Página principal, index
│   │   ├── members.css                             # Grilla de integrantes
│   │   ├── qr-code.css                             # Estilos del código QR
│   │   ├── schedules.css                           # Horarios
│   │   ├── text-tools.css                          # Herramientas de texto
│   │   └── transcribers.js                         # Transcriptores
│   └── styles.css                              # Punto de entrada: importa el resto de las hojas
├── data/                                   # Contenido del sitio en JSON
│   ├── coloquios.json                          # Coloquios de febrero
│   ├── days.json                               # Efemérides
│   ├── events.json                             # Eventos (vacío)
│   ├── exams.json                              # Exámenes generales
│   ├── facts.json                              # Datos curiosos
│   ├── faqs.json                               # Preguntas frecuentes (vacío)
│   ├── holidays.json                           # Feriados
│   ├── manifest.json                           # Manifiesto para instalar el sitio como app
│   ├── members.json                            # Integrantes del Centro: nombre y curso
│   ├── news.json                               # Noticias (vacío)
│   ├── quotes.json                             # Frases del día
│   ├── schedules.json                          # Horarios por año y curso
│   ├── search-index.json                       # Índice que usa el buscador
│   ├── team.json                               # Reservado para el equipo (vacío)
│   └── version.json                            # Versión y fecha, leídas por el footer
├── docs/                                   # Documentación del proyecto
│   ├── ARCHITECTURE.md                         # Este archivo: estructura del proyecto
│   ├── CHANGELOG-ALPHA.md                      # Historial de cambios (fase Alpha)
│   ├── CHANGELOG-BETA.md                       # Historial de cambios (fase Beta)
│   ├── CONTRIBUTING.md                         # Guía de contribución y convenciones
│   ├── MILESTONES.md                           # Hitos en el desarrollo
│   └── ROADMAP.md                              # Plan de versiones hasta la 1.0
├── functions/                              # Funciones de Cloudflare Pages (backend mínimo)
│   └── api/                                    # Endpoints de inicio de sesión para Decap CMS
│       ├── auth.js                                 # Redirige a GitHub para autorizar el acceso
│       └── callback.js                             # Recibe el código de GitHub y devuelve el token al CMS
├── js/                                     # Lógica del sitio (módulos ES)
│   ├── components/                             # Interfaz: componentes, widgets y elementos
│   │   ├── banners.js                              # Banners de aviso
│   │   ├── buttons.js                              # Botones, paneles laterales y clima
│   │   ├── components.js                           # Carga de los fragmentos HTML de header, footer y paneles
│   │   ├── header.js                               # Menús del encabezado y buscador
│   │   ├── media-viewer.css                        # Visor de archivos multimedia en modal
│   │   ├── modals.js                               # Modales: aviso, términos y novedades
│   │   ├── pdf-reader.js                           # Visor de PDF en ventana modal
│   │   ├── quick-nav.js                            # Navegación rápida entre subpáginas
│   │   ├── toasts.js                               # Notificaciones flotantes
│   │   └── widgets.js                              # Widgets: feriados, efemérides, frase, datos y vistas
│   ├── extras/                                 # Easter eggs
│   │   ├── extras.js                               # Inicializa los easter eggs
│   │   ├── flip.js                                 # Giro de pantalla
│   │   ├── konami.js                               # Código Konami
│   │   ├── matrix.js                               # Efecto Matrix
│   │   ├── menu.js                                 # Toast secreto
│   │   ├── paint.js                                # Modo paint
│   │   ├── party.js                                # Modo fiesta
│   │   └── terminal.js                             # Terminal de consola
│   ├── general/                                # Utilidades transversales y generales
│   │   ├── accessibility.js                        # Fuente para dislexia y reducción de animaciones
│   │   ├── animations.js                           # Animaciones al hacer scroll
│   │   ├── changelog.js                            # Convierte el CHANGELOG en HTML para el modal
│   │   ├── font-size.js                            # Ajuste del tamaño de texto
│   │   ├── gradients.js                            # Gradientes aleatorios en tarjetas
│   │   ├── shortcuts.js                            # Atajos de teclado Alt + letra
│   │   ├── sound.js                                # Efectos de sonido y su interruptor
│   │   ├── theme.js                                # Cambio de temas, temporadas y modos
│   │   └── version.js                              # Muestra la versión leída de version.json
│   ├── modules/                                # Lógica de subpáginas específicas
│   │   ├── calendar.js                             # Calendario descargable
│   │   ├── exams.css                               # Exámenes y coloquios
│   │   ├── home.js                                 # Interactividad del index
│   │   ├── members.js                              # Carga y muestra a los integrantes
│   │   ├── qr-code.js                              # Lógica del generador de QR
│   │   ├── schedules.js                            # Horarios: filtros, colores y descarga
│   │   ├── transcribers.js                         # Transcriptores morse y Braille
│   │   └── text-tools.js                           # Editor y herramientas de texto
│   └── main.js                                 # Punto de entrada: inicializa todos los módulos
├── .gitignore                              # Archivos que Git no sigue
├── .nojekyll                               # Evita que GitHub Pages ignore carpetas con guion bajo
├── 404.html                                # Página de error 404
├── aviso-legal.html                        # Aviso legal del sitio: derechos y licencia
├── calendario.html                         # Calendario descargable
├── CHANGELOG.md                            # Historial de cambios
├── contacto.html                           # Formulario (Google Forms) y datos de contacto
├── creditos.html                           # Créditos del equipo de desarrollo
├── editor-texto.html                       # Herramientas de editor y contador de texto
├── escuela.html                            # Información institucional de la escuela
├── examenes-coloquios.html                 # Mesas de examen, coloquios y previas
├── feriados-y-efemerides.html              # Cultura: feriados y efemérides mundiales/nacionales
├── generador-qr.html                       # Código QR personalizable
├── herramientas.html                       # Herramientas útiles para estudiantes
├── horarios.html                           # Horarios con personalización y descarga
├── humans.txt                              # Créditos del equipo y datos técnicos del sitio
├── index.html                              # Página principal
├── LICENSE                                 # Licencia MIT
├── nosotros.html                           # Quiénes somos e integrantes del Centro
├── noticias.html                           # Noticias (sección preparada, sin contenido todavía)
├── notes.txt                               # Notas personales de trabajo (ignorado por Git)
├── proyecto-web.html                       # Sobre el proyecto web del C.E.
├── proyectos.html                          # Proyectos e iniciativas del Centro
├── README.md                               # Documentación principal
├── recursos.html                           # Descargas y enlaces útiles (faltan algunos archivos)
├── robots.txt                              # Indicaciones para buscadores
├── simbolos-nacionales.html                # Cultura: símbolos patrios y elementos nacionales
├── sitemap.xml                             # Árbol de páginas, para buscadores
├── terminos.html                           # Términos y condiciones de uso
├── tramites.html                           # Trámites y formularios en PDF
└── transcriptores.html                     # Transcriptores de texto a Morse o Braille

```

## Cómo se conectan las piezas

Cada página carga `css/styles.css` y `js/main.js`, este último como módulo. `main.js` arranca primero los componentes y después el resto de los módulos de `js/components/`, `js/general/` y `js/extras/`.

Header, footer y paneles laterales no están escritos en cada página. Están en `components/` y `js/components/components.js` los descarga con `fetch` y los inserta antes de iniciar los demás módulos.

El contenido que cambia con frecuencia (frases, efemérides, feriados, integrantes) vive en `data/*.json`. Los widgets y el buscador leen esos archivos con `fetch`, y el panel de administración los edita desde el navegador.

Las subpáginas con lógica propia (horarios, calendario, integrantes) importan sus módulos desde `js/modules/` y sus estilos desde `css/modules/`. Así no se cargan en todo el sitio.

El clima se consulta a Open-Meteo desde `js/components/widgets.js`, con coordenadas fijas de Villa Dolores.

El panel de administración usa `admin/` para cargar Decap CMS. El inicio de sesión con GitHub pasa por `functions/api/`, que son funciones de Cloudflare Pages. Por eso el panel no funciona abriendo los archivos directamente ni con un servidor local simple.
