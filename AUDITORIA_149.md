# WortWald Deutsch 149 — Aprendizaje, rotación y evaluación

Base directa: 148. PWA completa y parche acumulativo 144 → 149. El requisito del usuario sigue siendo estricto: dentro de la ruta el repaso de otros fascículos se realiza exclusivamente en Consolidación (sub 7). Las notas expresamente vinculadas al fascículo actual son objetivos actuales aunque se introdujeran antes. El desafío de dominio es local; no se modifican los exámenes independientes, de nivel o control en su alcance, ni las funciones voluntarias de repaso a medida. No se altera la ruta, la calificación general, el reloj, el número de actividades, los planes ya iniciados ni Firebase. No se elimina ninguna pregunta ni se reactiva la cuarentena A2.

## 1. Rotación entre microlecciones nuevas

- La 148 equilibraba familias con un conjunto de exclusión por extracción, pero ese conjunto no sobrevivía necesariamente al siguiente bloque. WW149 etiqueta las preguntas gramaticales generadas con índice de fila y familia. Los planes nuevos de Gramática y Consolidación guardan referencias compactas por parte (`ww149History`); las referencias permanecen cuando el motor libera la cola de la parte superada. El selector cuenta las familias de partes anteriores y evita filas ya utilizadas si hay reservas elegibles. Si el banco elegible se agota, se mantiene el ejercicio original: no se reduce la cuota ni se promete ausencia absoluta de repeticiones. Se conservan paradigmas y preguntas obligatorias de la primera parte, objetivos locales, orden de las restantes actividades y número de plazas. No se reindexan planes guardados ni se reconstruye una cola iniciada.
- Recuperación de errores: en Consolidación se pueden sustituir hasta tres plazas gramaticales no obligatorias por errores registrados y elegibles del alumno. Se exige que la fila canónica actual reproduzca pregunta, tipo, fuente y respuesta; los registros obsoletos o ambiguos se omiten. Se conserva `baseUid` para que la reparación alimente el historial existente. No se marca un error como reparado por haberlo seleccionado, ni se borra el registro. El historial de errores de partes anteriores evita repetir el mismo error en el mismo plan. No se introduce esta recuperación histórica fuera de Consolidación. No se cambian vidas, umbrales, cronómetro o criterio de reparación de tres días.
- Escritura guiada: tres filas nuevas de imperativo singular admiten explícitamente Hol/Hole, Mach/Mache y Lern/Lerne en respuesta escrita. Se mantienen opciones cerradas con una única clave; no se habilita equivalencia abierta ni se modifica la corrección global. En el desafío y exámenes que emplean `ww137ExamGrammar`, las filas editoriales etiquetadas como no aptas para producción o con alternativas explícitas se presentan como elección; los demás ejercicios conservan el criterio anterior. No se cambia el número de preguntas ni la nota de corte.

## 2. Cobertura editorial

45 filas nuevas en cuatro bancos: 3 A1 (imperativo), 16 A2 (infinitivo con zu), 26 B1 (finalidad y preguntas indirectas). Total 42.194. Se preservan las 42.149 filas activas anteriores. Las tres nuevas clasificaciones completas se elaboran a partir de las consignas y formas de las preguntas, con las nuevas filas etiquetadas explícitamente. No es validación semántica individual de todas las filas históricas.

| Objetivo | Filas 148 → 149 | Grupos 149 | Mínimo de filas/grupo |
|---|---:|---:|---:|
| Infinitivo con zu | 1008 → 1024 | 9 | 3 |
| Finalidad con um … zu e infinitivo con zu | 956 → 969 | 9 | 4 |
| Preguntas indirectas avanzadas: orden verbal y registro | 936 → 949 | 8 | 3 |

En conjunto, 10 objetivos tienen clasificación explícita (7 previos + 3 nuevos); 151 mantienen el indicador heurístico basado en consignas. Tres nuevos grupos todavía tienen 3–4 filas; priorizar ampliación hasta al menos cinco. Todas las fichas mantienen al menos 60 filas y ocho familias según el clasificador, no necesariamente ocho subcompetencias semánticas validadas. No se declara cobertura completa de todas las excepciones. Ver EDITORIAL_149.json, VARIEDAD_149.json y GRAMATICA_149.json.

## 3. Planes preparados por el motor real

