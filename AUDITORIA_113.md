# WortWald Deutsch 113 — Beta final III: consolidación lingüística

Base: v112. Entrega completa y actualización incremental desde v112.

## Resultado editorial

- 1.421 pares bilingües sustituidos por ejemplos contextualizados, asociados al lema y significado exactos. 1.340 corresponden a la totalidad de la familia «Wir sprechen heute …» en el diccionario activo (662 B2 y 678 C1); 81 pertenecen a los diez grupos de frases compartidas más numerosos. Se conservan las frases compartidas que sí ilustran la acepción; en algunos grupos se han reescrito todas las fichas porque el ejemplo original no contenía el lema.
- Distribución total de las correcciones: A1 0, A2 22, B1 20, B2 665, C1 682, C2 32. Se conservan las 11.273 acepciones, traducciones de los lemas, categorías, niveles, temas, identificadores y estructura de aprendizaje.
- Las nuevas frases muestran el término en contexto, con su flexión, régimen o colocación cuando procede. Se aplican también a las capas editoriales antiguas que podían mostrar el ejemplo anterior. El registro TSV externo conserva los textos anteriores y los nuevos por acepción. Los datos históricos de las capas antiguas permanecen en el código por compatibilidad; los recuentos se refieren al diccionario efectivo.

| Indicador | v112 | v113 |
|---|---:|---:|
| «Hier ist/sind» con personaje y verbo de habla | 0 | 0 |
| «Wir üben heute das Wort» | 0 | 0 |
| «Wir sprechen heute» | 1.340 | 0 |
| «Wir sollten» (comienzo de frase, no implica necesariamente error) | 270 | 270 |
| Acepciones con frase alemana compartida | 1.219 | 1.133 |
| Frases alemanas compartidas distintas | 464 | 454 |
| Acepciones sin ejemplo bilingüe | 0 | 0 |

## Hallazgos para revisión posterior

No todas las frases compartidas son incorrectas: una misma oración puede ilustrar más de un término. Los indicadores de repetición sirven para priorizar la revisión, no para contar errores lingüísticos. Las 270 frases «Wir sollten» también requieren evaluación individual. Se ha identificado que algunos glosarios españoles requieren un ajuste independiente, por ejemplo `das Staatsoberhaupt` (jefe/a del Estado, no estrictamente «jefatura del Estado»), `der Hauptdarsteller` (actor principal), `die Sensationslust` (afán de sensaciones/sensacionalismo), y términos poco usuales o especializados que merecen validar su selección, como `der Gegenstandpunkt`, `die Forschungsarbeitshypothese` o `die Energiebelastung`. Se conservan las claves actuales para no cambiar inadvertidamente la asociación con ejercicios y progreso; el registro de ejemplos ofrece traducciones contextuales correctas cuando el glosario es aproximado. Se recomienda una revisión separada de lemas, traducciones y nivel MCER con un docente. No se considera realizada una revisión humana independiente del conjunto del diccionario.

## Comprobaciones técnicas

- Ejecución Node con DOM simulado: 1.421 fichas muestran los nuevos ejemplos alemán y español; 11.273 acepciones completas; la comparación con v112 confirma exactamente 1.421 cambios en los dos campos de ejemplo, y 9.852 fichas sin modificaciones. Se mantienen los campos no editoriales.
- 251 fascículos con las mismas portadas, seis niveles, 677 recursos multimedia. Banco editorial de 3.344 preguntas con los mismos identificadores y contenido (ignorando el orden aleatorio); validador estructural sin errores. Comprobados además el orden del buscador para «Haus» y el restablecimiento de casillas azules sin sesión.
- Identificador de publicación 113 en HTML, metadatos, título dinámico, mantenimiento, copias, PWA, service worker y version.json. Nombre estable del manifiesto, migraciones y almacenamiento sin cambios.
- No se modifica la autenticación, las reglas de Firestore, la sincronización ni el archivo de configuración activa de Firebase. El PWA completo y el parche no incluyen `firebase-config.json` activo.
- Prueba simulada del service worker: reutilización de caché v112, redescarga de una portada deliberadamente dañada, inventario completo de 691 elementos y limpieza de caché anterior; comprobación de copia de progreso y rechazo de hash erróneo. Pendiente comprobar la aplicación publicada en navegador, audio y Firebase en dispositivos reales.

## Próximos pasos

Queda cerrada esta familia concreta de ejemplos artificiales, no la calidad lingüística global. Priorizar en adelante revisión de frases compartidas problemáticas y las fórmulas «Wir sollten»; no aumentar el léxico indiscriminadamente. Se puede combinar el remate lingüístico con la auditoría pedagógica de distractores, variantes, dificultad y minijuegos. No mostrar etiquetas internas de desarrollo en la interfaz.
