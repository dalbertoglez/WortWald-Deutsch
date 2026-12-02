# WortWald Deutsch 137 — Grammatik I

Base: PWA 136. Parche acumulativo desde 131. Primera auditoría curricular estructural con correcciones editoriales dirigidas, no certificación MCER ni revisión individual exhaustiva del banco.

## Resultados
- 159 notas (antes 157); 42,271 filas (antes 42.178); 360 vinculaciones de 251 fascículos, 91 con más de una nota; máximo 4.
- 12 notas editadas o nuevas, 6 bancos intervenidos, 26 reasignaciones de nota principal. Dos nuevas notas: sein y preguntas indirectas A2.
- A1-01: pronombres, sein, presente y V2. A1-02: artículos, indefinidos y preguntas. A1-03: haben, acusativo y posesivos. Se conserva el identificador histórico sein-haben para haben, sin convertirlo en una segunda nota de sein ni borrar datos del usuario.
- Adelanto de separables e irregulares (A1-06), modales (A1-09), dativo/preposiciones y contracciones (A1-13); pasado A2-03 y pluscuamperfecto B1-05. Las preguntas indirectas A2 se distinguen de la ampliación B1. Se diferencian lassen I y II.
- Orden de biblioteca por primera aparición; vínculos principal/secundarios y primera introducción alineados. Catálogo y ruta completos en GRAMATICA_137.json y GRAMATICA_RUTA_137.json.

## Motor
- Etapa gramatical: tarjeta previa a preguntas de cada objetivo vinculado. Primera parte: mínimo 4 por objetivo; 6 para la primera introducción de sein/haben, con formas personales explícitas. Partes posteriores: mínimo 2 por objetivo. Selección sembrada, variantes de respuesta cerrada, escritura, detección y corrección cuando la fila lo permite. Filtro de opciones repetidas/ambiguas y restricciones tempranas en bancos seleccionados. Se evita repetir la misma combinación de enunciado y respuesta dentro de la parte; si se agotan candidatos, se usa otro objetivo disponible.
- Mantiene las partes originales y amplía su extensión cuando hace falta. Se respeta el límite existente de 150 actividades por parte; en caso de exceso se retira práctica redundante y, como último recurso, práctica no obligatoria no narrativa. No se crean etapas nuevas.
- Etapa 7: recuperación de objetivos vinculados actuales o anteriores, sin nueva explicación. Repaso general: filtro por objetivos estudiados. Exámenes de fascículo: selección equilibrada dentro de las 25 preguntas gramaticales, sin cambiar las 100 preguntas ni el equilibrio de destrezas. Exámenes de nivel muestrean objetivos; no se exige que 25 preguntas cubran más de 25 notas.
- Sin cambios en datos narrativos, diccionario, medios, Firebase, perfiles ni código de almacenamiento. Sin migración destructiva ni borrado de sesiones.

## Validación efectuada
- 251 fascículos, 360 vinculaciones: comprobación del registro y banco utilizable; construcción de bloques de práctica a partir de entrada sintética, con tarjetas, cuotas y validez de opciones comprobadas.
- 8 fascículos de los seis niveles, 11 partes reales de etapa 4; preparación repetida estable, regeneración de semilla y cambio de secuencia. 7 exámenes de fascículo, 100 preguntas/25 gramaticales y objetivos vinculados representados.
- 1.569 recursos multimedia conservados byte a byte; hashes de arte y núcleo, sintaxis JS. No se ha ejecutado la prueba completa de Chromium o Firebase en producción.
- La generación exhaustiva de los 251 planes reales superó el límite de tiempo. No se declara verificación exhaustiva de todas las combinaciones, todas las microlecciones o de la adecuación semántica de cada pregunta. No se ha certificado cobertura MCER: el marco describe competencias, no un único orden gramatical obligatorio.

## Pendiente prioritario
- Segunda auditoría editorial por objetivo: revisar dependencias y contenidos de todas las filas, ambigüedades, duplicados semánticos y redundancias entre notas; comprobar objetivos de cada nivel y su cobertura acumulativa. Revisar la distribución de repaso y exámenes de nivel con múltiples semillas y la duración de partes extensas (en A1-01 hay cuatro partes en la etapa gramatical).
- Revisar errores lingüísticos del texto narrativo por separado para no romper sus ejercicios/diálogos asociados (ejemplos detectados: «Es regnerisch.», «Es Sonntag.», «haben ... spaziert»). No se han alterado estos relatos en esta versión.
- Probar navegación, progreso y audio en teléfonos y navegador real; sincronización Firebase real. Después, auditoría visual de calidad.
