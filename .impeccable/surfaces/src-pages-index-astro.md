---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Experiencia interactiva de `/`

Brief de la dirección actual en `src/pages/index.astro`, con interacción en `src/lib/timeline.ts`, movimiento de despliegue en `src/lib/career-deployment.ts` y presentación en `src/styles/interactive-experience.css`. La aplicación probada por el titular en desktop/mobile y sus decisiones más recientes guían la evolución; las medidas documentadas describen una revisión, no congelan la superficie.

## Propósito, usuarios y resultado

- Facilitar la evaluación profesional de Eduardo Nogueira Fraguio y generar contactos y oportunidades; permitir profundizar en su trayectoria.
- Audiencia primaria: profesionales de selección y responsables de contratación. Secundaria: responsables de ingeniería y perfiles técnicos.
- **Modo: Experience.** La exploración se apoya en hechos curriculares verificables. El visitante debe poder comprender el perfil, consultar evidencias relevantes y acceder a Contactar, Leer CV web o Descargar CV PDF.
- Las tres salidas comparten una Fuente curricular; los fixtures no acreditan hechos profesionales.

## Estructura y dirección

- Identidad «Archivo editorial»: fondo oscuro, firma serif, UI sans y acentos estables para experiencia, formación y proyectos.
- Recorrido con experiencia profesional: **identidad compacta y acciones → mosaico profesional → identidad completa, Timeline y filtros → detalle del Hito elegido**. Sin esa categoría se ofrece directamente la trayectoria disponible. La identidad completa incluye nombre, rol, resumen íntegro, ubicación y enlaces profesionales disponibles.
- El Timeline unifica las tres categorías: Hitos vigentes primero, después finalización y comienzo descendentes, conservando el orden de origen ante empate.
- **Desktop, desde 1024 px:** después del despliegue, identidad completa a la izquierda y Timeline a la derecha. Seleccionar sustituye la identidad por el detalle; una firma compacta conserva sus acciones y el Timeline mantiene su región.
- **Mobile y tablet vertical:** el despliegue da paso a identidad completa y trayectoria en el documento continuo. El detalle se intercala inmediatamente después del Hito seleccionado; el regreso al resumen está definido en el contrato de dirección.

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
- **Presentación sin mejora comprobada:** etiquetas, periodos y nodos dorados comunes a las tres categorías; iconos de metadatos con sus acentos. La lectura completa se ha comprobado en 1440 × 900 y 390 × 844 con el fixture ficticio. Una eventual unificación cromática con la mejora queda por decidir; no se ha aplicado una corrección visual automática.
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

## Direction contract — Mosaico de experiencia profesional → Timeline

Procedencia: F12 es el identificador de la familia 12 de prototipos; F11 identifica el relevo editorial desktop anterior. Estos códigos sirven para seguir la investigación. Para describir la aplicación se utilizan portada con mosaico, despliegue de trayectoria y detalle que sustituye la identidad.

