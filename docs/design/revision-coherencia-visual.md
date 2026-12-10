# Revisión de coherencia visual e integración de Impeccable

Revisión consolidada el 2026-12-10 sobre `7a67781c87ddaedb1ceb76c70d8229c40851fbdf`, con Impeccable `0.1.33`. Conserva una investigación reproducible y sus límites; no prescribe un diseño permanente ni representa una auditoría global de accesibilidad.

## Criterio confirmado de evolución

La referencia visual vigente es la aplicación que el titular puede probar en desktop y mobile, junto con sus decisiones más recientes. La documentación se actualiza al consolidar decisiones, cerrar un incremento o corregir una instrucción que esté provocando trabajo equivocado. Una discrepancia con una fotografía documental anterior no demuestra por sí sola una regresión.

- **P11:** iteraciones históricas de conversión de un diseño JPG a HTML con Google Stitch, seguidas de integración en Astro.
- **F12:** familia 12 de prototipos de la portada con mosaico y el despliegue hacia el Timeline. El brief registra la aprobación de su dirección y del regreso al resumen; mantiene pendiente evaluar la duración final del movimiento.
- Esos códigos identifican procedencia. Los nombres comprensibles del comportamiento y sus acuerdos actuales deben permitir trabajar sin conocer la secuencia de prototipos.

Producto y autoridad visual: [PRODUCT.md](../../PRODUCT.md). Dirección actual: [brief de la Experiencia interactiva](../../.impeccable/surfaces/src-pages-index-astro.md). Sistema documentado: [DESIGN.md](../../DESIGN.md).

## Origen del aviso de configuración

El mensaje «Impeccable found setup issues in your project…» es la notificación genérica de `CONTEXT_STALE`. Puede proceder de hallazgos informativos y no demuestra que el detector esté inutilizado. En esta versión la repetición se limita normalmente a una notificación semanal por hallazgo y ruta del proyecto.

El diagnóstico reprodujo:

| Hallazgo de `doctor` | Evidencia y resultado |
| --- | --- |
| `design-sidecar-stale` | Compara fechas de modificación de `DESIGN.md` y `.impeccable/design.json`, sin demostrar contradicción de contenidos. La primera comprobación confirmó coherencia interna entre los documentos, pero fue insuficiente para acreditar vigencia frente a la aplicación. La consolidación actualiza las referencias contrastadas y vuelve a comprobar el sidecar. |
| `design-md-color-drift`, `read-text #171717` | Falso positivo confirmado: el valor está en el estilo de `body` de `src/pages/read/index.astro`. La comprobación de colores de esta versión excluye `.astro`. Se ejecuta en `doctor`, no en la comprobación barata de inicio. No justifica modificar el CV web. |
| `config-build-path-unset` | Preferencia de construcción visual sin registrar. Es informativo y no impide usar el detector. La herramienta reserva la elección para un entorno con generación de imágenes disponible; no se ha inventado una preferencia para hacer desaparecer el aviso. Puede seguir provocando la notificación genérica. |

En la instalación examinada de OpenCode no hay un hook automático activo. El detector manual funciona. `.impeccable/config.json` registra únicamente excepciones de `overused-font` para Inter y Arial, con su justificación documental. No desactiva reglas completas ni archivos.

## Cómo repetir el análisis

Desde la raíz del repositorio, con la instalación de usuario utilizada en esta revisión:

```powershell
& "$env:USERPROFILE\.config\opencode\skills\impeccable\scripts\impeccable.cmd" doctor --json

& "$env:USERPROFILE\.config\opencode\skills\impeccable\scripts\impeccable.cmd" detect --json `
  "src/pages/index.astro" `
  "src/pages/read/index.astro" `
  "src/styles/interactive-experience.css"
