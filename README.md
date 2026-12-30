# Centro de Estudiantes IPET N° 424: sitio web

![Versión](https://img.shields.io/badge/dynamic/json?url=https://raw.githubusercontent.com/ce-ipet424/CE-IPET424/main/data/version.json&query=$.label&label=versi%C3%B3n&color=blue)
![Licencia](https://img.shields.io/badge/licencia-MIT-green)

Sitio web oficial del Centro de Estudiantes del IPET N° 424, de Villa Dolores (Córdoba). Reúne en un solo lugar la información del colegio y del Centro: trámites, formularios, horarios, exámenes, calendario, integrantes y recursos para estudiantes.

Está hecho con HTML, CSS y JavaScript, sin frameworks ni proceso de compilación. El sitio se publica desde la rama `main`.

## Índice

- [Estado del proyecto](#estado-del-proyecto)
- [Qué hay en el sitio](#qué-hay-en-el-sitio)
- [Funciones destacadas](#funciones-destacadas)
- [Panel de administración](#panel-de-administración)
- [Tecnologías y servicios externos](#tecnologías-y-servicios-externos)
- [Instalación local](#instalación-local)
- [Despliegue](#despliegue)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Versiones y cambios](#versiones-y-cambios)
- [Pendientes conocidos](#pendientes-conocidos)
- [Datos personales](#datos-personales)
- [Seguridad](#seguridad)
- [Contribuir](#contribuir)
- [Créditos y licencia](#créditos-y-licencia)

## Estado del proyecto

| Dato                        | Detalle                   |
| :-------------------------- | :------------------------ |
| Versión actual              | 0.63.0-alpha (30/12/2026) |
| Inicio del desarrollo       | 7 de agosto de 2026       |
| Lanzamiento previsto (v1.0) | 23 de marzo de 2027       |
| Fase                        | Alpha                     |
| Publicación                 | Cloudflare Pages          |
| Licencia                    | MIT                       |

La fase alpha significa que el sitio ya funciona, pero algunas secciones todavía están vacías o incompletas, y la estructura puede cambiar de una versión a otra. El plan de cada versión está en [docs/ROADMAP.md](/docs/ROADMAP.md).

## Qué hay en el sitio

| Página                       | Contenido                                                                                                 |
| :--------------------------- | :-------------------------------------------------------------------------------------------------------- |
| `index.html`                 | Portal principal, con accesos a trámites, reglamento, herramientas y el Centro                            |
| `noticias.html`              | Noticias del Centro: tarjetas con lectura desplegable, imagen ampliable, enlace para compartir y paginado |
| `escuela.html`               | Información institucional del IPET N° 424 y sus especialidades                                            |
| `tramites.html`              | Trámites, formularios y documentos escolares                                                              |
| `examenes-coloquios.html`    | Mesas de exámenes y coloquios: fechas, horarios, materias y profesores                                    |
| `horarios.html`              | Horarios por año y curso, con personalización y descarga en PNG o PDF                                     |
| `nosotros.html`              | Quiénes somos, comisión directiva e integrantes                                                           |
| `proyectos.html`             | Proyectos, talleres, torneos y acción social del Centro                                                   |
| `contacto.html`              | Formulario de consultas (Google Forms), canales oficiales y ubicación                                     |
| `recursos.html`              | Descargas, símbolos patrios, mapas, banderas, escudos y teléfonos de emergencia                           |
| `herramientas.html`          | Acceso a las herramientas de estudiantes                                                                  |
| `generador-qr.html`          | Generador de código QR personalizable, con descarga                                                       |
| `editor-texto.html`          | Herramientas de edición y contador de texto                                                               |
| `transcriptores.html`        | Transcriptor a código Morse y Braille (ver [Pendientes conocidos](#pendientes-conocidos))                 |
| `feriados-y-efemerides.html` | Cultural: feriados próximos y efemérides nacionales y mundiales                                           |
| `simbolos-nacionales.html`   | Cultural: símbolos patrios y elementos nacionales de Argentina                                            |
| `calendario.html`            | Generador de calendario anual personalizable, con descarga                                                |
| `proyecto-web.html`          | Información sobre el sitio web                                                                            |
| `creditos.html`              | Créditos del proyecto y del equipo de desarrollo                                                          |
| `aviso-legal.html`           | Aviso legal del sitio (licencia)                                                                          |
| `terminos.html`              | Términos, condiciones y políticas de privacidad                                                           |
| `404.html`                   | Página de error                                                                                           |

La mayoría de las páginas comparten el mismo encabezado y pie de página. Además tienen dos paneles laterales: uno de navegación entre subpáginas y otro de widgets (próximo feriado, efeméride del día, frase, datos curiosos, clima y hora, y vistas del sitio). Los paneles no aparecen en `terminos.html` ni en la página 404.

## Funciones destacadas

**Exámenes y coloquios.** La página `examenes-coloquios.html` tiene un selector entre las dos opciones. Coloquios muestra una tabla por curso, con días, horarios, materias y profesores, y se carga desde `data/coloquios.json`. Exámenes muestra una tabla con todas las mesas, con filtros por turno y día, búsqueda por materia o profesor, y el conteo de mesas visibles. Se carga desde `data/exams.json`.

**Herramientas.** El generador de QR permite cambiar colores, formas, márgenes e incluir un logo en el centro. El editor de texto quita espacios y líneas, cambia la capitalización y cuenta palabras y caracteres. El transcriptor convierte texto a código Morse o Braille y viceversa.

**Accesibilidad.** El tamaño del texto se ajusta en 10 niveles, de 85 % a 130 %. También hay una fuente pensada para dislexia (Atkinson Hyperlegible), modo de alto contraste, escala de grises, modo descanso y la opción de reducir animaciones. El sitio respeta la preferencia de reducción de movimiento del sistema operativo.

**Temas y temporadas.** El sitio detecta si el sistema está en modo oscuro y lo aplica por defecto. Hay modo código, modo claro, oscuro, rosa y temas de temporada (verano, mes rosa, misterio y navideño). Cada temporada cambia también los logos. Los gradientes de las tarjetas son aleatorios, y se pueden desactivar desde el panel de configuración.

**Horarios y calendario.** Las dos páginas generan una versión personalizada que se puede descargar. Las preferencias de estilo se guardan en el navegador. La descarga de horarios usa html2canvas y jsPDF, y está en `js/modules/schedules.js`.

**Buscador.** Se abre desde el encabezado o con `Alt + B`, y también con `Ctrl + K`. Busca en `data/search-index.json` por título, descripción, tipo y palabras clave, sin recargar la página. El índice se edita desde el panel de administración, y el texto que muestra el buscador se escapa antes de insertarse.

**Noticias.** La página `noticias.html` muestra las noticias de `data/news.json`, de la más reciente a la más antigua. Cada tarjeta tiene la fecha y la categoría en las esquinas, el título y el subtítulo a la izquierda, y la imagen a la derecha (en celular, debajo del texto). El botón **Leer** despliega el cuerpo de la noticia. Al tocar la imagen se abre en grande en el visor multimedia. Se muestran cinco noticias por vez, con los botones **Ver más** y **Ver todas**. Cada noticia tiene un enlace propio, `noticias.html#noticia-<id>`, que abre esa noticia directamente, y el botón **Compartir noticia** lo envía con el menú del dispositivo o lo copia al portapapeles.

**Navegación rápida.** Con `Alt + Q` se abre un modal para moverse entre subpáginas con las flechas del teclado.

**Visor de documentos y multimedia.** Los PDF de trámites y recursos se leen en una ventana modal, sin salir de la página, con opciones para compartir y descargar. Los archivos de multimedia se abren en un visor propio. La URL de la página se actualiza al abrir un documento, para poder compartirlo.

**Novedades por versión.** Al cambiar de versión, el sitio muestra un aviso con los cambios leídos de `CHANGELOG.md`.

**Atajos de teclado.** Se usan `Alt` más una letra, por ejemplo `Alt + C` para configuración o `Alt + T` para temas. La lista completa está en el modal de información del encabezado.

**Sonidos.** Hay efectos de sonido para la interfaz, con un control de volumen en el panel de configuración.

Además hay algunos easter eggs escondidos en el sitio. No se documentan acá.

## Panel de administración

El contenido de `data/` se puede editar desde el navegador en `/admin/`, con Decap CMS. Para entrar hace falta una cuenta de GitHub con permiso de escritura sobre el repositorio. El inicio de sesión pasa por las funciones de `functions/api/`, que corren en Cloudflare Pages.

Las colecciones editables son: frases del día, datos curiosos, efemérides, feriados, integrantes del Centro, mesas de examen, coloquios, horarios por curso, noticias, eventos, preguntas frecuentes e índice del buscador. La configuración está en `admin/config.yml`.

Los cambios se guardan como borradores y pasan por el flujo editorial (_Drafts_, _In review_, _Ready_) antes de publicarse. Al guardar una noticia nueva, `admin/index.html` le asigna un número de identificador automáticamente. Ese número forma el enlace de la noticia y no se debe cambiar.

Para los editores, la guía de uso está en [docs/GUIA-PANEL-ADMIN.md](/docs/GUIA-PANEL-ADMIN.md).

El panel usa flujo editorial: los cambios quedan como borradores hasta que alguien los revisa y publica. Las colecciones editables son frases, datos curiosos, efemérides, feriados e integrantes del Centro. La configuración está en `admin/config.yml`.

Las imágenes se suben a través de Cloudinary, configurado como biblioteca de medios en ese mismo archivo.

## Tecnologías y servicios externos

El sitio usa HTML5 semántico, CSS3 con variables y módulos por carpeta, y JavaScript ES6+ con módulos nativos del navegador. No hay dependencias instaladas con npm ni paso de compilación.

Las librerías html2canvas, jsPDF y qr-code-styling están incluidas en `assets/libs/`. Las tipografías están en `assets/fonts/` en formato .woff2, así que el sitio no depende de Google Fonts.

Algunos servicios externos forman parte del funcionamiento:

| Servicio       | Para qué                                                  | Dónde se configura                                                  |
| :------------- | :-------------------------------------------------------- | :------------------------------------------------------------------ |
| Open-Meteo     | Temperatura actual de Villa Dolores en el widget de clima | `js/components/widgets.js` (no requiere clave)                      |
| Google Forms   | Formulario de consultas en `contacto.html`                | Dentro de `contacto.html`                                           |
| Decap CMS      | Panel de edición de contenido, cargado desde unpkg        | `admin/index.html` (versión `^3.0.0`)                               |
| GitHub (OAuth) | Inicio de sesión del panel                                | Variables `GITHUB_CLIENT_ID` y `GITHUB_CLIENT_SECRET` en Cloudflare |
| Cloudinary     | Biblioteca de imágenes del panel                          | `admin/config.yml`                                                  |

## Instalación local

Se necesita Git y cualquier servidor de archivos estáticos. No conviene abrir `index.html` con doble clic: los módulos de JavaScript y las llamadas `fetch` no funcionan desde `file://`.

```bash
git clone https://github.com/ce-ipet424/CE-IPET424.git
cd CE-IPET424
python3 -m http.server 8000
```

Después se abre `http://localhost:8000` en el navegador. También sirve la extensión Live Server de VS Code.

El panel de administración y el inicio de sesión con GitHub no funcionan en local, porque dependen de las funciones de Cloudflare Pages.

## Despliegue

El sitio se publica en **Cloudflare Pages**, en `https://ceipet424.pages.dev`. La configuración de este despliegue no está en el repositorio.

Como cada push a `main` llega a producción, conviene trabajar en ramas aparte y revisar los cambios antes de integrarlos.

## Estructura del proyecto

Las carpetas principales son `components/` (fragmentos HTML compartidos), `css/` (hojas de estilo organizadas por base, componentes, layout, global, misc y módulos), `js/` (componentes de interfaz, utilidades generales, módulos de subpáginas y easter eggs), `data/` (contenido en JSON), `assets/` (imágenes, fuentes, audio, documentos y librerías), `admin/` (panel de administración) y `functions/` (funciones de Cloudflare Pages).

El árbol completo, con la función de cada archivo, está en [docs/ARCHITECTURE.md](/docs/ARCHITECTURE.md).

## Versiones y cambios

El número de versión sigue un esquema semántico adaptado a la fase alpha. Un cambio grande sube el número del medio (0.61.0 a 0.62.0) y un arreglo sube el último número (0.62.0 a 0.62.1). La versión vigente se lee desde `data/version.json`, que alimenta el badge de arriba, el pie de página y el aviso de novedades.

El historial de la fase alpha desde la versión 0.40 está en [CHANGELOG.md](/CHANGELOG.md). Las versiones anteriores están en [docs/CHANGELOG-ALPHA.md](/docs/CHANGELOG-ALPHA.md), y [docs/CHANGELOG-BETA.md](/docs/CHANGELOG-BETA.md) queda reservado para la fase beta.

La versión 0.63 conectó el panel de administración con las páginas de exámenes, coloquios, horarios y noticias. Además rehizo la página de noticias y convirtió el índice del buscador a un formato editable.

## Datos personales

El archivo `data/members.json` contiene el nombre y el curso de los integrantes del Centro, que en su mayoría son estudiantes. Esos datos quedan públicos en el repositorio y en el sitio. Actualizarlos solo con autorización de cada persona.

## Seguridad

Si encontrás una falla de seguridad, reportala por correo a `ceipet424@gmail.com` antes de hacerla pública. La política completa está en `.well-known/security.txt`.

Las credenciales secretas, como `GITHUB_CLIENT_SECRET`, se guardan como variables de entorno en Cloudflare y no van en el repositorio.

## Contribuir

Antes de programar, revisá la guía en [docs/CONTRIBUTING.md](/docs/CONTRIBUTING.md). Tiene dos secciones nuevas: el índice del buscador (cada página nueva tiene que sumarse a `data/search-index.json`) y los cambios en el panel de administración (cada colección nueva necesita su JSON, su bloque en `admin/config.yml` y una prueba en el panel). En resumen: los identificadores de código van en inglés, los comentarios en español, y cada commit empieza con la versión y la fase, por ejemplo `[0.62.1-alpha]`.

Para reportar errores o proponer funciones hay plantillas de issue en `.github/ISSUE_TEMPLATE/`.

## Créditos y licencia

Desarrollado por Juan Martín Rodríguez Bizón, presidente del Centro de Estudiantes (gestión 2026), y Gabriel Esteban Campana, secretario del Centro. Los créditos completos están en `humans.txt`.

El código se distribuye bajo licencia MIT. Ver [LICENSE](/LICENSE).