- **THESIS:** «Del mosaico al archivo». Seguir una ficha desde la portada hasta su propia fila del Timeline sin abrir un Hito. Integración de la variante B · Resumen al terminar aprobada por el titular sobre el relevo editorial existente.
- **OWN-WORLD:** tinta oscura, firma Newsreader, UI Inter y oro mate para experiencia. Las fichas tienen igual tamaño, con altura común determinada por su contenido; la duración se comunica mediante fechas. Mosaico y Timeline derivan de los mismos Hitos ordenados. En el mosaico se muestran el cliente completo —o la empresa completa si no hay cliente— y el proyecto íntegro debajo cuando existe; el empleador queda en el Timeline cuando ya hay cliente. El título luminoso y el proyecto secundario establecen la jerarquía; el nodo conserva la apariencia del Timeline sin selección.
- **COMPOSICIÓN DEL HITO:** en el Timeline, cliente y proyecto ocupan líneas separadas del mismo encabezado, sin raya visible ni separación adicional; el empleador conserva su papel secundario. El nodo se alinea con el centro de la primera línea del título en desktop y mobile. En el mosaico, fecha y textos comparten columna a la derecha del nodo, alineado con la primera línea del cliente o empresa. Cada ficha incorpora un tramo fino del conector del Timeline que se desvanece arriba y abajo; no conecta fichas vecinas. Sin proyecto no se añade el empleador como sustituto en la portada.
- **STORY:** identidad compacta centrada, con el rol en Inter 500 a 18 px y altura de línea de 24 px, y una fila compacta de enlaces secundarios sin borde ni fondo, con iconos y textos Leer CV web · Descargar CV PDF · Contactar a 13 px → Explorar trayectoria en dorado y con icono de Timeline encima del mosaico profesional, formando un único control cuyo nombre accesible coincide con el texto visible → Timeline con Experiencia activo y ningún Hito seleccionado → lectura explícita. En mobile estrecho, los iconos quedan sobre los textos y estos admiten wrapping dentro de la misma fila de acciones. El hover aclara los accesos y el texto e icono de Explorar trayectoria, sin subrayado ni desplazamiento; se conserva el foco visible.
- **FIRST VIEWPORT:** nombre, rol y acciones sin barra superior. Al desplegar, identidad completa a la izquierda y Timeline de F11 a la derecha. Solo mientras el detalle sustituye la identidad aparece la firma compacta con sus acciones; el Timeline conserva posición, anchura y scroll. Mobile mantiene detalle intercalado y scroll del documento.
- **PORTADA CON POCA ALTURA:** desde 1024 px de anchura y hasta 700 px de altura, el padding vertical interior se reduce a 20 px. Si el contenido necesita scroll dentro del marco, su barra parte transparente, aparece al desplazar, con foco de teclado o con hover de puntero fino y vuelve al reposo táctil tras 700 ms. El contenido sigue siendo recorrible; mobile conserva el scroll natural del documento.
- **FORM:** `seed: none (pinned)`; dirección decidida por el titular. FLIP con Web Animations API y un estrechamiento intermedio en forma de embudo: los extremos se recogen primero y cada ficha conserva su propia fila de paso. Los títulos se retiran antes del estrechamiento; periodo y nodo viajan hasta su posición exacta en el Timeline. El marco conserva su geometría inicial durante la formación de la columna y empieza a crecer al salir de ella los primeros nodos y periodos, con su misma curva de llegada. La duración final queda pendiente de evaluación. El módulo de movimiento se carga al activar el control. Sin mejora se conserva el documento completo.
- **RESUMEN AL TERMINAR:** la composición determina el regreso, con independencia de orientación, altura o dispositivo. En una columna, por debajo de 1024 px, toque, clic, Enter o Espacio encuadran Trayectoria; tras asentarse el Timeline, una pausa de 180 ms precede a la subida suave al inicio de la identidad completa. Cualquier intervención desde la activación cancela el regreso pendiente o en curso y evita mover el foco automáticamente. Con teclado, al completar el regreso el foco pasa al nombre del perfil; Tab continúa por las acciones de identidad. Movimiento reducido o fallo solo del movimiento muestran directamente la identidad completa, con ese mismo destino de foco si se activó con teclado. El documento conserva su scroll natural. En dos columnas, desde 1024 px, no hay regreso y teclado conserva el foco en Trayectoria. Se mantiene «Explorar trayectoria» en todas las vistas, como único control con nombre igual al texto visible, sin query params.
- **VISIBILIDAD:** se miden las fichas al activar el control y solo viajan las visibles total o parcialmente. También tras bajar en el mosaico se conserva el encuadre en el encabezado; el titular acepta que las filas inferiores lleguen fuera del viewport. No se fuerza la visibilidad simultánea de todos los Hitos.
- **HOVER COMPARTIDO:** las fichas del mosaico y los Hitos no seleccionados del Timeline comparten un realce tenue de borde y fondo, con entrada y salida de 150 ms y sin desplazamiento. Solo se aplica con hover y puntero fino; el toque no activa ese realce y el control del mosaico suprime el resaltado táctil nativo. Movimiento reducido elimina el fade. El foco y la selección conservan sus indicadores propios.
- **FINISH:** verificar portada, recorrido y lectura con la Fuente curricular real en desktop y mobile, teclado, movimiento reducido, fallo de mejora y ausencia de JavaScript. Reutilizar fixtures y gates existentes y detener los servidores efímeros propios al finalizar.