Chromium, almacenamiento aislado y perfiles de prueba con prerrequisitos marcados como completados; se prepararon colas reales mediante `ww37Plan` y `ww47Prepare`, se avanzó el índice y se vació la parte anterior como hace el motor, sin contestar cada actividad ni medir tiempo de alumnos. 14 planes, 38 microlecciones, 3878 actividades, 846 gramaticales; ninguna fila gramatical repetida dentro de un plan en esta muestra. Todas las partes conservaron su ámbito y resultaron idénticas al prepararlas otra vez sin renovar. Gramática: todos los objetivos vinculados presentes, ninguna actividad de otro fascículo. Consolidación: 1639 actividades de fascículos anteriores en la muestra; A1-01 ninguna. No se exige que todas las subcompetencias se cubran en un único fascículo o sesión.

| Consolidación | Tamaños | Actividades gramaticales | Actividades de fascículos previos |
|---|---|---:|---:|
| A1-01 | 100, 100, 100 | 24 | 0 |
| A1-02 | 66, 66, 66 | 52 | 73 |
| A2-01 | 130, 130, 130 | 92 | 244 |
| B1-01 | 106, 106, 105 | 75 | 204 |
| B2-01 | 100, 100, 100, 100, 101, 100 | 156 | 373 |
| C1-01 | 149, 149, 149, 149 | 146 | 372 |
| C2-01 | 100, 100, 100, 100, 101, 100 | 151 | 373 |

Se mantienen tres partes de 100 en A1-01; los casos B2-01/C2-01 exceden 600 actividades y conservan seis partes según el criterio 144–148. No se recorta contenido para forzar cuatro partes. Intervalo observado: 66–149 actividades; son tamaños, no duración. La regla de 50–150 y máximo seis partes se mantiene. Las duraciones reales dependen del modo, alumno y audio; no hay datos de usuarios.

## 4. Exámenes

6 desafíos completos: 100 preguntas cada uno, 25 de cada destreza (gramática, vocabulario, lectura y audio), todos los objetivos gramaticales locales representados, cero duplicados y 100/100 respuestas canónicas aceptadas por el calificador. La escritura aparece dentro de las destrezas según los modos existentes. La cifra de tiempo es la suma de presupuestos nominales de cada actividad, no tiempo efectivo ni necesariamente límite del examen. No se ha medido dificultad psicométrica ni discriminación de distractores con estudiantes.

| Fascículo | Preguntas | Respuesta escrita | Presupuesto nominal |
|---|---:|---:|---:|
| A1-01 | 100 | 16 | 78 min 2 s |
| A2-01 | 100 | 23 | 78 min 15 s |
| B2-01 | 100 | 24 | 77 min 5 s |
| C2-01 | 100 | 19 | 84 min 40 s |
| B1-01 | 100 | 16 | 82 min 39 s |
| C1-01 | 100 | 26 | 75 min 31 s |

## 5. Comprobaciones complementarias

- Comparación controlada del mismo selector y banco 149, tres extracciones de cuatro filas por objetivo y tres semillas: 483 casos. Extracciones independientes: 706 repeticiones de fila y 4461 familias acumuladas por caso; historial compartido: 0 repeticiones y 5607 familias acumuladas. No es una comparación de sesiones completas 148/149.
- Cuota gramatical del desafío: 251/251 fascículos superan 25 preguntas, objetivos actuales, validez, ausencia de duplicados y calificación de respuesta canónica. No son exámenes completos de los 251.
- Etapas restantes de A1-02: 8 partes preparadas, 0 incidencias de ámbito/propietario en las partes evaluadas; 0 errores de generación. Persistencia simulada: {"historyPreserved": true, "index": 1, "firstPartCleared": true, "repeats": 0}.

- Inventario ejecutado: 42.194 filas estructuralmente válidas, 161 objetivos, 372 vinculaciones elegibles, 251 fascículos. Prueba específica de recuperación: se recuperó la misma pregunta de A1-01 en la consolidación A1-02 con su clave; no en Gramática, y el historial de errores permaneció intacto. Tres variantes válidas y distractor inválido probados con el comparador del motor. El modo de prueba no realizó todas las interacciones reales de alumno ni la descarga offline. Ver PRUEBAS_REGRESION_149.json y PRUEBAS_COMPLEMENTARIAS_149.json para datos completos y límites.

## 6. Siguiente fase

150: estabilización técnica, actualizar desde 144 y 149 con copias reales anonimizadas del progreso; comprobar Firebase real, offline, restauración, multi-dispositivo, actualización/caché y rendimiento de generación en móvil; pruebas de accesibilidad y visuales. Seguir midiendo tiempo real y dificultad con voluntarios; ampliar la clasificación de los 151 objetivos restantes y los grupos con menos de cinco filas en una fase editorial posterior. No declarar dominio por cobertura de banco ni reducir contenido sin validar con el usuario.

Conservar `.git`, dominio/ruta, configuración Firebase real y exportar el progreso antes de sustituir archivos.
