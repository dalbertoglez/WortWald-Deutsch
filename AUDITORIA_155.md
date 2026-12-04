# Auditoría 155 — cambios derivados del uso real

Base exacta 154. Cuatro solicitudes: tiempo acumulado, combo continuo, dificultad y vocabulario progresivos, ocultar versión fuera de actualización.

## Tiempo y combo
- Campos persistentes por perfil `ww155TimeMs`, `ww155Combo`. Contador suma deltas activos sin duplicarlos; incluye aciertos, fallos y pruebas cronometradas activas, excluye navegación y aplicación oculta. Guardados periódicos y al cambiar visibilidad/salir. Los datos forman parte del progreso respaldado y sincronizado existente.
- Migración recupera tiempo de planes y sesiones aún almacenados; los tiempos históricos de sesiones ya finalizadas que no constan no son recuperables. No se fabrican datos. Importación conservadora: máximo de acumulados, no suma de historiales de posible solapamiento.
- Racha continúa al cambiar microlección; un fallo la reinicia. Parciales conservan la regla de no sumar ni reiniciar. Se conserva el récord; exámenes independientes no reciben nueva mecánica de combo. Racha anterior solo recuperable si constaba en sesión conservada.

## Progresión
- Origen: tarjeta `leider`, A1-01, ejemplo `Leider kann ich heute nicht kommen, ich bin krank.` generado como traducción completa aunque las dependencias léxicas no se verificaban. Nuevo ejemplo `Leider nicht.` (Por desgracia, no.). También se simplifican los contextos de allein, Moment y so. Ver CORRECCIONES_155.json.
- Control transversal de traducciones léxicas completas: se comprueban formas de palabras contra tarjetas presentadas antes de exigir producción. Las expresiones enseñadas como unidad pueden recuperarse como unidad; no se consideran todas sus palabras enseñadas individualmente. Restricciones más conservadoras en A1-01 a A1-05. Las frases que no cumplen se sustituyen por recuperación léxica, dictado para evitar ambigüedad, o práctica guiada. Se mantiene la procedencia de la actividad. No se altera la comprensión receptiva ni el banco gramatical; no se amplía repaso previo fuera de Consolidación. Aplica a nuevas partes y actividades pendientes aún no contestadas; no modifica calificaciones ni número de partes de planes existentes.
- No es una revisión individual de todas las actividades, un análisis morfosintáctico exhaustivo ni una certificación MCER. El guard verifica formas de superficie y no garantiza por sí solo todos los prerrequisitos gramaticales. No se aplica a la generación independiente de exámenes.

## Interfaz
Título sin número y metadatos de aplicación coherentes; número accesible en actualización de Configuración, identificadores internos intactos. Dos datos añadidos a la cuadrícula existente de Progreso. CSS sin cambios.

## Pruebas ejecutadas
PRUEBAS_155.json: Chromium aislado. Tiempo de 10 s + 20 s = 30 s, persistido; combo 3 al iniciar otra lección, 0 tras fallo; migración de ejemplo 123 s y combo 8; plan A1-01 lección 2, tres partes, 84 actividades en parte examinada y cero actividades inválidas según guard; 180 ejemplos de filas editoriales A1/A2/B1 con dependencias no presentadas sustituidos correctamente; seis sondas sintéticas A1–C2, todas protegidas. Banco efectivo 42.531; sin errores de ejecución/página en esta prueba final. No se han generado todos los planes ni todos los exámenes. Una primera prueba ampliada detectó 12 excepciones de traducción ambigua; corregidas con dictado y repetida la prueba. No se ha comprobado el render completo de Progreso en una sesión real.

PRUEBAS_SW_155.json: simulación de actualización 154→155, 1.583 archivos íntegros, detección y reparación de corrupción, rechazo de publicación incompleta, aislamiento de cachés y navegación/medios offline simulados.

PRUEBAS_NUBE_155.json: 12 regresiones de sincronización de 154, superadas en entorno simulado; no prueba de Firebase real ni de concurrencia nueva del contador entre dispositivos.

## Límites
Mantener copias antes de actualizar. Validación de progreso, tiempo, combo, sincronización y visualización en instalación real pendiente. No se suma el tiempo histórico ausente ni se fusionan automáticamente avances concurrentes. Ver CHECKLIST_PUBLICACION_155.md.
