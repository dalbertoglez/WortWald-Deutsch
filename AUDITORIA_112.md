# WortWald Deutsch 112 — Beta final II: calidad lingüística

Base: v111. Actualización acumulativa para v110. Auditoría editorial focalizada, con comprobación automatizada del diccionario y la generación de fichas; no equivale a una revisión lingüística humana exhaustiva.

## Cambios lingüísticos

- 550 pares alemán/español reescritos individualmente por lema y acepción exactos. 242 fórmulas «X sagt: Hier ist/sind …», 204 «Wir üben heute das Wort …», 101 ejemplos incorrectamente reutilizados en los diez grupos de frases más repetidas (siete conservados por ser pertinentes), y tres «Wir sprechen heute …» de A2.
- Distribución: A1 261, A2 117, B1 132, B2 21, C1 3, C2 16.
- 11.273 acepciones antes y después; se preservan los pares lema/acepción, niveles, temas y categorías. Se mantienen los identificadores y la ruta. Tres palabras de fascículos A2 comparten objeto con el diccionario y reciben únicamente el nuevo ejemplo; no se cambia el vocabulario activo ni el contenido de los relatos.
- Las capas editoriales antiguas que podían mostrar el ejemplo anterior se actualizan por la misma clave exacta. Las 550 fichas renderizadas en el motor incluyen ambos textos nuevos. No se modifican los bancos de preguntas ni sus identificadores. Se conserva la variación aleatoria de las opciones.

| Indicador | v111 | v112 |
|---|---:|---:|
| «Hier ist/sind» con personaje y verbo de habla | 242 | 0 |
| «Wir üben heute das Wort» | 204 | 0 |
| «Wir sprechen heute» | 1.343 | 1.340 |
| «Wir sollten» (comienzo de frase; requiere revisión individual) | 270 | 270 |
| Acepciones con frase alemana compartida | 1.326 | 1.219 |
| Frases alemanas compartidas distintas | 474 | 464 |
| Ejemplos bilingües ausentes | 0 | 0 |

## Identificación de la versión

El motor tenía dos asignaciones fijas de `document.title` a WortWald Deutsch 101, además de asignaciones intermedias sin versión o con 36. Mantenimiento mostraba 107 y las descripciones de copias podían llevar números antiguos. Ahora el título dinámico, mantenimiento y las descripciones de copias consultan el identificador de publicación expuesto por `WW94Update.release`. El HTML inicial y metadatos de Apple, PWA, service worker y version.json se han actualizado a 112. Se conserva el nombre estable del manifiesto y el esquema de datos y claves de almacenamiento. En próximas versiones, comprobar la coherencia de estos identificadores y no confundirlos con las versiones internas de migración.

## Comprobaciones y límites

- 550 fichas verificadas en la ejecución Node del motor, con DOM simulado; 11.273 acepciones con nivel, tema y ejemplos. Comparación exacta con v111: solo cambian los 550 pares de ejemplos en el diccionario.
- 251 portadas conservadas; 677 recursos multimedia; seis niveles. Banco editorial: 3.344 preguntas, mismos identificadores, validador sin errores; no se ha probado cada partida ni la calidad de todos los distractores.
- La revisión de la versión se hace sobre el código, metadatos y ejecución simulada. La prueba real de pestaña, interfaz, audio y Firebase en GitHub Pages continúa pendiente. No se modifican Firebase, reglas, multimedia ni almacenamiento.

## Pendientes

La revisión no está cerrada: quedan 1.340 ejemplos «Wir sprechen heute …» (B2 662, C1 678), 1.219 acepciones con frase compartida (no todas incorrectas) y 270 frases que comienzan «Wir sollten …» (no todas deficientes). Las categorías pueden solaparse y no deben sumarse como un total de errores. Priorizar ejemplos que no ilustran el significado o carecen de objeto/complemento, luego otros grupos repetidos. Revisar casos de polisemia con un docente. Mantener el principio de ejemplos naturales, sin frases de relleno; no incorporar rótulos internos de desarrollo a la interfaz. Continuar después con auditoría pedagógica y pruebas de usuario.
