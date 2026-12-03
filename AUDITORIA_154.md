# WortWald Deutsch 154 — mantenimiento tras la publicación de 153

Base: ZIP completo 153. Tres incidencias comunicadas por el usuario en la instalación actualizada. Sin cambios en los bancos, reglas pedagógicas, datos del perfil, Firebase real ni CSS. Se modifican únicamente la presentación solicitada de Cultura y Objetivos, la conciliación de nube y los identificadores de publicación.

## 1. Cultura

Retirado el botón «Alemania, Austria, Suiza y otras regiones · variantes» añadido históricamente por `ww84Culture83`. El inventario regional, sus fichas y la información cultural o léxica contextual no se eliminan. No se toca el diseño ni la navegación restante.

## 2. Objetivos de este fascículo

La versión anterior `ww31ChapterGoals` mostraba solo `grammarOf(c).title`, ejemplos de las primeras 60 filas del capítulo y una descripción cultural genérica. La 154 utiliza las asignaciones curriculares efectivas `ww137Ids(c)`, `WW137_FIRST`, las fichas `ww137NotesById` y el conjunto léxico permitido por `ww126Lex(c)`. Se distingue entre estructuras introducidas aquí y las demás expresamente asignadas al fascículo, sin calificarlas de repaso de otros fascículos en la lección de Gramática. Se indica que el repaso histórico se reserva a Consolidación y que A1-01 repasa exclusivamente sus propios contenidos. Comunicación se basa en el relato, textos y audios del capítulo; Cultura en su nota concreta. La cuadrícula conserva las cuatro tarjetas, clases CSS y diseño de 153. Se enlaza al ID del fascículo mostrado y se evita duplicar la cuadrícula.

Prueba Chromium aislada: 251 resúmenes, 372 vinculaciones, 11.015 referencias léxicas elegibles (no el total de filas léxicas históricas); 42.531 preguntas en el banco cargado. Se comprueba el contenido de cada resumen y la presencia de todos sus títulos asignados. DOM de seis fascículos de los niveles A1–C2, sin duplicados al renderizar ni errores de página. Atajo regional ausente en la ventana Cultura. Véase `PRUEBAS_OBJETIVOS_154.json`.

## 3. Guardado automático en nube

Mensaje observado por el usuario: «Hay dos avances diferentes. Se conservan ambos; elige una copia desde Perfiles.» No se dispone de las copias reales, de su marcador local ni de las trazas de Firestore; no es posible establecer si el conflicto concreto es real o un falso positivo. El algoritmo base de comparación ya existía en 144; el bloqueo de la reevaluación en estado conflicto estaba presente en 150–153.

Defectos confirmados en el código 153:
- Se exigían simultáneamente la revisión remota y el hash de contenido anteriores para reconocer un remoto sin cambios. Una revisión nueva con idéntico contenido podía provocar conflicto.
- Se comparaban los bytes JSON, aunque un mero cambio de orden de claves no implica un avance diferente.
- Si el servidor había aplicado una escritura pero no llegaba la respuesta, el marcador podía quedarse desfasado. Cambios locales posteriores podían acabar en conflicto.
- Una vez en modo conflicto, `tick()` sin elección salía inmediatamente, incluido el botón «Comprobar y guardar ahora». La reconexión no permitía revaluar el conflicto.

Correcciones de 154:
- Identificar la copia común mediante SHA-256 del contenido, independientemente de su revisión. Comparar además el JSON canónico (orden de claves de objetos; no se ignoran diferencias de valores, campos, tipos ni orden de arrays).
- Marcador compatible con el legado `ww95-cloud-marker:<perfil>`, vinculado al UID; los campos previos se conservan y se añaden huellas canónicas. No se cambia el formato del progreso ni el documento remoto.
- Guardar un registro de la huella exacta de escritura antes de la transacción. Si tras un fallo el servidor confirma esa misma huella, reconocer la copia como base conocida y continuar el guardado de cambios posteriores. Si la escritura del registro local falla, no se inicia una escritura remota. Si el servidor no contiene la huella prevista, no se presume una base común.
- El botón de comprobación, cambios locales y reconexión pueden reevaluar un conflicto; después de resolverse, el guardado automático continúa. Restaurar una copia remota limpia correctamente el estado interno de conflicto.
- Mantener transacciones condicionadas por revisión y sesión, lectura verificada, aislamiento por perfil y bloqueo de restauración durante una actividad. No se selecciona una copia por XP ni por fecha ni se mezclan automáticamente historiales distintos. El conflicto legítimo conserva ambas copias y solicita elección con respaldo.

Pruebas reproducibles: `tools/test_cloud154.cjs` (12 escenarios nuevos), `tools/test_cloud150.cjs` (regresión existente). Se prueban marcador antiguo, revisión nueva sin cambios, orden de claves, pérdida de confirmación tras el commit con reinicio y cambios posteriores, fallo antes del commit, fallo de almacenamiento, conflicto auténtico, reevaluación, reanudación, orden de arrays, restauración y divergencia posterior a pérdida de confirmación. Regresión de compresión, integridad, guardado offline, elección de copias, protección de actividad, sesión y cambio de perfil superada. Resultados en `PRUEBAS_NUBE_154.json` y `PRUEBAS_NUBE_REGRESION_154.json`. Backend simulado, sin conexión al Firebase real.

## 4. Publicación

Actualizar desde 153 con el parche incremental 153→154. Se entrega también el acumulativo 144→154 y el ZIP completo. Mantener el dominio/ruta, `firebase-config.json` real, `.git` y reglas de Firestore. No borrar caché ni almacenamiento de usuario. SHA-256 de CORE y manifiesto recalculados. Prueba simulada del service worker 153→154: 1.583 archivos íntegros, versión anterior conservada durante preparación, activación con una ventana, corrupción detectada/reparada, publicación mixta rechazada, aislamiento de cachés ajenas y futuras. Véase `PRUEBAS_SW_154.json`.

## 5. Alcance y validación real pendiente

No se modifica el banco de 42.531 preguntas, 161 fichas, 372 vinculaciones y 251 fascículos, las colas, exámenes, calificaciones, Consolidación ni las reglas de dominio. Se preserva A1-01 con tres microlecciones nuevas y el repaso histórico exclusivamente en Consolidación dentro de la ruta. Los datos y las ilustraciones son los de 153. Solo se modifican los elementos de presentación autorizados. No se ha inspeccionado el progreso real ni probado una instalación PWA publicada con Firebase. La aceptación de esta incidencia exige verificar guardado y restauración en los dispositivos reales; no se declara resuelto un conflicto real o sin base conocida de forma automática. Ver CHECKLIST_PUBLICACION_154.md.
