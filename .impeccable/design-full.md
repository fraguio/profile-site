---
name: "Perfil público profesional — Archivo editorial"
description: "Sistema editorial, sobrio y preciso para presentar una trayectoria profesional."
colors:
  work: "#e0b354"
  work-label: "#f5c667"
  education: "#2dd4bf"
  education-label: "#5eead4"
  project: "#818cf8"
  project-label: "#a5b4fc"
  canvas: "#040c12"
  surface: "#07131a"
  action-primary: "#0c1e28"
  action-secondary: "rgb(12 31 43 / 60%)"
  control: "#0c1f2a"
  selected: "#0b1c26"
  reader: "rgb(10 26 35 / 70%)"
  skill: "#0f2430"
  action-hover: "#122938"
  action-active: "#183547"
  border: "#162e3d"
  control-border: "#1a384b"
  text: "#f1f5f9"
  text-body: "#cbd5e1"
  text-label: "#e2e8f0"
  text-muted: "#94a3b8"
  text-navigation: "#7c97a8"
  text-selected: "#fff"
  focus: "#c9bea6"
  read-text: "#171717"
typography:
  display: { fontFamily: "Newsreader, Georgia, serif", fontSize: "2.5rem", fontWeight: 400, lineHeight: 1.25, letterSpacing: "-0.025em" }
  headline: { fontFamily: "Inter, Arial, sans-serif", fontWeight: 600, lineHeight: 1, letterSpacing: "-0.035em" }
  title: { fontFamily: "Inter, Arial, sans-serif", fontSize: "15.5px", fontWeight: 500, lineHeight: 1.375, letterSpacing: "0em" }
  title-detail: { fontFamily: "Inter, Arial, sans-serif", fontSize: "22px", fontWeight: 600, lineHeight: 1.5, letterSpacing: "-0.025em" }
  body: { fontFamily: "Inter, Arial, sans-serif", fontSize: "14.5px", fontWeight: 400, lineHeight: 1.6 }
  label: { fontFamily: "Inter, Arial, sans-serif", fontSize: "12.5px", fontWeight: 500, lineHeight: 1.5 }
  category: { fontFamily: "Inter, Arial, sans-serif", fontSize: "11px", fontWeight: 700, lineHeight: 1.5, letterSpacing: "0.05em" }
  read-body: { fontFamily: "Arial, Helvetica, sans-serif", lineHeight: 1.5 }
rounded:
  skill: "4px"
  filter: "6px"
  control: "8px"
  action: "12px"
  reader: "16px"
  frame: "22px"
spacing:
  "4": "4px"
  "8": "8px"
  "12": "12px"
  "16": "16px"
  "20": "20px"
  "24": "24px"
  "32": "32px"
  "40": "40px"
components:
  button-primary: { backgroundColor: "{colors.action-primary}", textColor: "{colors.work}", rounded: "{rounded.action}", padding: "0 1rem" }
  button-primary-hover: { backgroundColor: "{colors.action-hover}" }
  button-primary-active: { backgroundColor: "{colors.action-active}" }
  button-secondary: { backgroundColor: "{colors.action-secondary}", textColor: "{colors.text-body}", rounded: "{rounded.action}", padding: "0 1rem" }
  button-secondary-hover: { backgroundColor: "{colors.action-hover}" }
  button-secondary-active: { backgroundColor: "{colors.action-active}" }
  button-close: { backgroundColor: "{colors.action-hover}", textColor: "{colors.text-label}", rounded: "{rounded.control}", padding: "4px 8px" }
  filter: { backgroundColor: "{colors.control}", textColor: "{colors.text-body}", typography: "{typography.label}", rounded: "{rounded.filter}", padding: "4px 12px" }
  filter-all-selected: { backgroundColor: "{colors.text-body}", textColor: "{colors.surface}" }
  filter-work-selected: { backgroundColor: "{colors.work}", textColor: "{colors.surface}" }
  filter-education-selected: { backgroundColor: "{colors.education}", textColor: "{colors.surface}" }
  filter-project-selected: { backgroundColor: "{colors.project}", textColor: "{colors.surface}" }
  skill-tag: { backgroundColor: "{colors.skill}", textColor: "{colors.text-label}", rounded: "{rounded.skill}", padding: "4px 12px" }
  navigation-link: { textColor: "{colors.text-navigation}", rounded: "{rounded.control}", padding: "0.5rem 0.75rem" }
  milestone: { textColor: "{colors.text}", rounded: "{rounded.action}", padding: "12px" }
  milestone-selected: { backgroundColor: "{colors.selected}", textColor: "{colors.text-selected}" }
  reader-desktop: { backgroundColor: "{colors.reader}", rounded: "{rounded.reader}", padding: "24px" }
---

