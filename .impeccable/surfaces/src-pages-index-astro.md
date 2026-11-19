---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Experiencia interactiva de `/`

Brief confirmado de la superficie actual en `src/pages/index.astro`, con interacción en `src/lib/timeline.ts` y presentación en `src/styles/interactive-experience.css`.

## Propósito, usuarios y resultado

- Facilitar la evaluación profesional de Eduardo Nogueira Fraguio y generar contactos y oportunidades; permitir profundizar en su trayectoria.
- Audiencia primaria: profesionales de selección y responsables de contratación. Secundaria: responsables de ingeniería y perfiles técnicos.
- **Modo: Experience.** La exploración se apoya en hechos curriculares verificables. El visitante debe poder comprender el perfil, consultar evidencias relevantes y acceder a Contactar, Leer CV web o Descargar CV PDF.
- Las tres salidas comparten una Fuente curricular; los fixtures no acreditan hechos profesionales.

## Estructura y dirección

- Identidad «Archivo editorial»: fondo oscuro, firma serif, UI sans y acentos estables para experiencia, formación y proyectos.
- Recorrido: **identidad y acciones → Timeline y filtros → detalle del Hito elegido**. La identidad incluye nombre, rol, resumen íntegro, ubicación y enlaces profesionales disponibles.
- El Timeline unifica las tres categorías: Hitos vigentes primero, después finalización y comienzo descendentes, conservando el orden de origen ante empate.
- **Desktop, desde 1024 px:** identidad y Timeline entran centrados; seleccionar amplía el marco para incorporar el detalle lateral, conservando las anchuras de ambas regiones.
- **Mobile y tablet vertical:** identidad y trayectoria forman un documento continuo. Explorar trayectoria enlaza a su encabezado; el detalle se intercala inmediatamente después del Hito seleccionado.

## Interacciones y transiciones

- Entrada y recarga sin selección. Filtro inicial **Experiencia** cuando existe esa categoría; **Todo** en caso contrario.
- Clic, Enter o Espacio seleccionan un Hito y abren el único detalle. Seleccionar otro sustituye su contenido; repetir selección conserva el detalle y la lectura desktop.
- **Cerrar o Escape** retiran la selección y devuelven el foco al Hito sin scroll programático.
- Filtrar con el detalle cerrado mantiene ese estado. Abierto, conserva la selección compatible; si queda excluida, selecciona el primer resultado.
- El foco permanece en el filtro activado, una región viva anuncia el resultado y los Hitos excluidos dejan de ser interactivos.
- Cambiar de breakpoint conserva filtro, selección, estado abierto/cerrado y foco coherente. Las Habilidades asociadas son contenido, no controles.

## Estados y variabilidad

- **Inicialización:** espera máxima de 2 segundos para mostrar la composición mejorada. Si vence, se muestra el HTML completo y se descarta una mejora tardía; un fallo durante la transformación restaura el contenido original.
- **Sin JavaScript:** trayectoria completa, detalles y acciones disponibles.
- **Sin Hitos:** identidad y acciones, sin Timeline vacío. Las categorías ausentes no ofrecen filtro; con un único Hito visible desaparece la línea conectora.
- **Contenido parcial o extenso:** bloques independientes de descripción, contribuciones o contenidos, Habilidades asociadas y metadatos disponibles. Se omiten los vacíos y se conserva el texto íntegro, con wrapping.
- **Overflow:** desktop permite scroll por región cuando hace falta; mobile utiliza el scroll natural del documento.
- **Movimiento reducido:** transiciones inmediatas. El Timeline permanece estático hasta la intervención del visitante.

## Restricciones y decisiones pendientes

- Astro estático con mejora progresiva, español, rutas compatibles con el base path público y objetivo WCAG 2.2 AA.
- Foco y selección distinguibles, operación por teclado y estados comprensibles sin depender solo del color.
- Estado interactivo temporal, sin persistencia ni representación en URL o historial.
- Siguen aplazadas la curación completa de la trayectoria, la compensación fina del scroll mobile, la alineación superior y la apertura tipo persiana. **No queda ninguna decisión bloqueante para este brief de la superficie actual.**

## Fuentes

Contexto reutilizado y contrastado con la implementación:

- `PRODUCT.md`: propósito, usuarios, Fuente curricular y restricciones de producto.
- `DESIGN.md`: identidad «Archivo editorial» y sistema visual vigente.
- `CONTEXT.md`: vocabulario canónico del dominio.
- `docs/specifications/profile-site.md`: contratos generales del perfil.
- `docs/specifications/integracion-ui-experiencia-interactiva.md`: comportamiento y presentación de la Experiencia interactiva.
- `docs/adr/0005-usar-scroll-vertical-en-mobile.md`: decisión de scroll vertical en mobile.
