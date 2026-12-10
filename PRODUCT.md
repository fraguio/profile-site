# Producto: perfil público profesional

<!-- impeccable:product-schema 1 -->

## Platform

web

## Autoridad y alcance

Este documento recoge el contexto de producto confirmado por el titular para `fraguio/profile-site`. La [especificación maestra](docs/specifications/profile-site.md) gobierna los contratos generales; la [especificación de integración](docs/specifications/integracion-ui-experiencia-interactiva.md) desarrolla los de la Experiencia interactiva. [CONTEXT.md](CONTEXT.md) define el vocabulario canónico y [docs/adr/](docs/adr/) conserva las decisiones duraderas. Los detalles de comportamiento y presentación se consultan en esas fuentes.

Durante la evolución visual, la aplicación que el titular puede probar en desktop y mobile, junto con sus decisiones más recientes, es la referencia vigente de presentación. El [brief de la Experiencia interactiva](.impeccable/surfaces/src-pages-index-astro.md) recoge su dirección. Las referencias históricas explican la procedencia; una diferencia con una captura o un documento anterior no constituye por sí sola una regresión. La documentación se actualiza al consolidar decisiones, cerrar un incremento o detectar una instrucción que esté provocando trabajo equivocado. Las medidas observadas son fotografías de una revisión, no restricciones permanentes.

## Usuarios

- Audiencia primaria: profesionales de selección y responsables de contratación que evalúan la trayectoria y el encaje profesional de Eduardo Nogueira Fraguio.
- Audiencia secundaria: responsables de ingeniería y perfiles técnicos que necesitan profundizar en su experiencia, contribuciones y Habilidades asociadas.
- El titular decide qué Revisión curricular efectiva publica y cuándo realiza una Publicación del perfil.

## Propósito del producto

El sitio es el activo público de marca profesional de Eduardo Nogueira Fraguio. Su resultado principal es generar contactos y oportunidades profesionales; el secundario es permitir explorar su trayectoria con profundidad.

La credibilidad, la experiencia técnica senior, la claridad comunicativa y la orientación a resultados se expresan mediante hechos curriculares verificables.

## Posicionamiento

Una misma Fuente curricular alimenta tres salidas complementarias: exploración narrativa, lectura documental y descarga estable. La Experiencia interactiva permite relacionar experiencia profesional, formación y proyectos mediante un Timeline unificado; el CV web y el CV PDF permiten evaluar y distribuir esos mismos hechos sin depender de la interacción.

## Contexto de uso

- La Experiencia interactiva en `/` permite explorar Hitos, filtrar por categoría, consultar su detalle y acceder al contacto, al CV web y al CV PDF.
- El CV web en `/read/` es el Documento ATS-oriented canónico: lectura lineal, semántica e imprimible, sin prometer compatibilidad universal con sistemas de terceros.
- El CV PDF se genera exclusivamente desde el CV web y se descarga en `/cv/eduardo-nogueira-fraguio-cv.pdf`; conserva su contenido factual.
- El contacto utiliza el email profesional mediante `mailto:`. La web y los perfiles profesionales disponibles ofrecen destinos adicionales; LinkedIn y GitHub tienen prioridad entre esos perfiles.
- El sitio se usa en desktop, tablet y mobile. En mobile, la exploración sigue el scroll vertical normal del documento.

Las rutas anteriores son internas. La publicación inicial es un project site de GitHub Pages en `https://fraguio.github.io/profile-site/`; navegación, recursos y metadatos incorporan su base path.

## Capacidades y restricciones