# Sistema de diseño: perfil público profesional

## Overview

**Creative North Star: "Archivo editorial"**

Una identidad editorial, sobria y precisa: la firma serif aporta carácter humano y la interfaz sans organiza los hechos con claridad. La credibilidad descansa en el contenido verificable; la tipografía, el contraste y el espacio permiten consultarlo sin competir con él.

La Experiencia interactiva combina tinta azul nocturna, controles compactos y capas tonales contenidas. El CV web conserva una expresión documental lineal, con tipografía de sistema y presentación imprimible. Son expresiones complementarias del mismo perfil; la paleta oscura pertenece a la Experiencia interactiva.

**Key Characteristics:**
- Firma serif y lectura funcional sans.
- Acentos de categoría con significado estable.
- Profundidad tonal y bordes discretos.
- Controles precisos y discretos; foco y selección diferenciados.
- Contenido íntegro y adaptación al espacio disponible.

### Autoridad y mantenimiento

Extraído de `src/styles/interactive-experience.css`, `src/pages/index.astro`, `src/pages/read/index.astro`, `src/components/ProfileIcon.astro` y `src/lib/timeline.ts`. Los nombres descriptivos se confirmaron con el titular. El frontmatter recoge valores reutilizados de la implementación; sus nombres son un vocabulario documental, no nuevas custom properties de la aplicación.

La [especificación de integración](../docs/specifications/integracion-ui-experiencia-interactiva.md) gobierna el comportamiento y las decisiones aceptadas; [PRODUCT.md](../PRODUCT.md) y [CONTEXT.md](../CONTEXT.md) gobiernan producto y terminología. La captura `docs/design/profile-site-v1-reference.png` es histórica y difiere de la implementación vigente. Las rutas de código y recursos se expresan desde la raíz del repositorio. Para ampliar el sistema, contrastar código y render actuales. Actualizar el [mapa de consulta](../DESIGN.md), este documento y `.impeccable/design.json` juntos cuando cambie el sistema.

## Colors

Tinta azul nocturna y neutros fríos sostienen una paleta de acentos legibles y funcionales. Los valores canónicos están en el frontmatter.

### Primary

- **Oro mate** (`work`): Experiencia profesional, sus filtros, nodos y encabezados de detalle. También identifica la acción Leer CV web como excepción contenida. **Oro claro** (`work-label`) identifica las etiquetas de categoría sobre fondo oscuro.

### Secondary

- **Turquesa** (`education`): Formación y sus estados. **Turquesa claro** (`education-label`) se reserva para sus etiquetas de categoría.

### Tertiary

- **Violeta suave** (`project`): Proyectos y sus estados. **Violeta claro** (`project-label`) identifica sus etiquetas de categoría; también aparece en el icono de GitHub.

### Neutral

- **Tinta azul nocturna** (`surface`) sobre un lienzo más profundo (`canvas`): estructura de la Experiencia interactiva.
- **Capas azuladas** (`action-primary`, `action-secondary`, `control`, `selected`, `reader`, `skill`): distinguen acciones, selección y lectura. Las transparencias se componen sobre tinta, sin desenfoque de fondo.
- **Estados de acción** (`action-hover`, `action-active`): elevan ligeramente el tono al interactuar.
- **Bordes azul pizarra** (`border`, `control-border`): delimitación suave de marco, acciones, filtros y Habilidades asociadas.
- **Texto frío** (`text`, `text-body`, `text-label`, `text-muted`, `text-navigation`): identidad y títulos, prosa, etiquetas, información secundaria y navegación, respectivamente. `text-selected` refuerza el título seleccionado y el del detalle desktop.
- **Champán de foco** (`focus`): indicador interior de teclado. `surface` lo sustituye sobre filtros activos claros.
- **Tinta documental** (`read-text`): texto del CV web; el lienzo blanco y los enlaces de pantalla conservan los valores del navegador, sin tokens de tema propios.

**Regla del acento con significado.** Las categorías mantienen su color; Todo activo y la navegación son neutros. Leer CV web y los iconos profesionales conservan sus excepciones aceptadas, sin convertirlas en una segunda jerarquía de acciones.

Las rampas del sidecar son muestras sintetizadas para el panel de diseño, no colores adicionales autorizados para la UI.

## Typography

Newsreader con fallback Georgia firma el nombre y el monograma. Inter con fallback Arial organiza el resto de la Experiencia interactiva. Ambas se autoalojan en WOFF2 con `font-display: swap`: Newsreader normal 400 e Inter normal 400, 500, 600 y 700; `font-synthesis: none` evita estilos sintéticos. El CV web usa la familia de `read-body`.

