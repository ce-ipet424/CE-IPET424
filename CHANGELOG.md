# Historial de Cambios (Changelog)

## Todos los cambios notables y parches de este proyecto son registrados en este archivo.

---

## v0.62.0-alpha - Versión Principal (26/12/26)

Actualización de Exámenes, Coloquios y Fondo

EXÁMENES Y COLOQUIOS

- La subpágina Exámenes y Coloquios ahora contiene un selector entre dos opciones: Exámenes y Coloquios, y visualizador
- Coloquios despliega una tabla por curso (con un selector para elegir el curso) y la tabla muestra días, horarios, materias y profesores. Se cargan desde `coloquios.json`.
- Exámenes despliega una única tabla de todas las materias y profesores, agrupadas entre materias similares, relacionadas o de la misma área. Muestra fecha, hora, turno, materias y docentes. También un selector para filtrar por turno, día y para buscar materias o profesores. También se muestra la cantidad de mesas visibles. Se cargan desde `exams.json`.
- Nuevos archivos `exams.css` y `exams.js` para controlar este módulo

DISEÑO

- Ahora el body en celular tiene un elemento ::before para simular un fondo estático, con una imagen azul tecnológica en `assets/img/bg/bg_7.jpg`
- El fondo en pc ahora es un tono de celeste más oscuro
- El footer ahora mide 97% en pc, igual que el header
- El texto, links, copyright y logo del footer ahora es más pequeño en celular
- El gradiente del footer tiene un ángulo de 135° en modo claro, oscuro y rosa
- Se cambió el orden de los colores de este gradient en modo rosa
- En modo claro, rosa y oscuro, los gradientes aleatorios tienen una variable más
- Los gradientes base fijos ahora son un poco más intensos
- Se cambiaron algunos colores del modo rosa: botones, inputs y widget ya no tienen colores rosas sino los mismos que el modo claro
- El modo oscuro ahora usa los mismos colores de widget que el modo claro
- El botón de scroll ahora es oscuro en modo claro y claro en modo oscuro
- El color de la barra de scroll es más oscuro
- El input del buscador ya no tiene box-shadow al hacer focus
- El hover de los botones del header es más claro que los botones
- El padding del contenido del loader ahora es menor

OTROS

- Nuevas opciones de búsuqeda en el `search-index`, para los nuevos recursos añadidos en la versión anterior y las vistas de exámenes / coloquios
- Los botones del widget de dato ahora tienen el contenedor `pdf-buttons`
- Se arreglaron las funciones de `theme.js` para renderizar el logo del header y la mascota (habían dejado de funcionar)
- Se eliminaron las variables de color de la barra de progreso
- Se arregló el subrayado de los enlaces en el aside-nav (ahora tienen el ancho del link)
- Se renombraron algunas variables, de btn a button, en `header.js`, `qr-code.js` y `calendar.js`
- Se renombraron las clases con sp- a subpage-
- Se actualizó `humans.txt`

### v0.62.1-alpha (27/12/26)

- Nuevo archivo `docs/CHANGELOG-ALPHA.md` el cual de momento contiene todas las versiones anteriores a la 0.40 (movidas desde aquí), y que en un futuro contendrá todas las versiones de la fase Alpha, una vez terminada.
- Nuevo archivo `docs/CHANGELOG-BETA.md`, vacío de momento (para la futura fase Beta)
- Se agregaron etiquetas meta nuevas a `admin/index.html` para evitar la indexación y mayor seguridad.
- Además, se actualizó el link a Decap CMS para inlcuir todas las versiones a partir de la 3.0.0 en lugar de una versión fija
- Se actualizó `ARCHITECTURE.md` y `MILESTONES.md`
- Se actualizó la fecha de `sitemap.xml` a 2026-12-27

### v0.62.2-alpha (27/12/26)

- Se amplió y actualizó el `README.md` con los cambios y funciones más recientes (desde la 0.50-alpha aprox)
- Se corrigieron las rutas de la fuente de texto Lora en `fonts.css`
- Se corrigió la fecha provisional de lanzamiento en `ROADMAP.md`
- Se actualizó `humans.txt`

### v0.62.3-alpha (29/12/26)

- Se actualizó la función de `theme.js` para incluir los disfraces de verano y halloween, unificar los diccionarios en uno solo y permitir tanto extensión .svg como .png en los disfraces
- Se actualizaron los logos de verano y los logos patrios (los cuales eran duplicados del modo claro)
- Se agregaron disfraces de verano para la mascota
- Los disfraces de Navidad ahora son archivos .png
- El disfraz del fantasma ahora tiene el mismo formato de nombre que los demás disfraces y sus variantes correspondientes (duplicados de momento)
- Ahora el hover de la scrollbar, los focus y hover de inputs y botones son color rosa en el modo rosa, y se actualizaron algunos gradientes de modo rosa
- Se actualizó `humans.txt` y `README.md`

---

## v0.61.0-alpha - Versión Principal (24/12/26)

Actualización de Recursos, Multimedia y Manifest

MANIFEST

- Se reworkeó `manifest.json` para agregar más atributos, actualizar rutas y agregar atajos
- Se enlazó el manifest a todos los html en el head
- Se eliminaron todos los logos que estaban en `assets/img/logos/app`
- Nuevos logos en esta carpeta, únicamente del logo en modo claro, dos con resolución 512x512 y uno de 192x192

MEDIA VIEWER

- Se agregó contenido a los archivos ya existentes para este nuevo componente
- La estructura es muy similar al Pdf Reader, con el título del archivo, cinta de opciones (descargar, compartir, copiar link y cerrar) y el contenedor para el archivo
- El header se ubica arriba en archivos horizontales, y a la derecha en archivos verticales
- La url de la página se actualiza si se abre un archivo en el visor, y se guarda en el navegador
- Nuevo archivo `media-viewer.js` para controlar el funcionamiento.
- El componente está importado en `components.js`
- El archivo `media-viewer.css` ahora está importado

RECURSOS

- La sección de mapas y banderas se separó en 3 seciones: Banderas, Escudos y Mapas
- Ahora las tarjetas de archivo incluyen una vista previa del archivo
- Esta vista previa es cliqueable y abre el modal de visor de multimedia, igual que el nuevo botón de Ver que se encuentra en estas tarjetas
- La carpeta `assets/img/resources` ahora está dividida en `maps/`, `flags/` y `emblem`
- Se eliminaron todas las banderas y escudos y se remplazaron con nuevos
- Nuevos recursos: Bandera de Córdoba, Bandera de Villa Dolores, Escudo de Córdoba, Escudo de Villa Dolores

OTROS

- Nuevo botón de Compartir en el modal de lectura de pdf
- La url de la página ahora se actualiza al abrir un pdf en el modal, y se guarda en el navegador
- Ahora todos los elementos tienen un outline azul liso al hacer focus con tab (en lugar del outline por defecto)
- Los botones y botones pequeños ahora tienen el mismo estilo que los input al hacer focus
- En `schedules.json`, se unificaron filas que tenían las mismas materias en contraturnos del primer ciclo
- La clase `sp-actions-row` ahora tiene dos columnas iguales que los botones de pdf
- Los widget ahora tienen display flex y un poco más de separación interna
- Se corrigió la clase del título en el widget de Próximo Feriado
- Se corrigió la clase de `pdf-reader-buttons` en `nosotros.html` y `tramites.html`
- Se actualizó `humans.txt` y el árbol de carpetas

