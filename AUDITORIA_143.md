# WortWald Deutsch 143 — Ampliación editorial del banco gramatical

Base exacta: 142. Parche acumulativo desde 131. Nueva política editorial solicitada: ampliar con ejercicios elaborados, conservar las variantes válidas y evitar reducciones masivas motivadas únicamente por frecuencia de plantilla.

## Resultado
- 31.908 filas activas de la 142 conservadas exactamente, en su orden original.
- 9.045 variantes de los 16 bancos archivados en la 142 reincorporadas sin cambiar sus textos ni opciones. Se conserva el archivo histórico PREGUNTAS_ARCHIVADAS_142.json. Su retirada previa fue por predominio de plantilla, no por una invalidez lingüística demostrada. Se verificaron estructura y familia representativa; no se certifica una revisión individual de cada variante histórica.
- 442 propuestas nuevas redactadas individualmente, de las cuales 439 se incorporaron tras descartar 3 coincidencias de enunciado y respuesta. 47 bancos de los seis niveles reciben preguntas nuevas. No son un producto cartesiano de nombres, objetos y días. Hay ejercicios de completar, analizar funciones, escoger estructuras, interpretar significados y contrastar construcciones. Cada fila tiene consigna, respuesta y tres distractores.
- Total activo: 31.908 + 9.045 + 439 = 41.392. Son 567 más que en la 141 (40.825). No se recuperan las 1.671 filas en cuarentena de la 139 por anticipación de la pasiva de B1 en A2; cualquier reutilización requeriría reasignación y revisión curricular.
- Se conservan las 161 notas y las 372 vinculaciones. No se altera la lógica de selección por familias, las cuotas obligatorias, las semillas, el desafío de dominio, el ámbito de Consolidación, las microlecciones ni los exámenes de nivel. La ampliación se aplica en inicialización de bancos, sin sustituir sus filas existentes. Se invalidan solamente cachés internos de banco en el arranque. La interfaz, identidad PWA, Firebase y persistencia se conservan; solo se actualizan identificadores de release y hashes.

## Distribución de la ampliación
| Nivel | Bancos con nuevas preguntas | Recuperadas | Nuevas | Total activo |
|---|---:|---:|---:|---:|
| A1 | 10 | 0 | 82 | 8006 |
| A2 | 7 | 1048 | 63 | 8488 |
| B1 | 7 | 3309 | 72 | 10673 |
| B2 | 7 | 1155 | 68 | 5022 |
| C1 | 10 | 2988 | 103 | 5706 |
| C2 | 6 | 545 | 51 | 3497 |

## Comprobaciones ejecutadas
- 41.392 filas activas: sin duplicados exactos intrabanco ni filas rechazadas por el validador estructural. Las 9.045 filas archivadas están presentes en el banco activo. Las 439 nuevas se han convertido individualmente en preguntas del motor y validado con respuesta y cuatro opciones. Comparación de todas las notas, ruta y 31.908 filas anteriores con la 142 real.
- 251 fascículos y 372 enlaces comprobados; en cada fascículo se seleccionaron 25 preguntas de gramática distintas, válidas y con todos sus objetivos vinculados. Las nuevas preguntas de orden, presente, pronombres y sein son accesibles desde A1-01 a través del filtro existente.
- 80 muestras (16 bancos × 5 semillas), cada una con ocho familias diferentes, y cinco selecciones diferentes por banco. Se conserva la diversidad de la selección equilibrada, aunque la recuperación de variantes aumenta la proporción de las familias mayoritarias dentro del banco. No se promete que todas las rutas antiguas de selección sin equilibrio tengan la misma distribución.
- 251 desafíos normales y 251 con conjunto inicial vacío (50.200 preguntas generadas): exactamente 100 y cuatro cuotas de 25, sin referencias externas detectadas ni objetivos gramaticales omitidos. Se repitieron A1/A2 tras ajustar la consigna de orden; las pruebas B1–C2 no están afectadas (el banco orden solo se vincula a A1-01/A1-12).
- 21 intentos reales de inicio en siete fascículos de los seis niveles, tres selecciones diferentes por fascículo y reanudación exacta; plan histórico preservado. Pruebas mediante motor en Node VM, con render desactivado solo en la prueba de entrada y almacenamiento simulado.
- Sintaxis JavaScript, 1.569 recursos multimedia idénticos, hashes de arte acumulados, datos narrativos, diccionario, manifest, Firebase, autenticación, perfiles y almacenamiento conservados. No se incluye configuración real ni .git. ZIP íntegros por CRC y equivalencia SHA-256 del parche aplicado sobre 131.

## Límites y continuidad
La validación de estructura, selección y respuestas no sustituye una revisión lingüística individual de 41.392 filas. No se han realizado pruebas completas de navegación, dispositivos físicos o Firebase en producción. La recuperación de las variantes cambia el peso bruto de algunas familias; se conserva el selector equilibrado ya autorizado, sin cambiar el motor. En próximas ampliaciones, preferir preguntas editoriales originales, preservar variantes válidas y no retirar masivamente por repetición. Si hay un error inequívoco, corregirlo; si hay una decisión que afecta al motor o la interfaz, pedir autorización. Repaso automático de fascículos anteriores exclusivamente en Consolidación dentro de la ruta.
