# Auditoría final — WortWald Deutsch 153

**Resultado: candidata a versión estable (RC), cierre de la fase principal de desarrollo.** Base 152. No equivale a certificar la instalación publicada, Firebase real ni la adecuación exhaustiva al MCER.

## Revisión editorial y del corrector

- 42.531 preguntas activas, 161 objetivos, 372 vinculaciones, 251 fascículos y 1.569 recursos multimedia; sin altas, bajas ni reindexación de preguntas.
- 29 consignas C1 precisadas: 24 alternativas a la pasiva (sein + zu) y 5 subordinadas reducidas sin verbo; se especifica la forma léxica solicitada para evitar respuestas escritas legítimas pero no previstas.
- 13 filas B2 con variantes escritas explícitas wärst/wärest y wärt/wäret; las preguntas de elección cerrada conservan su respuesta exacta. Nota gramatical B2 y dos traducciones de ejemplo precisadas. Seis pares auditivos B1 con traducción española corregida, sin alterar el alemán.
- Corrector: las opciones cerradas gramaticales se comparan exactamente; 438 filas presentan colisiones con la normalización general (400 ya protegidas por regla de mayúsculas, 38 no). Evita aceptar distractores que difieren por puntuación, sin alterar calificaciones históricas ni equivalencias de otros modos. Ver EDITORIAL_153.json.
- Revisión lingüística dirigida a familias y muestras, no lectura individual de las 42.531 filas. Se mantienen 18 objetivos con clasificación explícita completa y 143 con clasificación pendiente de completar. No se reintroduce cuarentena A2.

## Pruebas reproducibles

| Prueba | Resultado |
|---|---|
| Banco activo: estructura, respuesta correcta y distractores | 42.531 correctas aceptadas; 127.574 distractores rechazados; 0 filas inválidas o duplicadas exactas |
| Vinculaciones | 372; 1.488 selecciones de alcance comprobadas |
| Bloques gramaticales de desafío | 251 de 251; 6.275 preguntas, todos los objetivos asignados presentes |
| Consignas y variantes | 116 construcciones de las 29 consignas; 39 pruebas de variantes |
| Otros contenidos | 676 pares auditivos bilingües, 14.571 referencias léxicas, estructura de textos, traducciones y comprensión de 251 fascículos |
| Recorrido representativo | 49 planes, 89 microlecciones, 8.388 actividades, siete desafíos completos de 100 preguntas (25 por destreza), sin incidencias de alcance |
| Consolidación | Nueve planes, 29 partes, 2.309 actividades; sin objetivos propios ausentes, filas gramaticales repetidas ni actividades fuera del ámbito permitido |
| Consolidaciones largas | B2-01 587→400, C2-01 599→400; cuatro partes de 100; 57 y 56 actividades protegidas, respectivamente; 251 y 275 claves de cobertura conservadas |
| Estimaciones | 63 fascículos con 3 partes y 188 con 4; pueden variar según el historial |
| Migración 144 y 152 | XP, cursor, preguntas y orden, notas, historial y planes de 5 y 3 partes conservados. Comparación exacta de cola distinta únicamente por una marca interna de normalización de rol en cada muestra |
| Offline simulado | 1.583 archivos verificados; corrupción detectada y reparada, publicación mixta rechazada, cachés ajenas/futuras protegidas |
| Nube simulada | Conflicto preservado offline, importación remota, elección local, aislamiento de perfiles, protección de sesión y recuperación de conexión |
| Interfaz | HTML idéntico a 152 salvo identificadores de versión; estilos y recursos visuales intactos |

Informes JSON PRUEBAS_*_153.json y scripts de prueba en tools/. Las pruebas de migración registraron un error de URL no válida en el contexto aislado about:blank; las comprobaciones de datos pasaron, pero no se certifica una navegación real publicada. Los muestreos no cubren todos los historiales posibles. Las pruebas de nube y service worker son simulaciones, no conexiones con Firebase del usuario.

## Requisitos conservados

Repaso de fascículos anteriores exclusivamente en Consolidación dentro de la ruta; objetivos expresamente vinculados al fascículo cuentan como propios. A1-01 nuevo: tres partes de 100; otras consolidaciones preferentemente tres o cuatro sin perder claves protegidas. Planes iniciados no renumerados. Sin cambios de interfaz, reglas de dominio, umbrales, configuración Firebase ni almacenamiento. No se recalifican respuestas antiguas.

## Criterio de cierre

Publicar 153 como candidata estable y aplicar CHECKLIST_PUBLICACION_153.md con respaldo previo, perfiles de prueba, dos dispositivos, modo offline, recorrido y actualización real. Si pasa, adoptar 153 como versión estable de referencia. No se requiere otra versión por calendario; solo corregir incidencias observadas y enriquecer contenido en mantenimiento. La revisión lingüística individual, el piloto con estudiantes y la validación real de producción son trabajos distintos de esta auditoría.