- La única Fuente curricular es `profile-data/data/resume.json`, en JSON Resume 1.3.1 con las extensiones locales documentadas. `profile-site` presenta, valida y publica los hechos, sin mantener una copia editorial independiente.
- El alcance visible comprende `basics`, `work`, `education` y `projects`. Las Habilidades asociadas pertenecen a cada Hito; la sección superior `skills` no se presenta como catálogo global.
- Se conserva el contenido íntegro de los campos soportados. Se omiten campos, listas y secciones vacíos; no se sustituyen por placeholders ni se inventan datos para completar la composición.
- La Experiencia interactiva utiliza mejora progresiva. Sin JavaScript, o si falla su inicialización, siguen disponibles la trayectoria completa, sus detalles y las acciones aplicables.
- El Timeline permite filtrar y abrir un único detalle cerrable. Su estado es temporal, no se persiste ni se refleja en URL o historial. No se desplaza automáticamente ni admite reordenación.
- El CV web mantiene su contrato documental; su única interacción JavaScript es imprimir. El CV PDF deriva de ese documento, sin plantilla paralela.
- El sitio es estático, construido con Astro. La configuración y la toolchain vigentes están en `package.json` y `astro.config.mjs`; el desarrollo local requiere `RESUME_PATH` explícito y `PROFILE_SITE_BASE_URL`.
- La Publicación del perfil es deliberada y conjunta para las tres salidas, desde `profile-site/main`, con un SHA curricular completo alcanzable desde `profile-data/main`, gates y aprobación del entorno protegido. Los cambios en código o Fuente curricular no publican automáticamente.
- El idioma público inicial es español. La presentación localiza etiquetas y valores estructurados; la prosa curricular se publica como llega de la fuente, sin traducción automática.
- Se muestra el email profesional y, cuando existe, ubicación limitada a ciudad, región y país. El teléfono permanece oculto por defecto; dirección postal, código postal y fotografía quedan fuera de las superficies iniciales.

## Compromisos de identidad y voz

La identidad corresponde al titular, Eduardo Nogueira Fraguio. Nombre, rol, resumen y trayectoria proceden de la Fuente curricular. La comunicación prioriza claridad, precisión y hechos verificables frente a afirmaciones promocionales vacías. Los compromisos de presentación aceptados se consultan en la especificación de integración.

## Evidencia disponible

- Hechos profesionales: la Fuente curricular externa `profile-data/data/resume.json`, identificada por su Revisión curricular efectiva en cada build que la consume.
- Implementación: `src/pages/index.astro`, `src/pages/read/index.astro` y el consumidor compartido `src/lib/resume.ts`.
- Evidencia de contratos: especificaciones, ADRs y cobertura existente en `test/`, `e2e/`, `pdf-checks/` y `smoke-checks/`; budgets de rendimiento en `performance-baseline.json`.
- `test/fixtures/fictitious-resume.json` contiene datos ficticios reproducibles para validación; no acredita hechos profesionales del titular.

Las afirmaciones sobre experiencia, contribuciones o resultados deben apoyarse en la Fuente curricular; los fixtures y prototipos no son evidencia profesional.

## Principios de producto

1. Claridad antes que adorno.
2. Datos reales antes que marketing.
3. Interacción solo cuando mejora comprensión o exploración.
4. Accesibilidad, rendimiento y degradación progresiva como requisitos de producto.
5. Coherencia factual entre la Experiencia interactiva, el CV web y el CV PDF.

## Accesibilidad e inclusión

El objetivo es WCAG 2.2 nivel AA en `/` y `/read/`, respaldado por automatización y revisión manual. Se requieren operación completa por teclado, foco visible y coherente, contraste AA, semántica accesible, estados que no dependan solo del color y respeto estricto a `prefers-reduced-motion`. El contenido debe seguir siendo legible con zoom, sin JavaScript y al imprimir. Un resultado de Axe por sí solo no certifica conformidad.

## Decisiones abiertas

La especificación maestra mantiene pendientes la posible migración a dominio propio, una imagen estable de Open Graph, la curación de la trayectoria completa y las mejoras de scroll y apertura del detalle mobile. Su alcance y aceptación se acuerdan en incrementos posteriores; no son capacidades confirmadas del producto actual.
