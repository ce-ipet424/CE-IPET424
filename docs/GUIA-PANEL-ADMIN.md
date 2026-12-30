# Guía del panel de administración

Esta guía explica cómo editar el contenido del sitio del Centro de Estudiantes IPET N° 424 desde el panel, sin tocar código.

El panel está en **`https://ceipet424.pages.dev/admin/`**. Como la interfaz viene en inglés, esta guía indica el nombre de cada botón en inglés entre paréntesis.

---

## 1. Antes de empezar

Para entrar necesitás:

- Una **cuenta de GitHub** propia (no la del Centro).
- Que el responsable técnico te haya **agregado como colaborador** del repositorio `CE-IPET424`, con permiso de escritura. Sin ese permiso, el login funciona pero no podés guardar cambios.

Al entrar, el panel te pide iniciar sesión con GitHub (**Login with GitHub**). Tenés que autorizar la aplicación la primera vez.

---

## 2. Cómo está organizado

Arriba hay tres pestañas:

- **Contents:** el contenido del sitio, separado en colecciones.
- **Workflow:** los borradores pendientes de revisión y publicación.
- **Media:** las imágenes que se subieron.

En la pestaña **Contents**, en el panel de la izquierda, están todas las colecciones. Cada una corresponde a una parte del sitio:

| Colección              | Qué se edita                  | Dónde se ve                         |
| ---------------------- | ----------------------------- | ----------------------------------- |
| Frases del día         | Frases y autores              | Widget de frases del día            |
| Datos curiosos         | Dato y temática               | Widget "Sabías qué..."              |
| Efemérides             | Días conmemorativos           | Widget de efeméride del día         |
| Feriados               | Feriados y puentes            | Widget de próximos feriados         |
| Integrantes del Centro | Nombre y curso de cada cargo  | Página Nosotros                     |
| Mesas de examen        | Mesas y período               | Página Exámenes y coloquios         |
| Coloquios              | Días y materias por curso     | Página Exámenes y coloquios         |
| Horarios por curso     | Materias, docentes y recreos  | Página Horarios                     |
| Noticias               | Noticias del Centro           | Página Noticias                     |
| Eventos                | Eventos próximos              | (todavía no se muestra en el sitio) |
| Preguntas frecuentes   | Preguntas y respuestas        | (todavía no se muestra en el sitio) |
| Índice del buscador    | Lo que aparece en el buscador | Buscador del encabezado             |

---

## 3. Cómo editar un contenido

1. Entrá a **Contents** y elegí la colección.
2. Tocá el elemento que querés cambiar, o **Add** (o el botón de agregar) para crear uno nuevo.
3. Modificá los campos. Los que dicen _opcional_ no son obligatorios.
4. Tocá **Save**. El cambio queda como **borrador** y no se publica todavía.

### Publicar un cambio

Los cambios pasan por tres etapas, en la pestaña **Workflow**:

1. **Drafts:** los borradores recién guardados.
2. **In review:** los borradores que alguien pasó a revisión.
3. **Ready:** los que ya están listos para publicar.

Para publicar, abrí el borrador, tocá **Set status** y elegí **Ready**. Después, tocá **Publish**. El sitio se actualiza solo en uno o dos minutos.

Si el cambio no se ve en el sitio después de unos minutos, recargá la página con **Ctrl + F5** para evitar la caché del navegador.

> Antes de publicar, revisá el texto con calma. Lo que publicás queda en el sitio público, y los cambios se registran en el historial del repositorio.

---

## 4. Consejos por colección

**Frases del día y Datos curiosos.** Escribí frases y datos cortos y con sentido completo. En los datos curiosos, elegí la temática desde la lista, no la escribas a mano.

**Efemérides.** La fecha va en formato **MM-DD** (por ejemplo, `03-24`). Si el formato no es ese, el panel no deja guardar.

**Feriados.** La fecha va en formato **AAAA-MM-DD** (por ejemplo, `2027-03-24`). Elegí el tipo: _inamovible_, _trasladable_ o _puente_. Cuando termina el año, conviene avisar al responsable técnico para limpiar los feriados viejos.

**Integrantes del Centro.** Completá nombre y curso. Si un cargo está vacío, dejá los dos campos en blanco y no escribas guiones.

**Mesas de examen.** Cada mesa tiene turno, fecha, hora, espacios curriculares y docentes. Si una mesa tiene varios espacios o docentes, agregalos uno por uno con el botón de agregar dentro del campo.

**Coloquios y horarios.** Estas colecciones son más largas. Para los horarios, cada fila es **Materia** (con horario y docente para cada día) o **Recreo** (solo con texto). Elegí el tipo al agregar la fila.

**Noticias.** Cada noticia tiene estos campos:

- **Título y subtítulo:** el título es lo primero que se lee. Mantenelo corto.
- **Descripción:** el texto completo. Los saltos de línea se respetan como párrafos.
- **Fecha:** en formato **AAAA-MM-DD**. Define el orden: aparecen primero las más recientes.
- **Categoría:** Comunicado, Institucional, Urgente o Evento.
- **Imagen (opcional):** si la cargás, se muestra en la tarjeta y se puede abrir en grande. Conviene usar una imagen horizontal y liviana.

El **identificador** no lo tenés que escribir: el panel le asigna un número automáticamente al guardar. Ese número forma el enlace de la noticia, así que no lo cambies.

**Índice del buscador.** Este índice define lo que aparece al buscar en el sitio. Cambiá solo las entradas de páginas o recursos que conozcas bien. Si agregás una ruta mal escrita, el buscador la va a mostrar igual, y el visitante va a llegar a una página de error.

---

## 5. Imágenes

Las imágenes se suben desde cualquier campo de imagen. Se guardan en un servicio externo (Cloudinary), no en el repositorio. Antes de subir una foto de alumnos, asegurate de tener la autorización de las familias o de la institución. Eso está explicado en los términos y condiciones del sitio.

---

## 6. Problemas frecuentes

- **No aparece el botón de login.** Recargá la página con Ctrl + F5. Si sigue igual, avisá al responsable técnico.
- **Login correcto pero no podés guardar.** Tu cuenta no tiene permiso de escritura en el repositorio. Pedí que te agreguen como colaborador.
- **Un campo aparece en blanco o el panel no deja guardar.** Revisá el formato de las fechas y que los campos obligatorios estén completos. El panel muestra el error en rojo sobre el campo.
- **El cambio no se ve en el sitio.** Revisá que el borrador esté en **Ready** y que lo hayas publicado. Después, esperá un par de minutos y recargá con Ctrl + F5.
- **Hice un cambio que no quería publicar.** Avisá al responsable técnico antes de hacer nada más. El historial del repositorio permite recuperar la versión anterior.

---

## 7. Qué no tocar

- **Los identificadores de las noticias** (los asigna el panel).
- **La URL del sitio y el repositorio** (están en la configuración).
- **Los campos técnicos**, como `version.json` o `manifest.json`. Esos no aparecen en el panel a propósito.

Si necesitás algo que el panel no permite, consultá con el responsable técnico antes de intentar cambiarlo a mano.