---

## v0.60.0-alpha - Versión Principal Mayor (21/12/26)

Actualización de Interfaz Móvil

HEADER, NAV-CARD, FOOTER y ASIDES de pc

- Ahora el header y el nav-card tienen una sombra intensa al hacer scroll
- El header en móvil ahora incluye el escudo del IPET 424
- Se arregló y unificó el estilo de los 3 botones del header
- El escudo del IPET ahora es un svg en lugar de un png
- En pc, el header ya no tiene position sticky
- Se renombró la clase de los botones del header en celular
- Los logos ahora están contenidos en `header-logos`, el contenedor de títulos ahroa es `header-titles`
- En celular, el botón de Buscar ahora abre el mismo modal de búsqueda que el botón del pc
- La tarjeta de navegación ahora tiene position-sticky y calcula su altura en función del header (en pc)
- En celular, ahora la nav-card es invisible
- El footer en móvil ahora tiene una sola columna, alineada a la izquierda, con más separación
- La altura de los aside ahora se calcula en función de la altura del header, por lo que se agrandan o achican dependiendo de la resolución o al solaparse con el footer (en lugar de cortarse)
- Se modificó la animación de la flecha del botón del aside
- Nuevas funciones en `main.js` para controlar los tamaños mencionados

ASIDE de NAVEGACIÓN

- El componente `floating-nav` se renombró a `aside-nav` (y los contenedores en los archivos html también)
- Ahora es un aside con un nuevo estilo adptado a celular
- Es accesible desde el botón de Menú
- Está dividido en dos secciones:
    - ESTA SECCIÓN contiene los mismos enlaces del `nav-card`, movidos aquí
    - OTRAS SECCIONES contiene los enlaces a subpáginas, divididos en las mismas secciones que en `header-nav`
- Nuevas funciones en `main.js` para controlar este aside

ACORDEONES DE OPCIONES

- Nuevos modales accesibles desde el botón de Configuración: son los mismos 6 que los modales del header (configuración, temas, accesiblidad, compartir, info y administración)
- El botón de Configuración abre una pila de botones que al presionarlos expanden las tarjetas de modal. Tienen los mismos iconos y opciones que los modales del header
- Nueva función en `header.js` para controlar estas funciones

HORARIOS, CALENDARIO y GENERADOR QR

- Ahora estas subpáginas tienen hero
- Ya no se encuentra todo en una sola tarjeta, sino que son dos o tres tarjetas separadas (controles, y el visualizador, aparte del hero)
- Se cambió el orden de muchos controles, y algunos están agrupados con una nueva clase `mobile-two-inputs`
- El navegador ahora guarda las preferencias de estilos seleccionadas en estas tres subpáginas
- Los `color-trigger` ahora son cuadrados en lugar de redondos, son más pequeños y con menos separación entre sí
- Se ajustaron los estilos de los paneles de control para celular, pasando a ser una sola columna
- El navegador ahora guarda correctamente el estado del panel de control (abierto/cerrado) desde `buttons.js`
- Al hacer focus a los select, tienen el mismo estilo de borde y sombreado que el focus de los input
- El font-size-control ahora tiene mucho menos padding
- Se reordenaron los archivos css de estos 3 módulos
- Se reorganizó y optimizó el funcionamiento y los archivos js completos, separando entre variables, constantes, funciones, renderizados, etc.
- Se reordenaron completamente los css de estas 3 páginas y el de controles

HORARIOS

- El selector de curso ya no muestra el turno (únicamente curso, div y especialidad)
- Nuevas opciones de personalizacion:
    - Temas predeterminados: Claro (default), Oscuro, Alto Contraste
    - Opciones de colores: Texto de Títulos, Texto de Celdas
- El color de borde se movió a la grilla de colores y ahora tiene color-dropdown
- El navegador ahora guarda el curso seleccionado
- La url del navegador ahora es dinámica dependiendo del curso seleccionado
- Ahora el tamaño máximo de fuente es 125% en lugar de 120%
- Se arreglaron muchísimos horarios en `schedules.json`, agregando recreos faltantes, horas mal escritas, materias incorrectas o cambiadas de lugar, muchos contraturnos faltantes en cursos bajos sobre todo
- Se agregaron o eliminaron algunas abreviaturas de nombres de materias

CALENDARIO

- Nueva opción para seleccionar el año 2028
- Nueva opción de vista: Bimensual (6 páginas, sin función aún)
- Nuevas opciones de personalización:
    - Temas predeterminados: Claro (default), Oscuro, Alto Contraste
    - Nueva opción de color: Texto del Celdas (números)
- El color de borde se movió a la grilla de colores y ahora tiene color-dropdown
- El navegador ahora guarda el año seleccionado
- La url del navegador ahora es dinámica dependiendo del año seleccionado

GENERADOR QR

- La distribución en celular ahora es una sola columna: controles básicos, luego la vista del qr, y luego las opciones de personalización
- Nuevas opciones de personalizacion:
    - Temas predeterminados: Default, Invertido, Alto Contraste
    - Input de margen de logo interno
- La url del navegador es dinámica dependiendo del texto/url ingresada
- El botón de quitar logo ahora se encunetra junto al selector de logo, el cual ahora es menos ancho

NOSOTROS

- Las tarjetas de miembro ahora tienen gradientes dinámicos
- Los elementos de la tarjeta tienen mucha menos separación, por lo que son más pequeñas
- La distribución en celular ahora es de 2 columnas, siendo que si queda una sola suelta se ubica al centro

SIMBOLOS NACIONALES

- Nueva subpágina `simbolos-nacionales.html`, accesible desde el header, el menú y el Quick Nav
    - Esta incluye contenido placeholder sobre símbolos patrios y nacionales
- Nuevos iconos en `header/` y `quick-nav/` para esta subpágina

OTROS

- La fuente de texto base ahora es siempre 16px independientemente de la resolución (cambiando con font-scale a preferencia del usuario)
- La grilla de tarjetas `grid-cards` ahora tiene una sola columna en celular
- Los widgets ahora no tienen margin
- El controlador de volumen tiene menos padding
- Los label de volumen y tamaño de texto ahora tienen su propia clase
- El botón de Modo Festividades ahora dice Modo Navideño
- Los resultados de búsqueda del modal de búsqueda ahora usan los colores de fondo/hover del widget
- El quick-nav ahora tiene 5 columnas en lugar de 4
- Se eliminaron algunas variables y estilos innecesarios de `subpages.css`
- Se eliminaron los cursores personalizados de `assets/img/cursors`. Ahora las variables usan los cursores por defecto
- Las rutas de los archivos enlazados en `404.html` ahora son absolutas (con /)
- Se actualizó `README.md`, `sitemap.xml`, `ARCHITECTURE.md`, `search-index.json` y `humans.txt`
- Se eliminó el campo `buttonText` de `themes.js` debido a que no se usaba

### v0.60.1-alpha (21/12/26)

