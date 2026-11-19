---
version: 1
slug: "src-pages-read-index-astro"
primary_target: "src/pages/read/index.astro"
related_targets: []
---

# CV web de `/read/`

**Superficie:** `src/pages/read/index.astro`, alimentada por el consumidor curricular compartido.

**Modo: Read.** El objetivo es comprender, evaluar y conservar la trayectoria mediante un documento lineal.

## 1. Propósito, usuarios y resultado

- Es el Documento ATS-oriented canónico: lectura semántica y orientada a extracción automatizada, sin prometer compatibilidad universal con sistemas de terceros.
- Audiencia primaria: profesionales de selección y responsables de contratación. Secundaria: responsables de ingeniería y perfiles técnicos.
- El visitante debe poder consultar los hechos curriculares completos, localizar información relevante, contactar e imprimir o descargar el documento.
- CV web, impresión y CV PDF comparten contenido factual procedente de la misma Fuente curricular.

## 2. Estructura de lectura

El orden es estable:

1. Identidad y contacto: nombre, rol profesional, email, ubicación limitada y enlaces profesionales disponibles.
2. Resumen profesional íntegro.
3. Experiencia profesional.
4. Proyectos.
5. Formación.

Dentro de cada categoría se conserva el orden del consumidor: Hitos vigentes primero; después, finalización y comienzo descendentes, con orden de origen ante empate.

Cada Hito presenta los datos disponibles: título, entidad, rol, periodo, ubicación, descripción, resumen y listas. La implementación actual utiliza los encabezados Roles, Hitos destacados y Habilidades asociadas para esas listas.

Se omiten categorías, campos y listas vacíos. Los textos se conservan completos. La estructura utiliza encabezados jerárquicos, secciones identificadas, artículos, listas y fechas semánticas.

## 3. Presentación y acciones

- Expresión documental de «Archivo editorial»: una columna de lectura, tipografía de sistema, texto oscuro y jerarquía nativa de encabezados. El contenido fluye verticalmente en desktop y mobile.
- Imprimir CV web: invoca `window.print()` y admite activación por teclado. Es la única interacción JavaScript; el botón se oculta cuando JavaScript no está disponible.
- Descargar CV PDF: enlace estable con atributo `download`, disponible también sin JavaScript.
- Volver a la experiencia interactiva: enlace a `/`, incorporando el base path público.
- Email, web y perfiles profesionales mantienen sus enlaces nativos.

## 4. Impresión y generación del CV PDF

### Impresión

- Formato A4, márgenes uniformes de 2 cm.
- Pila `Liberation Sans, Arial, Helvetica, sans-serif`, tamaño 10 pt e interlineado 1.35.
- Se retiran las acciones del documento y el padding de pantalla; los enlaces imprimen sin color distintivo ni subrayado.
- Se intenta evitar la división de cada artículo entre páginas, permitiendo la paginación necesaria para conservar el contenido.

### CV PDF

- Se genera durante el build desde `dist/read/index.html`, servido temporalmente y abierto con Playwright y Chromium.
- El artefacto se guarda en `dist/cv/eduardo-nogueira-fraguio-cv.pdf` y se publica mediante su ruta estable.
- Debe existir, contener datos, comenzar por `%PDF-` y tener al menos una página. El número de páginas se informa, sin límite máximo contractual.
- El generador comprueba que el texto extraído del PDF conserve el contenido factual del CV web y falla si detecta omisiones.
- Lectura web, impresión y PDF pueden diferir en composición física, paginación, márgenes y representación de URLs.

## 5. Estados, restricciones y decisiones abiertas

- Sin JavaScript: lectura completa, contacto, navegación y descarga disponibles.
- Sin Hitos: permanecen identidad, contacto, resumen y acciones; se omiten las secciones curriculares vacías.
- Contenido extenso: lectura íntegra y paginación según necesidad.
- Fuente inválida o generación PDF fallida: diagnóstico y fallo del build antes de publicar.
- Astro estático, español, rutas compatibles con el base path y objetivo WCAG 2.2 AA, con teclado, foco visible, semántica y legibilidad con zoom e impresión.

No hay decisiones bloqueantes para describir la superficie actual. La curación completa de la trayectoria continúa pendiente como trabajo editorial compartido.

## Fuentes

`PRODUCT.md`, `DESIGN.md`, `CONTEXT.md`, especificación maestra (`docs/specifications/profile-site.md`), especificación de integración (`docs/specifications/integracion-ui-experiencia-interactiva.md`) y ADR de generación PDF (`docs/adr/0002-generar-pdf-desde-cv-web.md`). Contraste realizado con la página, el consumidor curricular, el generador PDF y la cobertura existente.
