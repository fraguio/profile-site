# Especificación maestra de `profile-site`

## Estado y autoridad

- Estado actual: existe una aplicación Astro con Experiencia interactiva, CV web, generación de CV PDF, consumidor curricular y gates de validación. La integración de la UI diseñada en Stitch está implementada y aceptada por el titular, que la dio por terminada el 2026-10-06.
- Continuidad: definir los siguientes incrementos sobre la aplicación integrada, con alcance y aceptación propios para las mejoras de UI y la adaptación de la Fuente curricular.
- Autoridad: este documento gobierna los contratos generales del producto. La [especificación de integración de la UI](integracion-ui-experiencia-interactiva.md) es normativa para el alcance de la integración realizada de la Experiencia interactiva y desarrolla sus requisitos específicos de presentación, comportamiento y aceptación. `CONTEXT.md` define vocabulario y los ADRs registran decisiones concretas sin duplicar las especificaciones.
- Identidad canónica: `fraguio/profile-site`.
- Idioma público inicial: español.
- Seguimiento de la integración: [issue #84](https://github.com/fraguio/profile-site/issues/84), cerrada como completada tras la confirmación del titular el 2026-10-06.
- Antecedente #107: el titular eligió **B · Marco adaptable** el 2026-11-15 y aceptó la integración completa el 2026-11-16, incluidos la entrada sin selección y el cierre mobile/tablet vertical, la reapertura desktop con ratón tras Escape sin contorno residual y las barras iniciales en la tablet real. El seguimiento y sus antecedentes se conservan en [#107](https://github.com/fraguio/profile-site/issues/107).
- Evolución [#109](https://github.com/fraguio/profile-site/issues/109): [portada con mosaico y despliegue del timeline](integracion-ui-experiencia-interactiva.md#evolución-109-portada-con-mosaico-y-despliegue-del-timeline). En desktop, el detalle sustituye a la identidad completa en lugar de ampliar el marco de #107.

Los documentos de investigación y las exportaciones de prototipos son antecedentes, no fuentes normativas de producción. Esta revisión y la especificación de integración sustituyen los acuerdos históricos incompatibles de loop obligatorio, selección permanente y sustitución del timeline mobile. Se conservan la entrada sin selección, el detalle cerrable en todos los tamaños y los contratos curriculares, documentales y de publicación.

El prototipo publicado en [`5c53cc1cf27aa93c745237179290649d741eb891`](https://github.com/fraguio/profile-site/tree/5c53cc1cf27aa93c745237179290649d741eb891/prototype/premium-timeline) aporta evidencia de investigación para la interacción del timeline. Su [README](https://github.com/fraguio/profile-site/blob/5c53cc1cf27aa93c745237179290649d741eb891/prototype/premium-timeline/README.md) contiene el veredicto, la evidencia y las limitaciones; el prototipo no es código de producción ni fuente normativa.

## Objetivo de producto

El sitio es el activo público de marca profesional. Su resultado principal es generar contactos y oportunidades profesionales; exponer la trayectoria con profundidad es el resultado secundario.

La audiencia primaria son profesionales de selección y responsables de contratación. Responsables de ingeniería y perfiles técnicos son audiencia secundaria. El sitio debe transmitir credibilidad, experiencia técnica senior, claridad comunicativa y orientación a resultados mediante hechos curriculares verificables, no afirmaciones vacías.

Principios no negociables:

- Claridad antes que adorno.
- Datos reales antes que marketing.
- Interacción solo cuando mejora comprensión o exploración.
- Accesibilidad, rendimiento y degradación progresiva como requisitos de producto.
- Ninguna sección o campo vacío se muestra como placeholder.

## Superficies y salidas

| Superficie | Ruta interna | Artefacto en `dist` | URL pública de la v1 | Propósito | JavaScript |
| --- | --- | --- | --- | --- | --- |
| Experiencia interactiva | `/` | `dist/index.html` | `https://fraguio.github.io/profile-site/` | Presentar y explorar la trayectoria | Progresivo; selección y filtros sin dependencia obligatoria de animación |
| CV web | `/read/` | `dist/read/index.html` | `https://fraguio.github.io/profile-site/read/` | Lectura lineal, ATS-oriented e impresión | Solo `window.print()` |
| CV PDF | `/cv/eduardo-nogueira-fraguio-cv.pdf` | `dist/cv/eduardo-nogueira-fraguio-cv.pdf` | `https://fraguio.github.io/profile-site/cv/eduardo-nogueira-fraguio-cv.pdf` | Documento estable para descarga y distribución | No aplica |

Las rutas internas expresan la navegación dentro de la aplicación y los artefactos expresan el output físico del build. Las URLs públicas anteponen el base path `/profile-site/` del project site; ninguna comprobación debe confundir esos tres niveles ni asumir que la publicación vive en la raíz del origin.

Astro debe usar `trailingSlash: "always"`. Los contratos internos usan `/read/`, nunca `/read` ni el nombre físico `index.html`; los enlaces renderizados, canonical, recursos y smoke tests incorporan además el base path público.

El CV web es el documento ATS-oriented canónico. Imprimir y descargar PDF comparten su contenido factual; solo pueden diferir por composición física, paginación, márgenes y representación de URLs.

## Fuente curricular y contrato de datos

La única fuente de hechos curriculares es `profile-data/data/resume.json`. `profile-site` es responsable de presentar, validar y publicar esos datos, no de duplicarlos.

La validación usa JSON Resume `1.3.1` exacto. Se versiona en este repositorio una copia identificada del schema oficial junto con su procedencia y checksum; Ajv valida esa copia. Una actualización del schema requiere una decisión explícita y revisable.

Las claves del JSON permanecen en inglés. La capa de presentación localiza etiquetas, fechas, países y otros valores estructurados; no traduce automáticamente prosa libre. El contenido textual debe llegar redactado en español. Si llega contenido en otro idioma, se publica tal cual y se revisa editorialmente fuera del gate automático.

### Alcance visible inicial

Se renderizan solo `basics`, `work`, `education` y `projects`. Las demás secciones del estándar se aceptan en la fuente pero no se muestran. `meta` no es contenido visual. Se omiten silenciosamente secciones, campos y listas vacías.

La sección superior `skills` puede existir en la fuente, pero no se muestra ni actúa como catálogo en esta versión.

El consumidor curricular compartido conserva el orden y el contenido factual entre las superficies. Presenta descripción y resumen completos, Contribuciones para los puntos de experiencia/proyectos, Contenidos para la formación y Habilidades asociadas para sus listas. Los bloques y metadatos son opcionales e independientes, sin valores inventados ni restos de otro hito.

`projects.url` es un campo estándar opcional que se consume como acción Ver proyecto en la Experiencia interactiva. Una URL inválida falla en la validación del schema; si está ausente se omite la acción. Este alcance no rediseña el CV web/PDF.

Las extensiones locales habilitadas por #103 mantienen JSON Resume 1.3.1:

- `work.clientName` y `work.projectName` son strings opcionales no vacíos. Los valores disponibles componen el título del hito, unidos por « — » cuando existen ambos; con uno solo se usa ese valor. `work.name` sigue identificando la contratante como entidad y `work.position` conserva el rol íntegro en el detalle y el CV web/PDF. Sin las extensiones se mantiene el título anterior: posición, o nombre cuando falta la posición.
- `education.title` es un string opcional no vacío con prioridad sobre la composición estándar de `studyType`, `area` e `institution`.
- `education.details` es un array opcional de strings no vacíos que admite una lista vacía. Con contenido sustituye a `courses` como Contenidos; ausente o vacío mantiene el consumo de `courses`, sin duplicar ambas listas.

Estas extensiones reutilizan los diagnósticos locales de ruta, valor y regla. Los textos, listas y su orden, así como la precisión de fechas, proceden de la fuente. La ubicación personal no se utiliza como ubicación de hitos y Actualidad se deriva exclusivamente de la ausencia de fecha final. El ensayo local de cuatro hitos consume `.tmp/profile-data/resume.fixture.json` mediante `RESUME_PATH` explícito; el fixture temporal queda fuera de Git y no sustituye a los fixtures ficticios reproducibles. La curación completa de la trayectoria sigue pendiente.

### Habilidades asociadas

- `work[].skills` es una extensión local opcional: array de strings no vacíos.
- `education[].skills` es una extensión local opcional: array de strings no vacíos.
- `projects[].keywords` es el campo estándar que representa habilidades asociadas a proyectos.
- Una habilidad puede aparecer en varios hitos y se muestra en cada uno.
- Se pueden eliminar duplicados exactos dentro de un mismo elemento.
- No hay validación cruzada con `skills` ni normalización de grafía, mayúsculas o minúsculas.

Las reglas locales se validan antes del render y fallan con diagnóstico que incluya ruta del campo, valor y regla incumplida. Además de las extensiones, las reglas incluyen fechas válidas, `endDate >= startDate` cuando exista y campos requeridos por la presentación.

### Información personal

Se muestran email profesional, web y perfiles profesionales disponibles. El teléfono es configurable pero queda oculto por defecto. La ubicación se limita a ciudad, región y país localizado; no se muestra dirección postal ni código postal. No se muestra fotografía en ninguna superficie inicial.

## Experiencia interactiva

### Hero y navegación

La portada con mosaico presenta nombre, rol profesional y acciones de CV web, CV PDF y contacto. Tras desplegar el timeline, la presentación completa incorpora el contenido íntegro de `basics.summary` y los enlaces profesionales disponibles. El resumen no se trunca ni se reescribe para encajar en el primer viewport.

El CTA de contacto abre `mailto:` hacia el email profesional. LinkedIn y GitHub, si existen en `basics.profiles`, son enlaces secundarios prioritarios. No se muestra fecha de actualización en la primera versión.

### Dirección visual y composición v1

La [referencia visual de la v1](../design/profile-site-v1-reference.png) queda como antecedente. La base visual aceptada para esta integración es P11/intento-03 del ciclo de Stitch, identificada en la especificación de integración. Los candidatos P12 orientan sus correcciones sin considerarse aceptados. La experiencia conserva fondo oscuro, identidad serif, UI sans, navegación neutra y categorías dorada, turquesa y violeta, con las excepciones decorativas acordadas. No incorpora controles inertes; sus acciones usan los destinos funcionales derivados de la Fuente curricular y del base path público.

La composición mejorada inicia en la portada con mosaico. «Explorar trayectoria» despliega el timeline sin seleccionar un hito ni abrir su detalle. Desde 1024 px, una vez desplegado, la presentación completa y el timeline ocupan dos regiones. Al seleccionar un hito, su detalle toma el lugar de la presentación y preserva la geometría y scroll del timeline. Timeline y cuerpo del detalle tienen scroll independiente cuando lo necesitan. El encaje conserva el texto íntegro. Sin la mejora JavaScript se conserva la trayectoria completa con sus detalles, sin un lector vacío.

Por debajo de 1024 px, la presentación completa y el timeline desplegado son regiones consecutivas del mismo documento. El desplazamiento es vertical, libre y sin `scroll-snap`; no se presentan como pantallas laterales ni se fuerzan alturas rígidas. El detalle se intercala conforme a las reglas responsive siguientes.

La referencia de CV web no amplía el alcance de la composición visual de la experiencia interactiva. Cualquier rediseño de `/read/` conserva su contrato documental y se aborda de forma independiente.

### Timeline

El timeline combina `work`, `education` y `projects` en una secuencia cronológica. Un elemento de cualquiera de esas secciones debe tener `startDate` válida; los elementos sin `endDate` se consideran vigentes y aparecen primero. El orden es descendente por fecha de finalización o vigencia, después por `startDate` descendente y, ante empate, conserva el orden de origen.

El filtro inicial es Experiencia (`work`) cuando la fuente tiene experiencia profesional; en caso contrario es Todo (`all`). Los filtros disponibles corresponden a categorías con elementos; una categoría vacía no muestra control.

Con el detalle cerrado, filtrar conserva la ausencia de selección y no lo abre. Si el filtro incluye al hito seleccionado, conserva selección y contenido sin reconstrucción ni reinicio forzado de la lectura desktop. Si lo excluye, retira ese hito y su detalle y selecciona el primer resultado según el orden del consumidor, manteniendo abierto el detalle. Los excluidos salen inmediatamente de la interacción y de Tab, también durante cambios rápidos. El foco permanece en el filtro activado y una región viva anuncia el resultado, sin traslado de foco ni desplazamiento programático desde el filtro hasta el detalle.

Con hitos disponibles, todos los tamaños entran sin selección ni detalle abierto, también al recargar. Cambiar entre desktop y mobile conserva el estado abierto o cerrado y el filtro vigente, sin seleccionar automáticamente un hito. Si no hay hitos se omiten timeline, filtros y detalle. El estado de filtro, selección y posición vive solo en memoria del cliente y no se persiste ni se refleja en URL o historial.

La selección comunica un estado único cuando hay un detalle abierto y conserva las dimensiones del botón, su borde y el espacio reservado del chevron. El periodo aparece lateralmente en desktop y encima del hito en mobile. La línea conecta los centros reales de los nodos visibles, se recalcula con el layout definitivo y se oculta con un solo hito; el detalle no añade nodo.

### Detalle y responsive

Con la mejora JavaScript y hitos disponibles, hay una única instancia de detalle y como máximo un hito seleccionado. El detalle se puede cerrar en desktop, mobile y tablet vertical; cerrado, queda fuera de la interacción y del árbol accesible. En mobile tampoco ocupa espacio en el documento. Activar el hito seleccionado no cierra ni deselecciona.

En desktop, el detalle sustituye la presentación completa; una firma compacta mantiene disponibles las acciones. La cabecera identifica categoría, título, entidad y metadatos disponibles y se desplaza con el contenido íntegro. Al cambiar de hito, el cuerpo de lectura empieza al principio; repetir selección conserva instancia y lectura. El marco refleja el foco del scroller con un indicador interior. Barras y degradados dependen del overflow real y excluyen marco y gutter, conforme a la especificación de integración.

En mobile, el detalle es un bloque independiente inmediatamente posterior al botón del hito seleccionado y anterior al siguiente visible, también si el seleccionado es el último. La cabecera visual es compacta, mantiene metadatos y un nombre accesible específico sin repetir toda la identificación del hito precedente. Su altura es natural, utiliza la anchura de lectura de la región y conserva scroll normal del documento, sin scroll interno impuesto ni overflow horizontal. Sus enlaces son nativos y no se anidan en el botón. La inserción desplaza deliberadamente los hitos siguientes y es la excepción acordada a la estabilidad global.

Se selecciona un hito por clic, `Enter` o `Space`, conservando el foco en el control activado. Elegir otro sustituye el detalle y limpia los bloques y atributos ausentes. Todos los tamaños ofrecen el botón de texto exacto `Cerrar` con un icono SVG de `ProfileIcon`; `Escape` desde cualquier región invoca el mismo cierre cuando hay un detalle abierto. Ambos retiran la selección y devuelven el foco lógico al hito mediante `preventScroll`, permitiendo continuar con Tab desde él. En mobile y tablet vertical, Cerrar ocupa su propio espacio antes de los metadatos; retirar el detalle conserva el ajuste natural del documento, sin compensación ni scroll programático. En desktop, el cierre restituye la presentación completa sin reiniciar el scroll del timeline ni dejar contorno o barra residuales: la siguiente interacción de teclado recupera las señales normales y un nuevo movimiento del puntero o scroll recupera el hover, sin reactivar el contorno. Cruzar el breakpoint conserva filtro, selección, instancia y foco coherente sin destruir el detalle, incluido el foco de Cerrar mientras sigue disponible; un control que deja de estar disponible devuelve el foco al hito.

La compensación fina del scroll mobile, alineación superior y conservación precisa de lectura al repetir selección siguen pendientes de P13. No forman parte de la aceptación inmediata de P12 ni se implementan durante esta integración. La preferencia del titular por fecha e hito cerca del borde superior requiere acordar offsets, excepciones y límites en otro ciclo.

### Movimiento

El timeline no tiene movimiento en bucle ni se desplaza sin una acción del visitante. Activar «Explorar trayectoria» inicia su despliegue. En la vista de una columna, tras la animación, la página vuelve mediante scroll vertical a la presentación del perfil, con el timeline aún desplegado. La intervención del visitante cancela la vuelta. El HTML accesible base sigue siendo el que mejora el cliente; no se construye una trayectoria paralela.

La animación del despliegue se carga bajo demanda. La selección, el filtrado y la recolocación no dependen de ese módulo. Si falla el movimiento, la apertura sigue siendo funcional. Con `prefers-reduced-motion`, el despliegue y los cambios de composición son inmediatos. Esta evolución no añade animaciones de altura al detalle.

La apertura descendente tipo persiana es una preferencia futura, pendiente de efecto y coordinación con scroll, foco y reducción de movimiento. No se implementa ni se acredita durante esta etapa.

Drag & Drop queda fuera de alcance: la trayectoria no admite reordenación como operación de dominio.

### Degradación sin JavaScript

Sin JavaScript, o si no se inicializa la mejora, `/` muestra la trayectoria completa, sus detalles y CTAs operativos. Filtros y selección solo se ofrecen cuando son funcionales. Nunca redirige automáticamente a `/read/`.

La carga inicial y F5 no muestran fugazmente la composición base antes de la mejorada. La espera de inicialización tiene un máximo de 2 s; si vence, conserva el HTML completo y no aplica después una mejora tardía. Un fallo durante la inicialización restaura ese HTML. En tablet horizontal, las barras de identidad, timeline y detalle parten ocultas; con overflow responden al scroll y vuelven al reposo, o permanecen visibles por foco de teclado. El hover solo las activa con ratón y puntero fino.

## CV web, impresión y PDF

`/read/` prioriza lectura documental, orden, semántica y navegación completa por teclado. Muestra todo el contenido curricular relevante de las secciones soportadas sin truncar automáticamente textos, `highlights`, roles o habilidades asociadas.

El orden es:

1. Identidad y contacto.
2. Resumen profesional.
3. Experiencia profesional.
4. Proyectos.
5. Formación.

Desde la fase Base, `/read/` ofrece:

- `data-contract="read-print-action"` para imprimir mediante `window.print()`.

Desde la fase PDF añade:

- `data-contract="read-download-pdf"` para el enlace PDF estable con atributo `download`.

Sin JavaScript, la acción de imprimir se oculta. Antes de la fase PDF no se muestra un enlace de descarga roto; desde esa fase, la descarga permanece visible sin JavaScript. Las acciones se marcan como no imprimibles y no aparecen ni en impresión ni en PDF.

El PDF se genera exclusivamente desde `/read/` ya renderizado, servido desde `dist` mediante un servidor temporal y abierto con Playwright y Chromium. No existe plantilla PDF paralela. Usa A4, márgenes uniformes de `2 cm` y una pila reproducible para PDF que incluye `Liberation Sans, Arial, Helvetica, sans-serif`.

El PDF debe existir, no estar vacío, empezar por `%PDF-` y tener al menos una página. El número de páginas se informa en CI, pero no limita el build en esta versión.

## Accesibilidad

El objetivo es WCAG 2.2 nivel AA en `/` y `/read/`. Este objetivo se respalda con automatización y revisión manual; ningún resultado de Axe por sí solo certifica conformidad.

Requisitos mínimos:

- Operación completa por teclado.
- Foco visible y gestión de foco coherente.
- Contraste AA para texto y controles.
- Semántica y etiquetas accesibles.
- Estados hover, focus, active y disabled comprensibles sin depender solo del color.
- Respeto estricto a `prefers-reduced-motion`.
- Contenido legible con zoom, sin JavaScript y al imprimir.

La aceptación combina Axe, pruebas Playwright de teclado, foco y estados, y una checklist manual para lectura, zoom, movimiento, impresión y tecnologías asistivas.

## SEO y metadatos

`/` y `/read/` son indexables y poseen `title`, `meta description` y canonical autorreferente no vacíos. Cada ruta tiene texto SEO propio; no se duplica la descripción. Los canonical son las URLs públicas completas bajo `/profile-site/`, no rutas internas ni URLs relativas al origin.

`PROFILE_SITE_BASE_URL` es obligatorio en builds contractuales y representa la URL pública completa de la aplicación, incluido su base path y el slash final. En la v1 su valor de producción es `https://fraguio.github.io/profile-site/`. Debe ser una URL HTTPS absoluta, sin query ni fragmento. El build deriva de ella el origin `https://fraguio.github.io` para `site` y `/profile-site` para `base`; la misma fuente alimenta enlaces internos, recursos, canonical, Open Graph, datos estructurados y smoke tests sin concatenaciones raíz ad hoc.

`/` incluye JSON-LD `Person` y `ProfilePage` derivado exclusivamente de datos públicos ya visibles. No expone teléfono, dirección completa ni campos ocultos.

Open Graph inicial exige `og:title`, `og:description`, `og:url`, `og:type` y `og:locale`; `og:url` usa la URL pública completa de cada superficie. La v1 no incluye `og:image`. Una imagen posterior será un recurso estable, versionado y sin información privada, no una captura generada en cada build.

## Arquitectura y toolchain

- Astro en la raíz, con salida estática y configuración compatible con el project site de GitHub Pages.
- Node 24 LTS en CI y rango de engine que acepta la línea 24.
- pnpm `11.5.2` exacto, declarado en `packageManager`, con lockfile obligatorio.
- Páginas existentes: `src/pages/index.astro` y `src/pages/read/index.astro`.
- Capa compartida de carga, normalización y presentación de datos fuera de las páginas.
- `/` usa HTML progresivo y TypeScript de navegador, sin React, Vue, Svelte ni hidratación de framework.
- La mejora funcional no depende de GSAP. Si una librería de animación se utiliza en trabajo posterior, se limita a `/`, falla de forma segura y no incorpora plugins salvo necesidad demostrada, medida y documentada.
- `/read/` no contiene JavaScript de aplicación ni librerías; su única excepción es el disparo de impresión.

La referencia tipográfica de integración es Newsreader para el nombre e Inter para la UI, servidas localmente, con español y familias/pesos limitados a los usados. Deben cumplir el presupuesto de rendimiento existente; una sustitución visual relevante requiere acuerdo y evidencia. La identidad y sus excepciones decorativas se concretan en la especificación de integración.

## Integración curricular

`profile-site` es el único responsable de decidir cuándo actualizar sus superficies públicas. `profile-data` no emite eventos ni dispone de credenciales de escritura sobre `profile-site`; modificar la fuente curricular canónica no inicia una publicación.

La integración cross-repo usa un único fine-grained PAT: `profile-site` guarda `PROFILE_DATA_READ_TOKEN`, limitado a `fraguio/profile-data` con `Contents: read`. El `GITHUB_TOKEN` de `profile-site` no lo sustituye porque su alcance no incluye otro repositorio privado. El token tiene expiración finita, se rota de forma operativa y su valor no aparece en archivos ni logs.

Toda publicación recibe como único input curricular `profile_data_sha`: un SHA completo que debe existir en `profile-data` y ser alcanzable desde `profile-data/main`. La publicación usa siempre `data/resume.json`, registra ese SHA como revisión curricular efectiva y registra también el SHA de `profile-site/main` que produjo el artefacto. Una revisión posterior en `profile-data/main` no invalida la elección explícita ni sustituye automáticamente la revisión curricular publicada.

Una carga ausente, inválida o inaccesible y un SHA inexistente, incompleto o no alcanzable desde `profile-data/main` fallan con diagnóstico explícito antes de publicar.

En desarrollo local se usa un `RESUME_PATH` explícito. Los pull requests usan un fixture ficticio versionado, sin secretos ni datos personales.

## CI, despliegue y observabilidad

GitHub Pages es el destino inicial como project site en `https://fraguio.github.io/profile-site/`, publicado mediante GitHub Actions. Los fallos contractuales anteriores al deploy conservan la última versión publicada y el despliegue del nuevo artefacto es atómico. No existen destinos alternativos bajo rutas como `/test/`; los candidatos se prueban localmente o mediante artefactos de validación.

| Recorrido | Datos | Despliegue | Regla de referencia |
| --- | --- | --- | --- |
| Pull request | Fixture ficticio | No | No requiere secrets |
| Validación automática tras `push` a `profile-site/main` | Revisión curricular vigente resuelta a SHA | No | Usa `PROFILE_DATA_READ_TOKEN` y registra ambos SHA |
| Validación manual | `profile_data_sha` introducido por el operador | No | Exige SHA completo alcanzable desde `profile-data/main` |
| Publicación manual | `profile_data_sha` introducido por el operador | Sí | Exige `profile-site/main` y aprobación del entorno protegido |

La validación manual y la publicación son workflows distintos con el mismo único input `profile_data_sha`; no existe un booleano `deploy`. Ambos reutilizan el mismo recorrido de adquisición y gates y fallan antes de adquirir datos si no se ejecutan desde `profile-site/main`; su SHA queda determinado por el commit que ejecuta el workflow, no por otro input. Solo el job de deploy dispone de permisos de Pages y espera la aprobación del entorno protegido.

Un `push` a `profile-site/main` inicia automáticamente el mismo recorrido de validación sin publicar. Resuelve la revisión curricular vigente a un SHA exacto antes de adquirir la fuente. Esta validación detecta incompatibilidades entre el código integrado y los datos reales, pero no modifica la revisión curricular publicada.

Cada fase ejecuta pasos contractuales atómicos y diagnosticables para su alcance. La fase Base valida adquisición, schema, reglas locales, render HTML, rutas, SEO, CTAs y accesibilidad automatizable. La fase PDF añade generación, validación y output PDF. Cualquier fallo aplicable a la fase bloquea el despliegue.

Tras un deploy se ejecutan smoke tests sobre las URLs públicas completas derivadas de `PROFILE_SITE_BASE_URL` para las rutas internas `/` y `/read/`; desde la fase PDF también verifican el PDF. Un fallo marca la publicación como fallida y deja diagnóstico, pero puede dejar esa versión servida hasta el siguiente deploy porque el rollback automático queda fuera de alcance.

### Rendimiento

Lighthouse mobile es la medición contractual principal; desktop es observacional en todos los eventos. Las métricas Lighthouse usan la mediana de tres ejecuciones sobre `dist` servido localmente. El perfil móvil se versiona. Las métricas deterministas de build usan una sola ejecución.

Hay tres protecciones:

- Un fallo técnico de medición bloquea siempre.
- Los budgets deterministas de build para JavaScript inicial, bundles, fuentes, recursos propios y requests críticos bloquean siempre.
- Lighthouse mobile tiene un objetivo y un límite absoluto de seguridad.

| Control | Pull request | Push a `main` | Validación manual | Publicación manual |
| --- | --- | --- | --- | --- |
| Fallo técnico de medición | Bloquea | Bloquea | Bloquea | Bloquea |
| Budget determinista de build | Bloquea | Bloquea | Bloquea | Bloquea |
| Objetivo Lighthouse mobile | Bloquea | Bloquea | Warning | Warning |
| Límite absoluto de seguridad | Bloquea | Bloquea | Bloquea | Bloquea deploy |
| Lighthouse desktop | Informa | Informa | Informa | Informa |

La baseline y sus umbrales ya están registrados en `performance-baseline.json`; el perfil móvil también está versionado. La integración mantiene esos budgets y su evaluador. Las mediciones usan el `dist` contractual con fixture ficticio y el perfil de los gates: mediana de tres ejecuciones para Lighthouse y una ejecución para métricas deterministas.

Una revisión futura de los umbrales requiere una PR dedicada y justificada, con valores observados, márgenes explícitos y canarios contra el mismo evaluador que demuestren cada protección. Los canarios pueden usar fixtures de medición cuando corresponda y no degradan deliberadamente los artefactos de producción ni conservan umbrales imposibles. No se recalibran los límites para ocultar una regresión de UI.

Desde que aterrizan la baseline y sus umbrales, se aplica la matriz de bloqueo anterior en todos los eventos. Todos los resultados, warnings, fallos y evidencia de calibración se publican en `GITHUB_STEP_SUMMARY`. Cambiar budgets o perfil de medición exige PR justificada y actualización de checks; no se usan etiquetas de fase para gobernar esos cambios.

## Entregas incrementales y evidencia

| Fase | Entregable | Cierre con evidencia |
| --- | --- | --- |
| Base | Astro, datos, los dos HTML, validación, SEO, a11y base y CI | Build contractual verde con fixture y `dist/index.html` y `dist/read/index.html` generados |
| PDF | Tercer artefacto estable derivado del CV web | PDF publicado y checks de archivo, firma y páginas verdes |
| Interactividad | Despliegue del timeline bajo demanda, filtros, detalle responsive y degradación progresiva | Pruebas de estado, teclado, foco, responsive, reducción de movimiento y rendimiento verdes |
| Mejora | Ajustes posteriores basados en evidencia | Comprobación del comportamiento afectado y resumen de entrega; decisión duradera solo cuando cambie un contrato |

La integración de la UI quedó completada y aceptada por el titular el 2026-10-06. Los siguientes incrementos se verifican conforme a su especificación y a la proporcionalidad definida en `AGENTS.md`. Los criterios de cierre de una fase no se convierten en entregables documentales de cada ajuste local; se aprovechan las pruebas y gates existentes. La aceptación de la base integrada y la de los criterios P12 se registran por separado; no se exige movimiento continuo. Las mejoras posteriores vuelven al flujo de definición con alcance propio; P13 y el trabajo histórico P14 mantienen sus pendientes.

Base y PDF describen el recorrido histórico de construcción. El build actual exige los dos HTML y el PDF, con sus CTAs, descarga y checks correspondientes; la integración conserva esas salidas y no vuelve a una fase sin PDF.

## Trazabilidad mínima

| ID | Requisito | Evidencia esperada |
| --- | --- | --- |
| OUT-001 | Generar experiencia interactiva | `dist/index.html` |
| OUT-002 | Generar CV web | `dist/read/index.html` |
| PDF-001 | Publicar PDF estable desde CV web | `dist/cv/eduardo-nogueira-fraguio-cv.pdf` y checks PDF |
| DATA-001 | Validar schema y reglas locales | Paso CI y diagnóstico de validación |
| DATA-002 | Consumir revisión curricular exacta | Logs con `resolved_profile_data_sha` |
| DATA-003 | Limitar publicaciones a revisiones integradas | Comprobación de alcanzabilidad desde `profile-data/main` |
| INT-001 | Timeline con filtro inicial `work`, o `all` sin experiencia | Prueba de render y estado cliente |
| INT-002 | Entrada sin selección y detalle único cerrable en todos los tamaños | Pruebas Playwright de foco, teclado, instancia única, lectura, estabilidad del timeline y breakpoint |
| INT-003 | Despliegue desde el mosaico y vuelta cancelable a la presentación en una columna | Pruebas Playwright de movimiento, foco, interrupción y degradación |
| A11Y-001 | WCAG 2.2 AA como objetivo | Axe, pruebas de interacción y checklist manual |
| SEO-001 | Metadatos por ruta | Check sobre ambos HTML generados |
| PERF-001 | Rendimiento con dos niveles | Baseline, canarios negativos, Lighthouse y budgets de build en summary |
| DEPLOY-001 | Publicación íntegra y smoke test | Workflow y comprobación pública |
| DEPLOY-002 | Publicación explícita y reproducible | Logs con los SHA de `profile-site` y `profile-data` y aprobación protegida |

## Decisiones aplazadas

- Posible migración futura desde el project site a un dominio propio.
- Imagen estable de Open Graph posterior a la v1.
- Curación de la trayectoria completa y extensiones curriculares adicionales al ensayo de #103.
- P13: compensación de scroll mobile, alineación superior y conservación precisa de lectura al repetir selección, tras cerrar P12.
- Apertura tipo persiana y su coordinación con scroll, foco y reducción de movimiento.

## Fuera de alcance inicial

- Versión multilingüe.
- Formulario de contacto y backend asociado.
- Fotografía profesional.
- Render por request.
- Drag & Drop del timeline.
- Persistencia mediante URL, local storage o historial del estado interactivo.
- Publicación automática por cambios en `profile-site` o `profile-data`.
- Preview público bajo una ruta alternativa del project site.
- Rollback automático después de un smoke test publicado fallido.