- El título en header ahora es CE IPET 424 (sin puntos) y es un poco más pequeño
- El modal de navegación ahora es más ancho, menos alto, sin separación a la derecha y con border-radius únicament ene las esquinas de la izquierda
- Los modales y el acordeón ahora son más anchos y altos en celular
- El modal de navegación y el acordeón ahora usa el mismo fondo oscuro que los modales
- El acordeón ya no tiene borde ni sombra
- Los botones ahora tienen Capitalización en celular

### v0.60.2-alpha (21/12/26)

- Se reorganizó `main.js` para agrupar mejor las importaciones y cambiar la prioridad de arranque de funciones
- La carpeta `js/ui` se renombró a `js/components`, y `js/utils` a `js/general`. Se actualizaron las rutas
- `version.js` y `theme.js` fueron movidos a `general.js`
- Se eliminó `scrollspy.js` y su importación. La función fue movida a `main.js`
- Se movieron `initNavAside` y `updateLayout` fuera de `DOMContentLoaded`
- Ahora todos los archivos html tienen rutas absolutas desde la raíz (comenzando con /) para las importaciones de js, css, librerías, los enlaces a otras páginas y archivos
- Se aplicó el mismo cambio a enlaces de páginas dentro de componentes, y enlaces de iconos en `header.css` y `aside-nav.css`
- El título en header volvió a su tamaño anterior en PC
- Se actualizó `ARCHITECTURE.md`

### v0.60.3-alpha (22/12/26)

- Los títulos y secciones del Aside Nav tienen menos margen y separación
- Los botones de navegación entre páginas del Aside Nav tienen texto más pequeño
- Se reorganizaron los estilos del lector de pdf para celular, ajustando el header, título y botones
- El modal ahora mide 95% de ancho y alto en celular
- El botón de descanso del lector de pdf ahora dice Descanso: Sí/No
- Ahora únicamente el h1 y h2 tienen `lh-normal)`, los demás `lh-tight`
- Los label del input de volumen y controlador de texto ahora son más pequeños
- `button-small` ahora tiene fuente de texto al 80%
- El botón de scroll ahora es más pequeño
- El input de búsqueda ya no tiene el outline oscuro
- El texto del copyright ahora tiene opacidad 0.9
- Se eliminó el archivo `.nojekyll`
- Se actualizó `humans.txt`

---

## v0.59.0-alpha - Versión Principal (15/12/26)

Actualización de Accesibilidad, Clases y Reordenamiento

ACCESIBILIDAD

- Se agregó TITLE, ALT, ARIA-LABEL y ARIA-HIDDEN a casi todos los elementos interactivos que antes no tenían (botones, imágenes, logos, etc), con el objetivo de mejorar la accesibilidad web. Se quitaron algunos TITLE o ALT redundantes/innecesarios.

TIPOGRAFÍA Y FUENTES

- El elemento html ahora tiene tamaño de fuente dinámico con la función Clamp, variando desde 12 hasta 15px dependiendo el tamaño de la pantalla
- Se modificó el funcionamiento de `font-size.js` para modificar la escala de fuente en lugar del valor de la fuente (y que de esa forma sea adaptable a esta nueva función de Clamp)

CAMBIOS VISUALES

- Los logos del header ahora son más pequeños y ya no tienen `loading="lazy"`
- Menor separación entre los elementos del header, y se modificó el ancho de las columnas
- El título de la web ahora tiene menos espaciado entre letras
- Se invirtió el triángulo del botón de Abrir Panel de Widgets
- Se modificó el texto de placeholder del widget de Día cuando no hay ninguna efeméride
- La animación de aparición de tarjetas ahora dura 0.3s en vez de 0.4s
- Ahora el color de hover del botón del aside es oscuro transparente en lugar de con un color definido (igual que el ícono)
- Se modificaron las propiedades de las barras de scroll para adaptarse a navegadores modernos
- La barra de scroll es más angosta
- Los iconos del Quick Nav son un poco más pequeños
- Nuevo fondo del hero para el tema navideño
- El banner de sin conexión ahora tiene un nuevo icono se advertencia (insertado como un elemento ::before)
    - El icono se encuentra en la nueva carpeta `assets/img/icons/banners/`
- Nuevo estilo para el input de "Subir Archivo", similar a `button-small`

CLASES E IDS (HTML - CSS)

- Se renombraron casi todas las clases e ids de los componentes (footer, header, asides, modales, quick-nav y pdf-reader) incluyendo sus elementos internos. También se renombraron las clases e ids del loader, página `404.html` y las herramientas. - Los cambios principalmente se enfocan en que todas las clases inlcuyan el elemento principal al inicio, para mayor claridad y evitar tanta diversidad de clases. Asimismo, mayor coherencia en los archivos css

LIMPIEZA Y REORDENAMIENTO DE CÓDIGO

- La función de obtener el tiempo atmosférico de VD fue movida de `buttons.js` a `widgets.js` para mayor coherencia
- Las propiedades de ::selection ahora se encuentran en `typography.css`
- Los estilos del modo descanso ahora se encuentran en `accessibility.css`
- Los estilos del modo escala de grises ahora se encuentran en `themes.css`
- Se eliminó el código restante de la barra de progreso de lectura
- Se eliminaron propiedades redundantes o innecesarias de css
- Se eliminaron muchísimos espacios en todos los archivos css y js
- Se reordenaron muchas propiedades y selectores css, y se agregaron muchos comentarios de separación
- Se eliminó la función para estilizar o remplazar las imágenes de enlaces rotos (`main.js`) y los estilos correspondientes en `errors.css`
- Se eliminó `specific.css` y el contenido se movió a otros archivos
- Se actualizó humans, el `README.md` y el `ARCHITECTURE.md`

OTROS

- La carpeta `widget/` ahora es `widgets/`
- El botón de "Volver Arriba" ahora se encuentra en el footer en lugar de en cada página

### v0.59.1-alpha (15/12/26)

- Se cambió el funcionamiento del toast de Actualizar Página para que funcione correctamente
    - Anteriormente, el toast no aparecía hasta que la página ya estaba actualizada, lo cual no tenía sentido
- También hubo cambios en la función de `getVersion` en `version.js`
- Se corrigió el nombre de algunas clases en `modals.js`, ya que no se renderizaban correctamente los modales

### v0.59.2-alpha (15/12/26)

- Se actualizó la función de `updateMetaThemeColor` dentro de `themes.js` para que el color de la pestaña cambie dependiendo el modo de color
- Se agregó un color específico a cada tema en el diccionario de temas
- Ahora los botones de Alto Contraste y Modo Código muestran "Modo Claro" al estar activos
- El botón de Escala de grises y el de Modo descanso del lector de pdf, muestran un Sí/No alternable al final
- Se corrigieron unas clases de modales en `changelog.js`
- Se corrigió una línea en `modals.css` que hacía que cambiara el tamaño de fuente en lugar del espaciado de línea
- Se corrigieron unas rutas en el desusado `manifest.json`
- Se actualizó humans

### v0.59.3-alpha (15/12/26)

