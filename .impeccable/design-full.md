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
  skill: "#0f2430"
  action-hover: "#122938"
  action-active: "#183547"
  border: "#162e3d"
  control-border: "#1a384b"
  filter-border-hover: "#224962"
  action-border-hover: "#22445a"
  close-border: "#284b60"
  project-node-border: "#6366f1"
  icon-linkedin: "#67e8f9"
  icon-web: "#fde047"
  icon-action: "#758f9f"
  text-heading: "#f8f6ef"
  divider-mobile: "#3b4541"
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
  title-detail: { fontFamily: "Inter, Arial, sans-serif", fontSize: "clamp(28px, 2.4vw, 34px)", fontWeight: 600, lineHeight: 1.2, letterSpacing: "-0.025em" }
  body: { fontFamily: "Inter, Arial, sans-serif", fontSize: "14.5px", fontWeight: 400, lineHeight: 1.6 }
  label: { fontFamily: "Inter, Arial, sans-serif", fontSize: "12.5px", fontWeight: 500, lineHeight: 1.5 }
  category: { fontFamily: "Inter, Arial, sans-serif", fontSize: "11px", fontWeight: 700, lineHeight: 1.5, letterSpacing: "0.05em" }
  read-body: { fontFamily: "Arial, Helvetica, sans-serif", lineHeight: 1.5 }
rounded:
  link: "0.125rem"
  skill: "4px"
  filter: "6px"
  control: "8px"
  action: "12px"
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
  reader-desktop: { padding: "92px 0 0" }
  reader-frame: { rounded: "{rounded.control}" }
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

La aplicación actual en desktop/mobile y las decisiones más recientes del titular son la referencia vigente de presentación. La [especificación de integración](../docs/specifications/integracion-ui-experiencia-interactiva.md) conserva los contratos de la integración y el [brief](surfaces/src-pages-index-astro.md), la dirección visual posterior; [PRODUCT.md](../PRODUCT.md) y [CONTEXT.md](../CONTEXT.md) gobiernan producto y terminología. P11 identifica iteraciones históricas con Google Stitch; F12, una familia de prototipos del mosaico y su transición al Timeline. Esos códigos explican procedencia, no son vocabulario obligatorio ni restricciones permanentes. La captura `docs/design/profile-site-v1-reference.png` es histórica.

Las rutas de código se expresan desde la raíz del repositorio. Esta revisión recoge el estado `7a67781` comprobado el 2026-12-10; medidas y muestras son una fotografía, no una exigencia de sincronización diaria. Actualizar el [mapa](../DESIGN.md), este documento y `.impeccable/design.json` al consolidar decisiones, cerrar un incremento o corregir una instrucción que esté induciendo trabajo equivocado. La [investigación de coherencia](../docs/design/revision-coherencia-visual.md) conserva evidencia y pendientes sin convertir cada aviso en un defecto.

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
- **Capas azuladas** (`action-primary`, `action-secondary`, `control`, `selected`, `skill`): distinguen acciones y selección. Las transparencias se componen sobre tinta, sin desenfoque de fondo. El lector desktop actual comparte el fondo de la región de identidad.
- **Estados de acción** (`action-hover`, `action-active`): elevan ligeramente el tono al interactuar.
- **Bordes azul pizarra** (`border`, `control-border`): delimitación suave de marco, acciones, filtros y Habilidades asociadas.
- **Variantes de borde** (`filter-border-hover`, `action-border-hover`, `close-border`): hover de filtros y acciones, y borde de Cerrar. `project-node-border` corresponde al nodo de Proyectos sin seleccionar.
- **Texto frío** (`text`, `text-body`, `text-label`, `text-muted`, `text-navigation`): identidad y títulos, prosa, etiquetas, información secundaria y navegación, respectivamente. `text-selected` refuerza el título del Hito seleccionado; el título del lector actual utiliza `text`.
- **Champán de foco** (`focus`): indicador interior de teclado. `surface` lo sustituye sobre filtros activos claros.
- **Tinta documental** (`read-text`): texto del CV web; el lienzo blanco y los enlaces de pantalla conservan los valores del navegador, sin tokens de tema propios.
- **Iconos profesionales y de acción** (`icon-linkedin`, `icon-web`, `icon-action`): acentos de LinkedIn y sitio web, y tono secundario de descarga y contacto. `text-heading` y `divider-mobile` recogen el encabezado Trayectoria y el separador mobile observados.

**Regla del acento con significado.** En la mejora interactiva, las categorías mantienen su color; Todo activo y la navegación son neutros. Leer CV web y los iconos profesionales conservan sus excepciones aceptadas, sin convertirlas en una segunda jerarquía de acciones.

La presentación sin mejora interactiva conserva hoy etiquetas, periodos y nodos dorados comunes a las tres categorías, con superficies y neutros heredados. Se ha comprobado su lectura íntegra en desktop y mobile; los iconos de metadatos conservan sus acentos por categoría. Unificar esa variante con la mejora es una decisión posterior, no una corrección automática derivada del detector.

Las rampas del sidecar son muestras sintetizadas para el panel de diseño, no colores adicionales autorizados para la UI.