```

Las rutas de instalación pueden variar. El segundo comando usa la configuración del proyecto; `--changed` no reproduce este alcance cuando esos archivos no están modificados. Los avisos orientativos llevan `advisory: true` y no hacen fallar el comando. El inventario siguiente corresponde al estado anterior a esta consolidación documental: la cantidad puede disminuir al documentar variantes ya existentes sin cambiar la UI.

## Inventario de los 27 avisos

El detector terminó con exit 0, sin avisos principales y con 24 avisos de `design-system-color` y 3 de `design-system-radius`. Son 20 valores distintos. Todos los números de línea siguientes corresponden a `src/styles/interactive-experience.css` en la revisión indicada.

### Tres declaraciones sin efecto en la presentación actual

| Línea | Valor | Comprobación |
| --- | --- | --- |
| 91 | Radio `21px` | La navegación solo se muestra en el layout desktop mejorado, donde se sustituye por radio `0`. |
| 123 | `#1d3d52` | El separador está oculto en la composición actual. |
| 564 | `#f8f6ef` | Regla de foco para `input`; las superficies examinadas no contienen ni generan inputs. |

Son candidatos a limpieza localizada. No necesitan convertirse en nuevos tokens ni justifican cambiar el render.

### Nueve apariciones de variantes justificadas

| Líneas | Valor | Uso y evidencia |
| --- | --- | --- |
| 289 | Radio `0.125rem` | Enlaces profesionales; corresponde al tratamiento `rounded-sm` de la referencia histórica incorporada. |
| 354 | `#224962` | Hover de filtros, presente en la referencia incorporada y la muestra del sidecar. |
| 530 | `#22445a` | Hover de acciones secundarias, presente en la referencia incorporada y el sidecar. |
| 559 | `#67e8f9` | Icono de LinkedIn, con el acento conservado en la aplicación. |
| 560 | `#fde047` | Icono del sitio web, con el acento conservado en la aplicación. |
| 561, 1646 | `#758f9f` | Iconos de descarga y contacto; uso base y de portada. La segunda aparición es posterior a la extracción documental inicial. |
| 581 | `#284b60` | Borde de Cerrar, representado en el sidecar. |
| 994 | `#6366f1` | Borde del nodo de Proyectos sin seleccionar, procedente de la referencia incorporada; el nodo seleccionado usa el acento de categoría. |

Su procedencia explica las variantes, pero la aplicación y las decisiones actuales determinan su vigencia. Se incorporan como roles documentales observados; no se cambian valores CSS para satisfacer el detector.

### Trece apariciones de la presentación sin mejora interactiva

| Líneas | Valores | Uso | Apariciones |
| --- | --- | --- | ---: |
| 187, 398, 421, 449 | `#edc767`, `#46504c` | Etiquetas, línea, nodos y periodos; la línea 398 contiene dos colores. | 5 |
| 428, 430 | `#3b4541`, `rgb(15 20 20 / 82%)` | Borde y fondo de los bloques de lectura. | 2 |
| 444, 457, 502, 520 | `#b6b9b4`, `#e1e1db`, `#d6d7d1` | Metadatos, párrafos, listas y Habilidades asociadas. | 4 |
| 518, 519 | `#53605a`, radio `0.2rem` | Borde y forma de las Habilidades asociadas. | 2 |

Son estilos activos cuando no se ejecuta la mejora. Su diferencia cromática está comprobada, pero no se ha acordado unificarla con la presentación interactiva. No equivalen a trece defectos funcionales.

### Dos valores heredados que también actúan con la mejora

| Línea | Valor | Uso |
| --- | --- | --- |
| 196 | `#f8f6ef` | Encabezado Trayectoria; también títulos del documento sin mejora. |
| 647 | `#3b4541` | Separador del Timeline en mobile. |

Se documentan como valores observados del estado actual. No se ha demostrado una necesidad de sustituirlos por otros neutros.

## Comprobación en navegador de la presentación sin mejora

Se ejecutó `pnpm build` con `test/fixtures/fictitious-resume.json`, `RESUME_PATH` absoluto y `PROFILE_SITE_BASE_URL=https://fraguio.github.io/profile-site/`. El build generó las dos páginas y el CV PDF de dos páginas. Los hechos del fixture son ficticios.

Un preview efímero propio y Playwright con Chromium `153.0.8010.12` comprobaron 1440 × 900 y 390 × 844, con JavaScript desactivado y activado. El control con JavaScript utilizó movimiento reducido, desplegó la trayectoria y activó Todo.