- Las tarjetas de Modal del header ahora miden 40% de ancho en pc
- Las tarjetas de Modal ahora miden 85% de ancho y 60% de alto en celular
- Las tarjetas de Header y Footer ahora miden 97% en celular
- Las tarjetas de Nav y Content ahora miden 95% en celular
- Estas tarjetas ahora tienen `width: 100%`
- `_header.html` ahora tiene dos contenedores: uno para el contenido de pc (actual) y otro para el contenido de celular (mobile, futuro)
    - El contenedor de celular de momento incluye un título abreviado, el logo del C.E. y tres botones: búsqueda, ajustes y menú
- El footer ahora tiene 2 columnas en celular (logo junto a Contacto, y Proyecto junto a Legal)
- La versión ya no tiene salto de línea: se encuentra junto al texto
- Se renombró `header-logo-container` a `header-pc-content`
- Nuevo icono `assets/img/icons/header/button-menu.svg`
- Se movió un estilo inline en el widget de efeméride, al archivo css correspondiente
- Se movieron algunas reglas responsive
- Se corrigió el id el botón de cerrar toast

### v0.59.4-alpha (16/12/26)

- Se eliminó la carpeta `.github/workflows/` y el archivo de despliegue
- Se eliminó el despliegue en GitHub Pages y la información relacionada en el Readme, debido a que no se utilizaba
- Se corrigió la ubicación de la función del clima en el Readme

### v0.59.5-alpha (16/12/26)

- Se agregó un media query para pc a la mayoria de archivos css que no tenían (todos los de `global/`, `components/`, `misc/`, y algunos de `base/`). Los no afectados son los de `modules/`
- Se separaron algunos estilos exclusivos de pc en estos media querys, y se quitaron de media querys estilos genéricos (sobre todo en los archivos de `layout/`)
- El tamaño mínimo de fuente en el clamp() es de 13px en lugar de 12px
- La tarjeta del Quick Nav ahora mide 85% en celular
- Las tarjetas de Content y Nav ahora miden 97% en celular, igual que el Header y Footer
- Se cambió el orden de importación de algunos archivos de `css/components`
- Se modificaron todos los comentarios de los archivos previamente mencionados, para mayor claridad y separación de secciones

### v0.59.6-alpha (16/12/26)

- Nuevos archivos en `components/`: floating-nav y modal-media-viewer (para componentes futuros)
    - Nuevos archivos css para estos nuevos componentes