## Typography

Newsreader con fallback Georgia firma el nombre y el monograma. Inter con fallback Arial organiza el resto de la Experiencia interactiva. Ambas se autoalojan en WOFF2 con `font-display: swap`: Newsreader normal 400 e Inter normal 400, 500, 600 y 700; `font-synthesis: none` evita estilos sintéticos. El CV web usa la familia de `read-body`.

- **Display:** `display` describe la base del nombre. La portada usa `clamp(32px, 3.8vw, 44px)` con altura de línea de 1.15; después del despliegue, desktop usa 48px y 1.12, y mobile 2.25rem. La firma de navegación del detalle usa 24px y 1.25; el monograma anterior permanece oculto en esa composición.
- **Headline:** `headline` para Trayectoria; la base sin mejora usa `clamp(2.1rem, 3.5vw, 3.6rem)`. Desktop mejorado muestra el encabezado a 18px con altura de línea de 28px.
- **Title:** `title` describe la base del Hito seleccionable; desktop mejorado usa 15px y 21.75px de altura de línea. Proyectos usa peso 600. `title-detail` identifica el detalle desktop.
- **Body:** `body` para la prosa base; desktop mejorado usa 17px y 1.7 en el resumen y 16.5px y 1.7 en el detalle. El rol profesional de la portada usa 18px, peso 500 y altura de línea de 24px; su base completa conserva 1.125rem y 28px. La prosa mantiene contenido íntegro y el límite de 65ch donde está aplicado.
- **Label:** `label` para filtros; las Habilidades asociadas conservan su altura de línea específica de 20px. `category` usa mayúsculas; en la cabecera del detalle crece a 12px con altura de línea de 18px. Los encabezados de bloques usan 13.5px, peso 600, altura de línea de 1.6 y tracking de 0.05em.
- **Documento:** `read-body` mantiene la jerarquía de encabezados del navegador. Impresión usa Liberation Sans con fallbacks Arial y Helvetica, tamaño 10pt y altura de línea de 1.35.

**Regla de la firma serif.** En la Experiencia interactiva, reservar Newsreader para nombre y monograma; títulos de Hitos, acciones y prosa mantienen Inter. La jerarquía procede de roles observados, no de una escala modular uniforme.

## Layout

El ritmo combina los espacios del frontmatter con ajustes locales. No existe una rejilla universal de múltiplos obligatorios. Las medidas siguientes describen la revisión observada.

- **Portada:** con experiencia profesional, identidad compacta y acciones neutras preceden al mosaico. En desktop el marco tiene hasta 64rem de ancho y 48rem de alto; el mosaico usa hasta cuatro fichas por fila. Mobile presenta hasta dos. Es un único control para desplegar la trayectoria, no una colección de Hitos seleccionables.
- **Desktop desplegado, desde 1024px:** marco de hasta 90rem dentro de `100dvh`; interior de hasta 80rem, padding de 32px y columnas `minmax(0, 1fr) clamp(280px, 24vw, 320px)` con gap de 40px. Hasta 1151px, gap y padding horizontal pasan a 24px. Identidad y detalle comparten la región izquierda, de hasta 716px; el Timeline permanece a la derecha.
- **Detalle desktop:** sustituye la identidad. Una firma compacta con acciones ocupa la franja superior; el lector reserva 92px arriba. Cerrar queda fuera del cuerpo desplazable, mientras la cabecera del Hito y la prosa se desplazan juntas dentro de un marco de 8px, sin padding propio. La sustitución no reinicia el Timeline.
- **Por debajo de 1024px:** portada y mosaico preceden al despliegue. Después, identidad y Timeline forman una columna con scroll del documento; el detalle se intercala tras el Hito. El despliegue puede encuadrar Trayectoria y regresar al resumen según el brief; esa coreografía es distinta de seleccionar un Hito. El documento tiene un ancho mínimo de 20rem.
- **Hasta 30rem, fuera de la portada:** padding interior de 1.25rem. Los filtros y las Habilidades asociadas hacen wrapping con gap de 8px.
- **Sin mejora interactiva:** el contenido completo permanece en el flujo. En desktop la identidad es sticky y los Hitos son bloques de lectura con detalle visible; no aplicarles las restricciones de altura del marco mejorado.
- **CV web:** columna centrada con `max-width: 72rem` y padding de 2rem; secciones separadas por 2.5rem y artículos por 1.5rem. Impresión A4 con margen de 2cm, sin padding del contenedor ni acciones; se intenta evitar el corte de cada artículo entre páginas.

## Elevation & Depth

**Capas tonales contenidas.** La sombra del marco es ambiental; el interior se organiza principalmente por tonos, bordes y espacio. El detalle no usa sombra ni `backdrop-filter`. El halo del nodo seleccionado comunica estado, no elevación de todo el Hito. Las sombras exactas y el foco interior están en `extensions.shadows` del sidecar.