- **Display:** `display` para el nombre; baja a 2.25rem en mobile/tablet vertical y a 36px entre 1024 y 1279px. El monograma usa 20px, peso 400 y tracking de 0.05em.
- **Headline:** `headline` para Trayectoria, con tamaño fluido `clamp(2.1rem, 3.5vw, 3.6rem)`. Su encabezado queda visualmente oculto en desktop con mejora interactiva.
- **Title:** `title` para el Hito seleccionable; Proyectos usa peso 600. `title-detail` identifica el detalle desktop.
- **Body:** `body` para resumen y prosa del detalle; el contenido conserva su longitud y wrapping. El rol profesional usa 1.125rem, peso 400 y altura de línea de 28px. La prosa de los Hitos tiene un límite de 65ch.
- **Label:** `label` para filtros; las Habilidades asociadas conservan su altura de línea específica de 20px. `category` usa mayúsculas; en la cabecera del detalle crece a 12px con altura de línea de 18px. Los encabezados de bloques usan 13.5px, peso 600, altura de línea de 1.6 y tracking de 0.05em.
- **Documento:** `read-body` mantiene la jerarquía de encabezados del navegador. Impresión usa Liberation Sans con fallbacks Arial y Helvetica, tamaño 10pt y altura de línea de 1.35.

**Regla de la firma serif.** En la Experiencia interactiva, reservar Newsreader para nombre y monograma; títulos de Hitos, acciones y prosa mantienen Inter. La jerarquía procede de roles observados, no de una escala modular uniforme.

## Layout

El ritmo combina los espacios del frontmatter con ajustes locales observados, como los gaps de 10px de las acciones y el padding horizontal desktop de 28px. No existe una rejilla universal de múltiplos obligatorios.

- **Desktop, desde 1024px:** lienzo con padding de 16px y marco de hasta 90rem. Con mejora interactiva, el marco ocupa la altura disponible dentro de `100dvh`. La distribución principal usa proporción 3:9; Timeline y detalle subdividen la región derecha en `minmax(0, 5fr) minmax(20rem, 4fr)`, con gap de 24px. La identidad admite hasta 20rem; las acciones, hasta 16.875rem. El interior usa padding de 20px 28px.
- **Marco adaptable:** comienza centrado con identidad y Timeline, sin selección. Abrir el detalle amplía el marco preservando las anchuras de esas regiones. Identidad, Timeline y cuerpo del detalle permiten scroll independiente cuando lo necesitan; la cabecera del detalle queda fuera de su cuerpo desplazable.
- **Por debajo de 1024px:** padding exterior de 8px, contenido en una columna y padding interior de 1.5rem; el documento tiene un ancho mínimo de 20rem. La identidad y el Timeline son regiones consecutivas del documento. La navegación superior oculta sus enlaces; las acciones permanecen en la identidad. El detalle se intercala tras el Hito seleccionado, a toda la anchura disponible, con scroll normal del documento.
- **Hasta 30rem:** padding interior de 1.25rem. Los filtros y las Habilidades asociadas hacen wrapping con gap de 8px.
- **Sin mejora interactiva:** el contenido completo permanece en el flujo. En desktop la identidad es sticky y los Hitos son bloques de lectura con detalle visible; no aplicarles las restricciones de altura del marco mejorado.
- **CV web:** columna centrada con `max-width: 72rem` y padding de 2rem; secciones separadas por 2.5rem y artículos por 1.5rem. Impresión A4 con margen de 2cm, sin padding del contenedor ni acciones; se intenta evitar el corte de cada artículo entre páginas.

## Elevation & Depth

**Capas tonales contenidas.** La sombra del marco es ambiental; el interior se organiza principalmente por tonos, bordes y espacio. El detalle no usa sombra ni `backdrop-filter`. El halo del nodo seleccionado comunica estado, no elevación de todo el Hito. Las sombras exactas y el foco interior están en `extensions.shadows` del sidecar.

- **Marco:** sombra amplia y tenue que lo separa del lienzo exterior.
- **Filtro activo:** sombra mínima bajo el fondo de categoría.
- **Hito sin mejora interactiva:** sombra ambiental propia del bloque de lectura; el Hito seleccionable mejorado elimina esa sombra.
- **Selección:** anillo y halo local del nodo, acompañados de borde, fondo y chevron en la superficie del Hito.

**Regla del foco independiente.** El foco de teclado usa un trazo interior de 1px, sin offset exterior; los filtros activos usan trazo oscuro. El halo de selección nunca sustituye al foco.

## Shapes

Esquinas suavizadas según la escala `rounded`: Habilidades asociadas compactas, filtros ligeramente curvos, controles pequeños, acciones y superficies de Hitos más abiertas, detalle y marco progresivamente más amplios. Los bordes son de 1px; la superficie de un Hito reserva su borde aun sin selección para evitar saltos.