- Los html ahora tienen los contenedores vacíos para estos nuevos componentes
- Los nav de los html ya no tienen el botón de menú
- Se corrigieron muchos nombres archivos que les faltaba la extensión o las comillas invertidas en ``CHANGELOG.md`
- Se actualizó `humans.txt`, el `README.md` y el `ARCHITECTURE.md`

### v0.59.7-alpha (17/12/26)

- Ahora todas las rutas en css, js, el search-index, manifest, admin, docs, readme y los módulos html son absolutas desde la raíz (comienzan con / y el nombre de la carpeta/archivo directo)
    - Se eliminaron todas las rutas relativas en los archivos mencionados
- El easter egg del mensaje de consola ahora se encuentra directamente en `main.js` en lugar de en `konami.js`
- Se renombró el id del formulario de acceso a Admin
- Se corrigió el id de los aside en `buttons.js`
- Se corrigió el id del botón de modo oscuro en `shortcuts.js`
- Se actualizó `humans.txt`

---

## v0.58.0-alpha - Versión Principal (11/12/26)

Actualización de SEO y Metadatos

- Se habilitó la indexación (`index, follow`) en las 20 páginas públicas
- Se abrió el acceso en `robots.txt`.
    - Se mantuvo excluida de los buscadores la página de error `404.html`.
- Se creó el archivo `sitemap.xml` con toda la estructura de rutas públicas del sitio.
- Se agregaron etiquetas Open Graph y Twitter Cards personalizadas en todas las subpáginas para mejorar la vista previa al compartir enlaces en redes sociales y WhatsApp.
- Nuevo `link rel="author"` en el index, para dirigir a `humans.txt`
- Se actualizó el `ARCHITECTURE.md`

---

## v0.57.0-alpha - Versión Principal (11/12/26)

HORARIOS Y CALENDARIO

- Resideño del panel de control de Horarios y Calendario
    - El formato y descarga se encuentran en la barra superior, así como la selección de Vista en Calendario
    - Nuevas opciones de personalización: Bordes y Color de Borde para ambos
    - Checkboxes para resaltar feriados, sábados o domingos en el Calendario (conectado con `holidays.json`)
    - Nuevo botón en ambos para restablecer los estilos por defecto una vez modificado
    - El botón de personalizar ahora solo dice Abrir panel
    - Se modificó el nombre de descarga, ahora usa espacios en vez de guiones bajos
    - En el nombre de descarga del horario ahora usa una variable de año dinámica
    - Nuevas variables y estilos en `schedules.css` y `calendar.css` para controlar los nuevos cambios
    - Muchos cambios en `schedules.js` y `calendar.js`
- El horario ahora muestra un header con el nombre del curso, división, turno y especialidad
- Las tarjetas de mes ahora usan color fijo en lugar de un gradiente
- Se eliminaron muchas abreviaturas en nombres de materias y se corrigieron suplentes en `schedules.json`

GENERADOR QR

- El estilo por defecto del qr del generador ahora es más cuadrado y color azul oscuro
- Nuevo botón para restablecer los estilos por defecto una vez modificado
- El panel de opciones ya no está abierto por defecto
- Se arreglaron las clases e id del qr que impedían la edición
- Varios cambios en `qr-code.css` y `qr-code.js`

SUBPÁGINAS

- Nueva subpágina: Exámenes y coloquios, para visualizar horarios, fechas y profesores de mesas de examen, coloquios y previas, con opción de buscar y filtrar (el contenido es placeholder aún)
- Esta página es accesible desde la sección de Escuela en el nav
- La subpágina de horarios ahora es accesible desde la sección Escuela y su icono fue modificado
- Se modificó completamente el contenido de `nosotros.html`, ahora basándose únicamente en la información del Estatuto del C.E.
- Se modificaton muchos títulos del loader:
  index: Inicio en lugar de ¡Bienvenido al sitio!
  contacto: Contacto y Redes en lugar de Contacto
  horarios: Horarios Escolares en lugar de Horarios
  proyecto-web: Sobre el Sitio Web en lugar de Proyecto Web
  transcriptores: Transcriptores de Texto en lugar de Transcriptores

HEADER y FOOTER

- Ahora el botón de Admin abre un modal que pide una clave, en lugar de dirigir directamente a `admin/index.html`
- La clave no es de difícil acceso; este camibio tiene como objetivo mantener coherencia entre los demás botones del header y evitar la entrada por accidente a este apartado
- El qr del modal de Compartir ahora es más oscuro
- Ahora los iconos del footer son un elemento `::before` igual que los dle Header dropdown, por lo que cambian de color igual que el link y tienen una pequeña animación de agrandamiento
- El logo commpleto ahora tiene la misma animación de hover que los logos del header
- Se modificó el gradiente de fondo del footer en modo claro
- Nuevo icono en `assets/img/icons/footer` para el link del Código de Conducta

QUICK NAV

- Nuevos botones en el Quick Nav: Exámenes y Horarios
- Ahora la grilla del Quick Nav es de 4 x 3
- La navegación ahora distingue entre las teclas de Izquierda/Derecha y las de Arriba/Abajo para una mejor navegación
- Los botones ahora se achican más al haver focus para destacar más la navegación

WIDGETS

- Más de 40 nuevas Frases diarias y más de 40 Datos curiosos para los widgets
- El contenido de los widgets ya no se capitaliza automáticamente
- `facts.json` tiene un nuevo campo de Categoría para cada dato. La categoría se muestra en un nuevo badge en el widget
- Nuevo botón para copiar el dato curioso en wl widget
- El botón de Otro dato ahora solo dice Otro, y ambos tienen la clase de `button-small`

OTROS

- Nuevos disfraces navideños de la Mascota, los cuales son actualizados desde `themes.js`
- Se modificaron todos los colores y variables del tema Navideño
- El controlador de texto ahora usa las variables del inputen lugar del botón
- Se movieron los estilos del controlador de texto a `header.css`
- Los input y select ahora tienen una pequeña animación como los botones
- Los select ahora tienen un color suave al hacer hover
- Nuevas opciones de búsqueda, para la nueva subpágina y los pdf con rutas actualizadas
- Se agregaron los feriados de 2027 en `holidays.json`
- Se eliminó la barra de progreso de lectura del header
- Se eliminó una función obsoleta de `buttons.js` la cual iba a servir para el botón de resetear estilos
- Se renombraron algunas clases
- Se reordenaron las subpáginas del `README.md` y se actualizó humans

### v0.57.1-alpha (11/12/26)

- El qr descargado ahora incluye la dirección web abreviada en el nombre, en lugar de solo "Código QR"
- El panel principal de opciones del QR ahora muestra la vista previa del nombre del archivo
- Los modales ahora tienen altura máxima
- Se actualizó el `ARCHITECTURE.md`

---

## v0.56.0-alpha - Versión Principal (07/12/26)

- Las subpáginas ahora siguen una estética dinámica similar a la del Index, con nuevos estilos manejados desde `css/misc/subpages.css`:
    - Se añadieron badges en las esquinas (`.sp-corner-badge`) y píldoras inline (`.sp-inline-pill`) en los heroes, secciones y tarjetas
    - Se aplicaron clases base del sistema de subpáginas (`.sp-main`, `.sp-hero-card`, `.sp-card` y `.sp-hero-title`) manteniendo intacto el contenido original, formularios, audios, PDFs.
    - Se sumaron clases en `subpages.css` para estructuras divididas en el hero (`.sp-hero-split`), marcos de iframes (`.sp-frame-box`), filas de botones/acciones (`.sp-action-row`), grillas compactas (`.sp-compact-grid`), tarjetas a ancho completo (`.sp-wide-card`) y bloques inline para la mascota (`.sp-mascot-inline`)
    - Se agregó adaptación responsive en `subpages.css` para apilar el contenido de `.sp-hero-split` en pantallas menores a 820px
    - Se incorporó la mascota flotante (`.sp-mascot-float`) en distintas secciones según cada página (`hello.svg` en contacto y nosotros, `happy.svg` en creditos y proyectos, `normal.svg` en escuela y tramites, y `wow.svg` en herramientas y recursos)
- Nuevo modo estacional: Patrio, el cual se activar automáticamente en las fechas como la Semana de Mayo, Día de la Bandera y de la Independencia
    - Los colores de la paleta y la distribución aún son placeholder
- Se agregó contenido placeholder a las subpáginas vacías `noticias.html`, `proyecto-web.html`, `aviso-legal.html` y `feriados-y-efemerides.html`,
- Cambios en `themes.js`: Ahora también modifican el logo completo del footer y el disfraz de la mascota
    - El logo completo del C.E. fue movido a `assets/img/logos/full` y ahora hay variaciones para los diferentes temas
- Nuevo botón en el Quick Nav para acceder a Feriados y Efemérides
- El aside de novedades ya no incluye todos los botones de opciones. De momento, únicamente un título de "Noticias recientes"
- Se arreglaron algunos estilos de `home.css`
- Nuevo archivo `css/components/pills.css`, vacío de momento
- Se renombraron los svg del Quick Nav a español
- Se renombraron las clases e ID de todos los botones de tema
- Se eliminó la carga de hojas de estilo obsoletas en `styles.css`
- Nuevo gradiente para el modo Arg
- Se actualizó el `ARCHITECTURE.md`, `README.md` y humans

---

## v0.55.0-alpha - Versión Principal (03/12/26)

- El modal de configuración ahora está dividido en dos columnas: Sonido (2 opciones) y Visual (3 opciones)
- Nuevo botón en este modal, para desactivar los gradientes aleatorios de las tarjetas
    - Cambios en `gradients.js`
- Nuevo slider en este modal, para controlar el volumen de sonido del sitio
    - Cambios en `sound.js`
    - Cambios en `buttons.js`
- Los enlaces del nav ahora se destacan a medida que se hace scroll por la página, con la nueva función en `js/utils/scrollspy.js`
- Los enlaces del Header ahora incluyen un icono a la izquierda para destacar mejor cada enlace
    - Estos iconos y los enlaces tienen nueva animación al hacer hover
- Ahora el botón de la mascota, botones de cerrar y enlaces del header tienen sonido
- Nuevas animaciones de hover más complejas para los logos, enlaces y botones del header
- Nuevo atajo de teclado Ctrl + K para abrir el buscador del sitio
- Se intensificaron los gradientes fijos por defecto
- El borde de los botones e inputs ahora es más oscuro
- El botón de volver arriba y la barra de progreso de lectura ahora son lila
- Nueva subpágina `feriados-y-efemerides.html`, vacía de momento, accesible desde el header y el buscador
- Ahora el botón de modo descanso incluye Sí / No al actaivarse o desactivarse
- Nueva variable para el color de fondo del botón de cerrar modal (ya no usa la misma que el botón del header)
- Las letras en modo código tienen menos separación
- El subtítulo del header ahora comienza con "Sitio" en lugar de "Portal"
- Reorganización de `header.css` debido a su extensión
- Se arregló el formato de muchos nombres de archivos en el `CHANGELOG.md` agregando comillas invertidas
- Se renomrbaron muchas clases del header y botones, y se crearon algunas nuevas
- Los svg de los botones del header fueron renombrados para incluir button- al inicio
- Los svg del footer fueron renombrados para incluir link- al inicio
- `terminos.html` ahora incluye el modal de lectura de pdf
- Se actualizó el README, el `ARCHITECTURE.md`, `humans.txt` y `robots.txt`

## v0.55.1-alpha (03/12/26)

- Se renombró la clase del botón de Cerrar Modal del header para solucionar el conflicto con el otro botón de cerrar modal

---

## v0.54.0-alpha - Versión Principal (02/12/26)

- Rework del Index (página principal):
    - Todo el contenido anterior fue removido
    - Ahora las diferentes tarjetas dan información sobre el sitio completo y dirigen a las subpáginas
    - Organización y dinamismo con `css/modules/home.css` y `js/modules/home.js`
    - Nuevas variables únicas en `home.css` para controlar tamaños únicos del Index (de momento)
    - El título de la pestaña volvió a tener Inicio antes del sufijo
    - Aparece la mascota por primera vez en una página regular
    - Aclaración: el plan es seguir reworkeando las subpáginas con la misma estética que el index
- Los gradientes de modo claro y rosa ya no incluyen el celeste más oscuro, y el de modo oscuro ya no incluye el azul más oscuro
- Se arregló el tamaño del modal de navegación rápida
- Las tarjetas de secciones y subsecciones tienen mayor padding
- Se actualizó el `ARCHITECTURE.md`, `humans.txt` y `robots.txt`

---

## v0.53.0-alpha - Versión Principal (02/12/26)

- Nueva subpágina de herramienta: Transcriptores de Texto (Código Morse y Braille)
- Se encuentra en `transcriptores.html` y es accesible desde el menú el Header
    - Funciona con los nuevos archivos `transcribers.css` y `transcribers.js`
    - Permite transcribir texto a Código Morse o Braille y viceversa, y copiar el resultado
- Los enlaces de navegación del Header ahora tienen un título más extenso
- Se actualizó el `ARCHITECTURE.md` y el README
- Nuevo icono de advertencia en `assets/img/icons/` para incluir en el futuro en el Banner de Sin Conexión

### v0.53.1-alpha (02/12/26)

- Nueva variable de color para los elementos de info en la subpáginas de herramientas
- Se corrigieron muchos estilos en modo Oscuro, Alto Contraste y Código en las recientes subpáginas
- Nuevas clases para manejar estos colores

### v0.53.2-alpha (02/12/26)

- El menú de `herramientas.html` ahora dirige a las diferentes tarjetas de herramientas
- Nueva tarjeta en `herramientas.html` para acceder al Transcriptor
- Nueva opción de búsqueda para el transcriptor de texto
- Se corrigió el enlace de búsqueda del Editor de Texto

### v0.53.3-alpha (02/12/26)

- Ahora `escuela.html` incluye el mapa de placeholder y `tramites.html` todos los pdf descargables
- Nuevo archivo `css/misc/home.css` vacío de momento

---

## v0.52.0-alpha - Versión Principal (30/11/26)

- Nueva subpágina de herramienta: Herramientas de Texto (editores y contadores)
- Se encuentra en `editor-texto.html` y es accesible desde Herramientas o desde el menú el Header
    - Funciona con los nuevos archivos `text-tools.css` y `text-tools.js`
    - Permite personalizar quitar espacios y líneas, cambiar la capitalización, entre otras
    - Posee contador de caracteres, líneas, tiempo estimado de lectura, etc
- Los enlaces del nav ya no usan transform al hacer hover sino que se les pone un nuevo subrayado con animación
- Nueva animación para los acordeones desplegables
- Nueva opción de búsqueda para el Editor de Texto
- Se agregó un color a los gradientes de modo claro y oscuro
- Se cambió el texto y label del botón de Personalizar en Horarios y Calendario
- Se agregó outline a muchos objetos que faltaban en modo Alto Contraste
- Se quitó el border-radius a muchos elementos que aún lo tenían en modo Código
- Se modificaron algunos colores en alto contraste, modo código y oscuro que antes eran iguales al modo claro
- Se renombraron muchas clases en calendario, qr, header y horarios para mayor consistencia
- Nueva clase en la flecha del botón de scroll
- Se cambió el color del icono del botón del aside
- Se eliminaron variables innecesarias y se agregaron otras en el header
- Los archivos `scrollbar.css`, `pdf-reader.css`, `quick-nav.css` y `loader.css` se movieron a la nueva carpeta `css/global` ya que son elementos únicos que no se reutilizan
- Se actualizaron las rutas
- Se añadieron nuevas clases a los select, inputs numéricos y de color
- Se modificaron los estilos del input de color
- Los estilos de los select, inputs numéricos y de color ahora se encuentran en `inputs.css`
- Se eliminó el `user-select: none` a los títulos y textos
- Se actualizó el `ARCHITECTURE.md`

### v0.52.1-alpha (30/11/26)

- Se agregó border-radius y se eliminó el borde interno de los `input[type="color"]`

---

## v0.51.0-alpha - Versión Principal (29/11/26)

- Nueva subpágina de herramienta: Generador de QR personalizable y descargable
    - Se encuentra en `generador-qr.html` y es accesible desde Herramientas o desde el menú el Header
    - Funciona con los nuevos archivos `qr-code.css`, `qr-code.js` y la nueva librería `qr-code-styling.min.js`
    - Permite personalizar margen, fondo, colores, formas e incluir un logo en el centro
    - Tres opciones de descarga: png, jpeg y svg
    - La subpágina tiene una estructura muy similar a Horarios y Calendario
- Nuevo botón en el modal de "Compartir Sitio" el cual genera un código QR de la página donde se encuentra
- Nuevo índice de búsqueda para acceder al generador QR
- El grid de tarjetas ahora tiene menos separación
- Se actualizó `humans.txt` y el `ARCHITECTURE.md`

### v0.51.1-alpha (29/11/26)

- Se quitó el outline rojo de los elementos (error)

---

## v0.50.0-alpha - Versión Principal Mayor (26/11/26)

- Las tarjetas de que antes manejaban gradientes fijos ahora tienen gradientes aleatorios, con colores y angulos diferentes gracias a una nueva función
    - `js/utils/gradients.js` maneja las paletas de degradé por tema y tiene funciones para randomizar y reiniciar los gradientes
- Nuevo modal de navegación rápida para moverse entre subpáginas
    - Se accede con Alt+Q y con las flechas se navega. Al soltar, se abre la subpágina
- Nuevo botón de navegación en el header, llamado UTILIDADES desde el cual se accede a los módulos de herramientas
- Se reordenaron los enlaces del Header
- Ahora los Widget tienen un color más oscuro al hacer Hover
- Se cambió el color de selection, y la opacidad del fondo en algunos temas de color
- Ahora el color de Hover del botón del Aside es transparente
- Los botones de navegación del header ahora tienen el fondo más oscurecido al hacer hover
- Ahora el contenedor de Horarios tiene una altura mínima para evitar que colapse el layout
- Se cambió un poco el toast de Easter Egg
- El modal de lectura de pdf ahora está en su propio componente html en lugar de en el footer
- Los estilos del modal de lectura de pdf ahora están en su propio archivo `pdf-reader.css` en lugar de `modals.css`
- Nuevos archivos `_modal-quick-nav`, `gradients.js`, `quick-nav.js` y `quick-nav.css`
- Carpeta `assets/img/icons/quick-nav` para los iconos del modal de navegación
- Ruta del favicon en `admin/index.html` arreglada (ahora se muestra)
- Se eliminó alguna información innecesaria del README

### v0.50.1-alpha (28/11/26)

- Ahora más elementos tienen outline en el modo de alto contraste, y se quitó el border-radius a más elementos en modo codigo
- Los colores del modal de pdf ahora se manejan con variables y son diferentes en cada tema
- Nuevo botón de Generar QR en el modal de Compartir Sitio (sin función de momento)
- Se renombraron algunas clases del header, el modal de pdf y de navegación rápida para mayor consistencia
- Se actualizó el `ARCHITECTURE.md`

### v0.50.2-alpha (28/11/26)

- Se actualizó `MILESTONES.md` y se corrigió una línea del `CHANGELOG.md`

---

## v0.49.0-alpha - Versión Principal (24/11/26)

- Nuevo modal del header: Información, para conocer atajos de teclado e info general
- Se reworkeó toda la documentación del proyecto:
    - `ARCHITECTURE.md` actualizado
    - `CHANGELOG.md` todas las versiones incluyen fecha
    - `README.md` más completo, sin emojis y con más secciones
    - `CONTRIBUTING.md` más claro y simplificado
    - `ROADMAP.md` actualizado y mejorado
    - `CODE_OF_CONDUCT.md` mejorado y completado
    - `PULL_REQUEST_TEMPLATE.md` simplificado
    - `MILESTONES.md` nuevo archivo con hitos en el desarrollo
- Nuevas subpáginas `aviso-legal.html` y `proyecto-web.html`, vacías de momento
- Nuevo botón de navegación en el header, PROYECTO, para acceder a créditos, proyecto web y aviso legal del sitio
- El botón de Expandir en el lector de pdf ahora está junto al de Cerrar
- Los botones de navegación del Header ahora tienen un sutil color de fondo
- Nuevo atajo de teclado para el panel de Info
- Nueva opción de búsqueda para acceder a `MILESTONES.md`
- Se corrigieron muchos enlaces al repositorio en la documentación
- Los estilos del TOAST de actualizar ahora están en `toasts.css`

---

## v0.48.0-alpha - Versión Principal (21/11/26)

- Nuevo panel de Administración del sitio (en proceso todavía)
- Se accede desde un nuevo botón en el header
- Nuevo botón de Info en el header (sin función aún)
- Nuevos archivos en `admin` para controlar la administración de archivos json del sitio
- Nuevo formato en algunos archivos json
- Se movió el repositorio a una organización a nombre del C.E. IPET 424
- Se actualizaron los enlaces del `README.md` y `search-index.json` a la nueva ubicación del respositorio
- Se arregló un enlace del README

### v0.48.1-alpha (21/11/26)

- Versión de DecapCMS corregida

### v0.48.2-alpha (21/11/26)

- Correción: se agregaron más campos a `admin/config.yml`
- Se agregó meta-description, favicon y se cambió el título de pestaña a `admin.html`
- Se actualizaron los enlaces a Github en el footer
- Se redujo el contenido de `PULL_REQUEST_TEMPLATE-md`

### v0.48.3-alpha (21/11/26)

- Se agregó una Media Library en `admin/config.yml`, conectándose con la nueva cuenta de Cloudinary

---

## v0.47.0-alpha - Versión Principal (15/11/26)

- Se personalizó la meta tag de Description para todas las subpáginas
- Los archivos `schedules.css`, `calendar.css`, `controls.css` y `members.css` se movieron a `css/modules/` y se quitaron de la importación de `styles.css`
- Ahora se importan únicamente en las páginas donde se utilizan
- Los archivos `schedules.js`, `calendar.js` y `members.js` se movieron a `js/modules/` y se quitaron de la importación de `styles.css`
- Ahora se importan únicamente en las páginas donde se utilizan
- Se renombró `secret.css` a `extras.css`
- Se reworkeó la función para subir los asides al llegar al footer
- Se actualizó `humans.txt` y el `ARCHITECTURE.md`

### v0.47.1-alpha (21/11/26)

- Ahora `404.html` no tiene header ni footer
- Encima del título de 404 Error, ahora hay una nueva ilustración de la mascota
    - Esta es la primera vez que aparece la mascota oficialmente en el sitio web
- El título de 404 Error ahora es más pequeño

---

## v0.46.0-alpha - Versión Principal (15/11/26)

- Se reworkeó la función de los atajos de teclado
- Se cambiaron todos los atajos de teclado y se eliminaron otros
    - Eliminados: modo código, escala de grises, alto contraste, desactivar sonido y animaciones
    - Mantenidos: modo oscuro, modo descanso, copiar link, abrir asides (todos modificados)
    - Nuevos: abrir panel de configuración, temas, búsqueda, accesibilidad y compartir
- Nueva sección en `nosotros.html` con los integrantes del C.E. (nombre, curso y cargo)
- Archivos `members.css` para las tarjetas, `members.js` y `members.json` para guardar y mostrar los nombres
- El título de pestaña de `404.html` ahora no incluye el sufijo de Centro[...]
- El título de `404.html` ahora es 404 Error
- Carpeta `assets/img/gallery/members` con imágenes placeholder de los miembros del C.E.
- Carpetas vacías futuras `assets/img/gallery/school` y `/icons/buttons`
- Se corrigió el nombre de los mapas svg
- ID de `button-theme` ahora es `button-dark` en todas las funciones

---

## v0.45.0-alpha - Versión Principal (11/11/26)

- Nuevo modal de búsqueda, accesible desde un nuevo botón del Header
    - Se pueden buscar subpáginas, pdfs, herramientas y documentación
- Nueva función en `header.js` para manejar el buscador
- Archivo `data/search-index.json` para guardar las búsquedas y palabras clave
- Ahora los botones tienen `display: inline-block` y se pueden separar mejor
- Se agregó la clase de `section-card` a la tarjeta de `404.html`
- Se quitó la animación de Scroll Reveal de los botones
- Se agrandó el tamaño de fuente de la hora de los horarios

### v0.45.1-alpha (11/11/26)

- Se eliminó la tarjeta de navegación de todos los html (la última)
- Se actualizó el `ARCHITECTURE.md`

### v0.45.2-alpha (13/11/26)

- Ahora los input tienen el mismo `border-radius` que los botones
- Se arregló la tarjeta del Calendario agregando nuevos estilos

---

## v0.44.0-alpha - Versión Principal (11/11/26)

- Nueva función de lectura nativa de pdfs dentro del sitio
    - Las tarjetas de pdf ahora tienen un botón de LEER PDF junto al de DESCARGAR
    - Abre un modal con el nombre del pdf, botón de cerrar, expandir y modo descanso y opciones nativas del lector de pdf
- Ahora más secciones de pdfs se muestran como `grid-cards`
- Los botones ahora tienen también la animación de Scroll Reveal
- El formulario de Google ahora tiene un botón para abrir en una pestaña nueva
- Se modificó el autor y título de todos los pdf (en los metadatos)
- Archivo `js/ui/pdf-reader.js` para controlar la lectura de pdf

---

## v0.43.0-alpha - Versión Principal (10/11/26)

- Nueva animación de "Scroll Reveal" para las tarjetas del sitio
- Nuevos efectos para el botón de cerrar modal (header)
- Se agregaron las efemérides más importantes nacionales / mundiales a `days.json`, visibles desde el widget de efemérides
- Nuevo campo en `days.json`: TIPO, para separar entre Nacionales y Mundiales
- Nueva carpeta `docs/` en la raíz, la cual contiene los archivos ARCHITECTURE, CONTRIBUTING y ROADMAP
- Archivo `js/utils/animations.js` para manejar las animaciones de Scroll Reveal
- `ARCHITECTURE.md` actualizado

---

## v0.42.0-alpha - Versión Principal (08/11/26)

- El número de versión ahora se maneja desde `version.json`
    - Los archivos de README, footer y modals ahora tienen automatizado el numerado de versión
- La función para extrar los cambios del `CHANGELOG.md` fue movida a `js/utils/changelog.js` y se rescribió gran parte de la función
- Los estilos del modal de novedades ahora se encuentran en `modals.js`
- Se agregó el atributo `defer` a la importación de librerías en calendario y horarios
- Se corrigió el contenedor de los aside en calendario y horarios
- Los easter eggs ahora se encuentran en archivos individuales dentro de `js/extras/` y se exportan desde `extras.js`
- La carpeta `data/` ahora se encuentra en la raíz del proyecto
- Se actualizaron las rutas
- La clase `content-card` se renombró a `main-content`
- Se actualizó el `ARCHITECTURE.md`

### v0.42.1-alpha (08/11/26)

- Se cambió el color de hover de los links del nav y el footer
- Se cambió el color y la altura de línea de algunos elementos del modal de novedades
- Se corrigió el término Beta por Alpha en este modal

### v0.42.2-alpha (09/11/26)

- Se renombraron la mayoría de svg de la mascota
- Se agregaron app icons temáticos

### v0.42.3-alpha (09/11/26)

- Nuevo toast para reiniciar la página si hay una nueva versión disponible
- Archivo `toasts.js` para controlar su funcionamiento
- Se actualizó el README

### v0.42.4-alpha (09/11/26)

- Se cambiaron algunos estilos del nuevo toast
- Se cambiaron los colores de los botones

### v0.42.5-alpha (09/11/26)

- Se arregló el color de fondo del toast

### v0.42.6-alpha (10/11/26)

- Nuevo link al Código de Conducta del sitio en la columna LEGAL del footer
- El footer es un 2% más ancho
- Se cambió de nuevo el color de los botones y el borde del input
- Se actualizaron todos los archivos de logos e iconos (sin casi cambios visuales)
- Se renombraron algunos archivos de logos
- Nueva carpeta `assets/img/logos/channel` con los logos del canal de WhatsApp

### v0.42.7-alpha (10/11/26)

- Se cambiaron unos estilos del toast

---

## v0.41.0-alpha - Versión Principal (08/11/26)

- Se actualizaron completamente los Términos y Condiciones
- Se agregó la subpágina `noticias.html` (vacía de momento) para evitar los enlaces rotos
- En el `CHANGELOG.md`, los números de versiones ya no incluyen corchetes
- Corregidos muchos errores de ortografía en varios archivos
- Se actulizó el `ARCHITECTURE.md`

---

## v0.40.0-alpha - Versión Principal Mayor (07/11/26)

HEADER Y NAVEGACIÓN

- Estructura del header renovada: logos juntos, título más hacia la izquierda, nuevas columnas con menús y botones.
- El header ahora es más bajo y más ancho.
- Se achicó el tamaño de los logos e iconos del header.
- Se agregaron modales con opciones a los botones del header (son los mismos que el aside-config pero divididos).
- La barra de progreso de lectura es más fina.
- Se agregó el archivo `header.js` para renderizar los modales.
- Se unificó el color de fondo de los modales nuevos y ya existentes
- El fondo de los modales ya no tiene blur.
- Se movió el botón de Modo Daltónico a Accesibilidad.
- Se cambió la clase del botón de Modo daltónico.
- Se agregó una pequeña animación de hover a los enlaces del nav.
- Se quitó el padding del nav de subpágina y ahora tiene position sticky al hacer scroll.
- Iconos en `assets/icons/header`.
- Svg de lupa para un botón futuro

ESTRUCTURA

- Ahora la etiqueta MAIN tiene la clase e ID de `content-card` en lugar de un `div` fuera de main.
- Se eliminó el color, padding y sombra de la `content-card`. Ahora actúa solo como contenedor invisible.
- Se renombró el `aside-config` a `aside-news` y el `aside-news` a `aside-widgets`.
- Se renombraron las respectivas clases, IDs y rutas.
- Se cambió el padding del aside, y ahora son más altos.

FONDO Y TEMAS

- Se cambió el fondo liso del sitio por una textura tecnológica infinita, en el modo Claro, Oscuro, Daltónico, Código y Alto Contraste.
    - El modo rosa usa el del modo claro y el de los demás temas aún no cambió.
- Se cambiaron varios colores en modo claro.
- Se actualizaron los celestes del modo rosa para ir acorde con el nuevo modo claro.
- Se cambiaron algunos colores y se arreglaron los border-radius del modo código.
- Se cambió cómo se maneja la fuente de texto en el modo código.
- El botón del aside ya no está redondeado en modo código.
- Ahora los colores del modo código, daltónico y alto contraste se manejan con variables.
- Se eliminaron los favicon temáticos, dejando únicamente el de modo claro y oscuro.
- Los favicon de modo claro / oscuro están más simplificados.
- Se actualizacon las rutas.

CURSORES

- Ahora el sitio usa nuevos cursores en formato `.cur` y son los mismos para modo claro / oscuro
- Se eliminaron los cursores svg antiguos y se actualizaron las rutas y variables de cursores

CAMBIOS VARIADOS

- Las tarjetas de descarga de la primer sección del Inicio ahora están organizadas en un grid de 2 columnas
- Los párrafos ahora tienen `text-wrap: pretty` y los encabezados `text-wrap: balance`
- Las tarjetas y los widgets tienen más `border-radius`
- Se actualizó la función de `sounds.js` para incluir nuevos elementos y botones.
- Se intentó corregir el iframe de la subpágina escuela.html.
- Se arregló el enlace del Google Maps en escuela.html.
- La página `terminos.html` ya no incluye los asides.
- Se eliminó el modal de aceptar términos en `terminos.html`.
- Se eliminaron muchos comentarios / Se modificaron otros.
- Se cambió el título del widget de datos.
- Se cambió la puntuación de unos datos de `facts.json`.
- Se cambió el nombre de una función.
- Se eliminó la función de `initPageTitle` ya que daba muchos problemas.
- Se corrigió una badge del README.

### v0.40.1-alpha (08/11/26)

- El título de pestaña del index ya no incluye "Inicio"
- La clase `grid-tarjetas` se renombró a `grid-cards` y está mejor trabajda desde css
- Se agregó este estilo de tarjetas cuadradas a varias secciones en subpáginas
- Se cambió el gradiente de fondo del footer, haciéndolo más oscuro
- El spinner de carga es más grande y ancho
- Se actualizó el `ARCHITECTURE.md` y archivos

### v0.40.2-alpha (08/11/26)

- Se eliminó la función `renderLoader` debido a problemas con la carga de estilos
- Ahora cada archivo html tiene su propio loader con contenido personalizado
- Se cambiaron muchos comentarios
- Se agregó la fuente Lora a la personalización del horario y calendario
- Se renombraron algunos ids en js
- Se agruparon las funciones de `dyslexia.js` y `animations.js` en `accessibility.js`, ahora se exportan/importan desde ahí
- Estos archivos fueron eliminados
- Se corrigió el div con clase content-card en `horarios.html` y `calendario.html`
- Se actualizó `humans.txt`

---

Versiones anteriores: ver [CHANGELOG-ALPHA.md](/docs/CHANGELOG-ALPHA.md).
