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

<!-- impeccable:design-map -->

## Overview

**Creative North Star: "Archivo editorial"**

Mapa de consulta con los tokens canónicos en el frontmatter. El [documento completo](.impeccable/design-full.md) conserva principios, variantes y medidas; el [sidecar](.impeccable/design.json) añade metadatos y muestras para el panel. Actualizar los tres juntos.

La [especificación de integración](docs/specifications/integracion-ui-experiencia-interactiva.md) gobierna el comportamiento; [PRODUCT.md](PRODUCT.md) y [CONTEXT.md](CONTEXT.md), producto y terminología.

## Colors

Oro mate (`work`), turquesa (`education`) y violeta suave (`project`) identifican las categorías sobre tinta azul nocturna. Todo activo y navegación son neutros. Las rampas del sidecar son muestras, no colores autorizados adicionales.

`read-text` procede del estilo de `body` en `src/pages/read/index.astro`; pertenece al CV web.

## Typography

Newsreader firma nombre y monograma; Inter organiza la Experiencia interactiva. El CV web usa Arial con fallbacks Helvetica y sans-serif. Variantes responsive e impresión: [Typography](.impeccable/design-full.md#typography).

## Layout

Desktop desde 1024px: identidad, Timeline y detalle lateral. Mobile: una columna y detalle intercalado, con scroll del documento. Sin JavaScript, contenido completo en el flujo. Medidas y CV web: [Layout](.impeccable/design-full.md#layout).

## Elevation & Depth

Capas tonales y bordes discretos; sombra ambiental del marco y halo local del nodo seleccionado. El foco es independiente de la selección. Valores exactos: `extensions.shadows` del sidecar.

## Shapes

Escala `rounded` del frontmatter; bordes de 1px y nodos circulares. Geometría e iconos: [Shapes](.impeccable/design-full.md#shapes).

## Components

[Patrones y estados](.impeccable/design-full.md#components): acciones, cierre, filtros, Habilidades asociadas, navegación, Hito, detalle y CV web/CV PDF.

Fuentes: `src/styles/interactive-experience.css`, `src/pages/index.astro`, `src/pages/read/index.astro`, `src/components/ProfileIcon.astro` y `src/lib/timeline.ts`.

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

Full: .impeccable/design-full.md (consultar la sección correspondiente para ampliar el detalle).
