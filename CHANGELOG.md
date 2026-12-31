# Historial de Cambios (Changelog)

## Todos los cambios notables y parches de este proyecto son registrados en este archivo.

---

## v0.63.0-alpha - Versión Principal (30/12/26)

Actualización de Administración y Noticias

PANEL DE ADMINISTRACIÓN

- Ahora los coloquios, los exámenes y los horarios son editables desde el panel
- El search index ahora también es editable y se cambió la estructura de los items
- Se agregó una estructura de items a `faqs.json` y `events.json`, que ahora también son editables desde el panel
- Las colecciones en `admin/config.yml` ahora están por orden alfabético del título

NOTICIAS

- Se agregó una estructura a `news.json` y ahora es editable desde el panel
- Se cambió la estructura de `noticias.html` para mostrar noticias reales insertadas desde el json de noticias
- La sección ahora debería mostrar tarjetas con las noticias con título, subtitulo, imagen, categoría, fecha y un botón para leer el cuerpo y compartir la noticia
- Nuevos módulos `news.js` y `news.css` para esta subpágina
- Nuevo script en `admin/index.html` para asignar un id a las noticias nuevas

OTROS

- Nuevas secciones en `CONTRIBUTING.md` explicando brevemente el funcionamiento del panel de administración y el buscador del sitio
- Se actalizó una función de `header.js` para adaptarse a la nueva estructura del search index
- Nuevo doc `GUIA-PANEL-ADMIN.md` para explicar detalladamente el uso y reglas del panel de administración
- Se eliminó el campo "mesa" en `exams.json`
- Se cambió "A confirmar" por "Mañana / Tarde" en el campo Turno de ``coloquios.json`
- Se eliminó `team.json`
- Se actualizó `humans.txt`, `ARCHITECTURE.md`, `README.md` y las fechas de `sitemap.xml`

### v0.63.1-alpha (30/12/26)

- La función de `initNews` ahora se inicializa al final del archivo `news.js` (anteriormente no se iniciaba)

### v0.63.2-alpha (31/12/26)

- Se cambió completamente la apariencia de las tarjetas de noticias
    - Ya no están contenidas en una tarjeta todas juntas
    - Ya no tienen gradiente aleatorio
    - El título y subtítulo se encuentran alineados a la izquierda, debajo la fecha y el cuerpo también a la izquierda
    - El cuerpo se muestra por defecto hasta cortarse, y se amplía con el botón de Leer más
    - La tarjeta pro defecto se ajusta al tamaño de la imagen (la cual mantiene su proporción en lugar de un tamaño fijo)
    - El botón de Leer más ahora tiene estilo de texto, y cambia dependiendo de si se le dio clic o no
    - Ahora el botón de compartir se encunetra a la misma altura que el de Leer más, y es un icono en lugar de un botón por defecto
    - La etiqueta de categoría ahora no es ovalada
- Muchos cambios en `news.css` y `news.js`
- La página de noticias ya no tiene nav ni título tipo hero
- Nuevo archivo `eventos.html` para una futura página
- Ahora el modal de temas tiene una clase para que se acomode en dos columnas, y el de configuración una clase diferente para que se acomode en tres columnas
- Ahora estos modales tienen 2 columnas en celular
- Ahora los preview de archivos tienen cursor: zoom-in

### v0.63.3-alpha (31/12/26)

- Nuevos links en el menú y el quick nav, hacia `eventos.html` y nuevos svg para estos links
- Nueva opción de búsqueda para `eventos.html`
- Archivos `events.css` y `events.js` vacíos de momento
- `controls.css` se movió a `css/components/` y ahora se importa en `styles.css`
- Se eliminó la importación de este archivo en calendario, editor de texto, coloquios, generador qr, horarios y transcriptores
- Se quitó la tarjeta de horarios de `herramientas.html`
- Se cambió la categoría y algunas palabras clave del generador de horarios en `search-index.json`
- Se actualizó `ARCHITECTURE.md` y las fechas de `sitemap.xml`

### v0.63.4-alpha (31/12/26)

- Se reorganizó la carpeta `assets/img/icons` en carpetas semánticas en lugar de carpetas por componente/elemento
    - `actions/`: contiene los iconos de `header/` que son botones, y nuevos iconos de botones para el futuro
    - `social/`: contiene los iconos de `footer/`
    - `nav/`: contiene los iconos de `quick-nav/` y `header/` que pertenecen a enlaces
    - `decor/`: contiene los iconos de `widget/` y `banners/`
- Se actualizaron todas las rutas
- Se quitó el sufijo button- en los botones del header
- Se quitó el sufijo link- en los iconos del footer
- Los iconos de los widgets y del banner fueron renombrados a su contenido real en lugar del nombre del widget/banner

### v0.63.5-alpha (31/12/26)

- Ahora los iconos de los widgets, del quick nav y los botones del header se manejan con mask-image, permitiendo personzaliar su color según el tema
    - Muchos cambios en sus html y css para ajustar estos cambios
- Estos tres grupos de iconos ahora son un poco más oscuros
- Los cuadritos del quick-nav ahora se agrandan al hacer hover/focus en lugar de achicarse

### v0.63.6-alpha (31/12/26)

- Se eliminaron los iconos de navegación exclusivos del quick nav
- Los iconos del header ya no incluyen el prefijo nav- por lo que también son utilizados por el quick nav
    - En consecuencia, algunos iconos del quick nav fueron cambiados
- Se eliminó un color de la paleta 1 de modo claro y dos colores de la paleta 1 de modo oscuro (`gradients.js`)
- La tarjeta del quick nav ya no tiene una altura fija
- Se actualizó `ARCHITECTURE.md`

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

### v0.62.4-alpha (29/12/26)

- Nuevos archivos `sw.js` y `pwa-install.js` para manejar en un futuro la instalación PWA y el Service Worker de la web
- Nueva columna en el modal de configuración: Web, la cual de momento tiene un botón de Instalar App (inhabilitado) y n botón para desactivar la aparición del modal de novedades
- Cambios en `modals.js` para aplicar que este botón funcione
- Las versiones anteriores a la 0.50 se movieron al `CHANGELOG-ALPHA.md`
- Se corrigió el desplazamiento entre filas del Quick Nav
- Se corrigió una variable de color y se cambió la orientación de los gradientes base a 135° en el tema rosa
- Se actualizó `ARCHITECTURE.md`

### v0.62.5-alpha (29/12/26)

- Se actualizó `admin/config.yml` para agregar rutas absolutas (/) y corregir los campos del json de datos curiosos (estaban desactualizados)
- Se agregó mayor seguridad y robustez a `auth.js` y `callback.js` en `functions/`
- Se corrigió la clase del mensaje de error en `header.js`

### v0.62.6-alpha (29/12/26)

- El contenido de `transcriptores.html` y `editor-texto.html` ya no se encuentra en una única tarjeta con subsecciones, sino que está separado en las subtarjetas
- La url del navegador ahora muestra si el transcriptor está en modo Braille o Morse, y el navegador guarda esta preferencia
- Ahora el dato curioso de muestra antes que la temática en el panel de admin
- Se agregó un mensaje de error en `callback.js`
- Se eliminaron los feriados de 2026 de `holidays.json`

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

Versiones anteriores: ver [CHANGELOG-ALPHA.md](/docs/CHANGELOG-ALPHA.md).