- **Marco:** sombra amplia y tenue que lo separa del lienzo exterior.
- **Filtro activo:** sombra mínima bajo el fondo de categoría.
- **Hito sin mejora interactiva:** sombra ambiental propia del bloque de lectura; el Hito seleccionable mejorado elimina esa sombra.
- **Selección:** anillo y halo local del nodo, acompañados de borde y fondo en la superficie del Hito; mobile conserva también el chevron.

**Regla del foco independiente.** Los controles usan un trazo interior de 1px; los filtros activos usan trazo oscuro. Los encabezados que reciben foco programático tras el despliegue usan el outline observado de 1px con offset de 4px. El halo de selección nunca sustituye al foco.

## Shapes

Esquinas suavizadas según la escala `rounded`: enlaces profesionales con radio mínimo, Habilidades asociadas compactas, filtros ligeramente curvos, controles pequeños y acciones y superficies de Hitos más abiertas. El marco interior de lectura usa 8px; la región exterior del lector desktop no tiene radio ni borde propios. Los bordes son de 1px; la superficie de un Hito reserva su borde aun sin selección para evitar saltos.

Los nodos de la mejora interactiva miden 20px con borde de 2px y centro de 8px. Una línea de 1.5px conecta los centros reales de los nodos visibles y desaparece con un único Hito. Las listas del detalle usan puntos de 8px. Los iconos son SVG inline con `viewBox="0 0 24 24"`, extremos y uniones redondeados: trazo habitual de 1.8, chevron de 2.2 y marcas GitHub/LinkedIn rellenas. Se muestran normalmente a 16px; el enlace de proyecto usa 14px.

## Components

### Acciones y cierre

Precisos y discretos. Leer CV web usa `button-primary`, con texto y borde dorados; Descargar CV PDF y Contactar usan `button-secondary`. Altura mínima de 2.5rem, gap de 0.625rem, texto de 0.8125rem; la primaria usa peso 600 y altura de línea de 16px, las secundarias peso 400 y altura de línea de 1.5. Hover modifica fondo y borde; active añade trazo interior de 2px en tono secundario. Los estados son inmediatos.

Esas variantes describen la identidad completa y la presentación sin mejora. La portada mejorada muestra las tres acciones como enlaces secundarios sin borde ni fondo, texto de 13px y altura mínima de 44px; hasta 480px coloca los iconos encima de sus textos. Sus variantes de estado y el mosaico se consultan en el brief.

Cerrar usa `button-close`, borde `close-border`, altura mínima de 28px y texto de 12px con SVG. En desktop su altura mínima pasa a 32px y ocupa una fila propia encima del marco de lectura; en mobile tiene su propio espacio antes de los metadatos. Su hover conserva el tono más claro observado (`#1b3b50`).

### Filtros y Habilidades asociadas

Los filtros son botones con `aria-pressed`, selección única y foco independiente. `filter` describe el reposo; cada variante seleccionada combina fondo de categoría y texto oscuro. Todo activo usa un neutro claro. Hover de un filtro inactivo aclara borde y texto. La ausencia de categorías retira sus filtros.

Las Habilidades asociadas usan `skill-tag`, borde de control y texto compacto; son elementos de lista sin estados de botón. No se presentan como controles ni como un catálogo global.

### Navegación

La franja superior aparece en desktop mientras el detalle sustituye la identidad: firma serif y acciones neutras, sin monograma ni separador. `navigation-link` describe la base; esa franja usa texto de 12.5px y padding horizontal de 8px. Hover aclara el texto. Los enlaces profesionales conservan sus SVG y acentos; active los subraya y el foco usa el trazo interior común.

### Hito y detalle

El Hito seleccionable combina periodo, nodo y superficie. La base mobile coloca la fecha encima y usa dos columnas. Desktop mejorado usa columnas de 24px y el espacio restante, con gaps de 4px y 8px, fecha encima y padding exterior de 6px 4px. La superficie interior conserva radio de 12px y padding vertical de 10px en desktop, 12px en mobile. El nodo se alinea con la primera línea del título. Selección añade borde de categoría, fondo `selected` y halo local sin alterar dimensiones; desktop mantiene oculto el chevron.

Como máximo hay un detalle abierto. `reader-desktop` describe la región y `reader-frame`, el marco interior; el cuerpo tiene gutter estable y foco propio. En mobile el detalle continúa el documento sin replicar la cabecera visual completa. Cerrar o Escape retiran el detalle; volver a activar el Hito seleccionado mantiene su lectura.

La anterior entrada lateral del lector de 550ms y su opacidad de 350ms ya no describen esta implementación. El movimiento actual está en `src/lib/career-deployment.ts`: traslado del mosaico al Timeline, con 2520ms observados y curvas de salida y llegada diferenciadas; el brief mantiene pendiente la evaluación de su duración final. El regreso al resumen de una columna espera 180ms y puede cancelarse por intervención del visitante. El hover compartido del mosaico y del Hito usa 150ms y `ease-in-out`, solo con hover y puntero fino. Movimiento reducido omite el viaje y elimina esas transiciones. No hay loop. Barras y degradados aparecen solo ante overflow real; con entrada sin hover, las barras regresan al reposo tras 700ms sin scroll. El sidecar identifica estos valores como observados cuando procede.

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