| Comprobación | Sin JavaScript | Con JavaScript |
| --- | --- | --- |
| Hitos disponibles tras mostrar toda la trayectoria | 6 | 6 |
| Etiquetas por categoría | Las tres usan `rgb(237, 199, 103)` | Experiencia `rgb(245, 198, 103)`, Formación `rgb(94, 234, 212)`, Proyectos `rgb(165, 180, 252)` |
| Nodos del documento básico | Dorados, presentes | Pseudo-elementos básicos retirados mediante `content: none` |
| Documento sin mejora | Detalles íntegros visibles; acciones de CV web y contacto operativas; filtros ocultos y sin lector dinámico | Mejora inicializada y controles disponibles |
| Overflow horizontal del documento | Ausente en ambos viewports | Ausente en ambos viewports |

También se inspeccionaron capturas temporales completas de las dos vistas sin JavaScript. No se versionan: la evidencia útil queda en las condiciones y resultados anteriores. El servidor propio se detuvo al finalizar.

En el detalle desktop actual se midieron fondo transparente, borde y radio exteriores de 0px, padding superior de 92px y marco interior con radio de 8px y padding de 0px. Esta comprobación justifica corregir la anterior muestra del lector de 16px y 24px de padding, sin modificar la aplicación.

## Consolidación y decisiones pendientes

- Se conserva el criterio de autoridad visual y actualización proporcionada en los documentos actuales.
- Se corrigen referencias verificadas de composición, lector y movimiento; las muestras siguen siendo una fotografía de esta revisión. La duración de despliegue de 2520ms es un valor observado, todavía pendiente de evaluación final según el brief.
- La presentación sin mejora conserva lectura y acciones en los tamaños comprobados. Una eventual unificación de su color o una limpieza de declaraciones sin efecto son trabajos localizados identificados, no requisitos automáticos para cerrar esta investigación.
- Las comprobaciones existentes de fallback están en `e2e/interactive-experience.browser.mjs`; comprueban disponibilidad de contenido, no igualdad cromática entre variantes. Si se acuerda cambiar ese comportamiento, ampliar esas pruebas únicamente para la decisión nueva.
- La auditoría local de 2026-12-02 está en `.impeccable/audit/2026-12-02T08-22-22Z__src-pages-index-astro.md`, dentro de un directorio excluido de Git. Registró observaciones sobre foco con colores forzados, altura de lectura, ampliación tipográfica y áreas táctiles. Pertenecen al estado examinado entonces; no se han revalidado aquí ni se trasladan como defectos actuales. Esta mención conserva su procedencia sin depender de que el archivo local exista en otra copia del repositorio.
- Esta revisión no ejecutó una auditoría completa de accesibilidad, rendimiento, dispositivos físicos ni otros motores. Los avisos del detector y sus cantidades no sustituyen esas comprobaciones.

## Verificación de la consolidación

- `pnpm build` con el fixture ficticio: correcto, incluidas las dos páginas y el CV PDF.
- Navegador: cuatro combinaciones de viewport y JavaScript; sin mejora se comprobó también la navegación efectiva al CV web. Las ocho muestras del sidecar se renderizaron en shadow DOM sin overflow horizontal de sus contenedores.
- Documentación: 34 roles de color presentes en CSS/Astro, 8 roles tipográficos y 8 muestras; frontmatter del mapa y del documento completo, referencias, narrativa y enlaces locales comprobados.
- Detector posterior: exit 0, sin avisos principales y 13 orientativos —11 de color y 2 de radio—. La reducción respecto a 27 procede de documentar valores existentes y actualizar el contexto del detector, no de cambiar el CSS ni de añadir supresiones de color o radio. El inventario original se conserva arriba para no perder sus conclusiones.
- `doctor` conserva el falso positivo de `read-text` y el aviso informativo de `buildPath`. El sidecar ya no aparece como desactualizado. No se afirma que el diagnóstico quede completamente vacío ni que el mensaje genérico no pueda reaparecer.
