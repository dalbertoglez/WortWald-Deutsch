# WortWald Deutsch 148 — Diversificación gramatical intensiva A1–C2

Base directa: 147. PWA completa y parche acumulativo 144 → 148. Se conservan identificadores, rutas de 251 fascículos, 161 notas, 372 vinculaciones, 1.569 recursos, perfiles, Firebase, calificación y planes guardados. Se mantiene la consolidación A1-01 en tres microlecciones nuevas y la preferencia 3–4 en las demás. No se suprime ninguna fila: los 16 duplicados exactos se reemplazan por otros contextos del mismo objetivo.

## 1. Contenido editorial

- 407 preguntas nuevas en 42 objetivos de los seis niveles, 108 preguntas históricas intervenidas en cuatro bancos, ocho notas enriquecidas. Total: 42.149 preguntas activas. Añadidas por nivel: A1 15, A2 59, B1 146, B2 103, C1 68, C2 16.
- 124 de completado contextual, 106 de reformulación guiada (elección de la frase objetivo), 104 de interpretación y contraste, 73 de análisis y detección. 52 nuevas filas de morfología controlada son elegibles para los modos de escritura y, según formato, de detección y transformación existentes. Las demás conservan la selección de respuestas para no exigir una única formulación cuando hay alternativas legítimas. No se ha implementado producción libre ni modificado la equivalencia de respuestas global.
- 108 filas intervenidas: 49 consignas del genitivo mixto acotadas a la variante -(e)ns; 16 duplicados exactos sustituidos por contextos distintos; 16 clasificaciones de adverbios contextualizadas; 13 escenarios de profesión; 10 mayúsculas iniciales; 8 concordancias temporales de gestern; un contexto de Luft; un contexto de reciprocidad. Seis filas reciben dos intervenciones. Comparación exacta de cada fila y nota con la 147 registrada en CORRECCIONES_148.json.
- Se contrastaron reglas concretas con Grammis (IDS): pronombre recíproco https://grammis.ids-mannheim.de/terminologie/502 ; artículo indefinido/plural sin determinante y flexión fuerte https://grammis.ids-mannheim.de/kontrastive-grammatik/3760 ; variantes del genitivo mixto https://grammis.ids-mannheim.de/fragen/28 ; Ersatzinfinitiv https://grammis.ids-mannheim.de/systematische-grammatik/1615 ; modalidad epistémica y deóntica https://grammis.ids-mannheim.de/kontrastive-grammatik/3363 . Revisión dirigida, no certificación MCER ni comprobación lingüística individual exhaustiva del banco histórico.

## 2. Subcompetencias prioritarias

| Objetivo | Filas 147 → 148 | Familias 147 → 148 | Mínimo filas por subcompetencia 148 |
|---|---:|---:|---:|
| Adverbios temporales, locales, modales y causales | 192 → 224 | 6 → 9 | 5 |
| Reciprocidad y reflexividad: einander, sich | 114 → 148 | 5 → 8 | 5 |
| Artículo cero: materia, profesión y nombres propios | 84 → 118 | 3 → 8 | 5 |
| Diminutivos, sufijos nominales y género | 140 → 173 | 5 → 8 | 5 |
| Pasiva con verbos modales y tiempos | 75 → 115 | 6 → 9 | 5 |
| Verbos modales para hipótesis y rumores | 72 → 102 | 7 → 9 | 5 |
| Aposición, títulos y concordancia de caso | 192 → 230 | 5 → 9 | 5 |

Los siete objetivos tienen 60 subcompetencias o grupos de práctica diferenciados en conjunto; cada uno de esos grupos tiene al menos cinco filas. Se etiqueta el banco histórico completo de esos siete objetivos y las nuevas filas de los 42 bancos. El selector 147 ahora utiliza la subcompetencia explícita como familia de muestreo en los siete prioritarios; las demás fichas mantienen el clasificador anterior. Las nuevas preguntas de los siete objetivos ofrecen retroalimentación adicional por subcompetencia. Se conservan las cuotas, paradigmas obligatorios y restricciones curriculares de 147. El inventario VARIEDAD_148.json incluye las 161 fichas. Todas alcanzan al menos 60 filas y ocho familias según el selector, pero en 154 fichas el indicador sigue siendo el heurístico de consignas. Esto no equivale a ocho subcompetencias validadas ni garantiza suficiencia para todas las excepciones. El mínimo de cinco filas por subcompetencia prioritaria es una base para rotación, no un objetivo final de dominio.

## 3. Cuarentena

Las 1.671 filas de A2 (839 de dass y 832 de obwohl) siguen fuera del motor. El archivo histórico permanece intacto. Sus dos plantillas anticipan la pasiva de B1 y son altamente repetitivas. Se añaden 11 ejercicios activos A2 sin pasiva en ambos objetivos y seis de pasiva de proceso en B1. No se reactiva automáticamente el material antiguo. Ver CUARENTENA_REVISION_148.json.

## 4. Pruebas y próximos pasos

- Motor real ejecutado en Chromium con almacenamiento de prueba: 42.149 filas válidas, 372 vinculaciones elegibles, 161 objetivos con al menos una fila elegible para examen, 1.288 filas seleccionadas por muestreo, 1.628 construcciones de las 407 nuevas filas en los cuatro modos solicitados. 407 nuevas elegibles para práctica; 394 superan el filtro de examen existente. Sin errores de arranque ni de construcción en esta prueba.
- 280 pruebas de dos extracciones sucesivas en los siete prioritarios: todas cubren las 8–9 subcompetencias en cada extracción sin repetir una fila entre las dos, con el mismo conjunto de exclusión. No mide la exposición en una sesión real completa ni entre sesiones guardadas independientes.
- Seis estimaciones de consolidación representativas idénticas a 147, A1-01 [100,100,100]. Se verifica que los contenidos, rutas y recursos ajenos a gramática son idénticos, así como la integridad del parche. No se ejecutan los 251 planes completos ni pruebas de sincronización Firebase o migración con perfiles reales. Ver PRUEBAS_REGRESION_148.json.
- 149: priorizar auditoría de sesiones reales y exámenes, distribución por subcompetencia a lo largo de varias microlecciones, recuperación de errores, dificultad y tiempos; extender la clasificación explícita a los 154 objetivos restantes por lotes, enriquecer primero las subcompetencias menos cubiertas, y estudiar producción guiada que acepte variantes sin alterar calificación sin autorización.
- 150: estabilidad PWA, actualizaciones desde 144, descarga offline completa, Firebase real, importación/exportación, móvil/tableta/ordenador y revisión visual.

Conservar configuración Firebase real y .git al actualizar. Exportar el progreso previamente.