Los nodos circulares miden 20px con borde de 2px y centro de 8px. En el Timeline mejorado, una línea de 1.5px conecta los centros reales de los nodos visibles y desaparece con un único Hito. Las listas del detalle usan puntos de 8px. Los iconos son SVG inline con `viewBox="0 0 24 24"`, extremos y uniones redondeados: trazo habitual de 1.8, chevron de 2.2 y marcas GitHub/LinkedIn rellenas. Se muestran normalmente a 16px; el enlace de proyecto usa 14px.

## Components

### Acciones y cierre

Precisos y discretos. Leer CV web usa `button-primary`, con texto y borde dorados; Descargar CV PDF y Contactar usan `button-secondary`. Altura mínima de 2.5rem, gap de 0.625rem, texto de 0.8125rem; la primaria usa peso 600 y altura de línea de 16px, las secundarias peso 400 y altura de línea de 1.5. Hover modifica fondo y borde; active añade trazo interior de 2px en tono secundario. Los estados son inmediatos.

Cerrar usa `button-close`, altura mínima de 28px y texto de 12px con SVG. Su hover aclara el fondo a `#1b3b50`. En desktop ocupa la esquina superior del detalle; en mobile tiene su propio espacio antes de los metadatos.

### Filtros y Habilidades asociadas

Los filtros son botones con `aria-pressed`, selección única y foco independiente. `filter` describe el reposo; cada variante seleccionada combina fondo de categoría y texto oscuro. Todo activo usa un neutro claro. Hover de un filtro inactivo aclara borde y texto. La ausencia de categorías retira sus filtros.

Las Habilidades asociadas usan `skill-tag`, borde de control y texto compacto; son elementos de lista sin estados de botón. No se presentan como controles ni como un catálogo global.

### Navegación

La franja superior mantiene monograma, separador y nombre; los enlaces usan `navigation-link`, texto de 0.875rem, peso 500 y altura de línea de 20px. Hover aclara el texto. Los enlaces profesionales conservan sus SVG y acentos aceptados; active los subraya. El foco usa el trazo interior común.

### Hito y detalle

El Hito seleccionable combina periodo, nodo y superficie. Desktop usa columnas de 110px, 24px y el espacio restante, con gaps de 12px; mobile coloca la fecha encima y usa dos columnas. El control exterior tiene padding de 6px; `milestone` describe su superficie interior. Selección añade borde de categoría, fondo `selected`, chevron y halo del nodo sin alterar dimensiones. Hover del no seleccionado añade borde y un fondo azulado translúcido.

Como máximo hay un detalle abierto. `reader-desktop` delimita su superficie; el cuerpo tiene un marco interior de 12px, gutter estable y foco propio. En mobile el detalle continúa el documento sin replicar la cabecera visual completa. Cerrar o Escape retiran el detalle; volver a activar el Hito seleccionado mantiene su lectura.

La apertura/cierre desktop coordina el ancho del marco y la entrada lateral del detalle durante 550ms con `cubic-bezier(.22, .8, .24, 1)`; la opacidad usa 350ms. No hay loop ni animación de altura mobile. `prefers-reduced-motion: reduce` elimina las transiciones. Barras y degradados aparecen solo ante overflow real; en interacción sin hover, las barras regresan al reposo tras 700ms sin scroll.

### CV web y CV PDF

Encabezados, párrafos, listas y enlaces conservan su presentación documental nativa. El botón Imprimir CV web aparece cuando JavaScript lo habilita. La impresión oculta las acciones y elimina color distintivo y subrayado de los enlaces. El CV PDF deriva de este mismo documento, conforme al [ADR correspondiente](../docs/adr/0002-generar-pdf-desde-cv-web.md).

## Do's and Don'ts

### Do

- **Do:** conservar el significado de los tres acentos y sus variantes claras de etiqueta.
- **Do:** distinguir foco, hover y selección sin cambiar la geometría del Hito.
- **Do:** permitir wrapping y lectura íntegra en títulos, prosa, enlaces y Habilidades asociadas.
- **Do:** respetar el movimiento reducido, la navegación por teclado y la lectura sin JavaScript.
- **Do:** mantener la expresión documental del CV web y su impresión compartida con el CV PDF.

### Don't

- **Don't:** colorear Todo activo como una categoría ni convertir la navegación en acciones doradas.
- **Don't:** extender Newsreader a la UI funcional de la Experiencia interactiva.
- **Don't:** imponer al detalle mobile altura fija, scroll interno, desplazamiento automático o scroll-snap.
- **Don't:** usar truncado o placeholders para encajar contenido curricular variable.
- **Don't:** tratar la captura histórica, el fixture ficticio o las rampas del panel como autoridad para nuevos hechos o valores de producción.
