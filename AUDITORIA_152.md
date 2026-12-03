# Auditoría 152 — Consolidaciones y variedad gramatical

Base directa: 151. Paquete completo y actualización acumulativa desde 144. No cambia la interfaz ni el esquema de almacenamiento, Firebase, rutas, exámenes o calificación.

## Consolidación

- Solo para nuevos planes de la etapa 7, salvo A1-01, que mantiene su tratamiento de 145 y tres partes de 100. Los planes guardados, historial y lecciones completadas conservan tamaños y posiciones anteriores.
- Para colas superiores a 450 se intenta reducir a 400 mediante eliminación conservadora de actividades no protegidas. Se mantiene la cobertura de cada referencia léxica identificada, objetivo gramatical, pareja fascículo/objetivo, fascículo de origen, clase de ejercicio, destreza y combinación propio/histórico-destreza presentes en la cola candidata. Se preservan las actividades marcadas como obligatorias/protegidas y las que pertenecen a conversaciones. Se priorizan duplicados y se mantienen pisos proporcionales por destreza y procedencia, con protección adicional del contenido propio cuando escasea (objetivo orientativo del 25 %, sin inventar actividades adicionales ni imponerlo si no hay candidatos). La puntuación de debilidad favorece retener práctica prioritaria.
- Se prefieren tres partes para colas de 150–350 y cuatro para colas superiores a 350, con límites 50–150, fronteras válidas del motor y retorno al plan original si no cabe la reducción o partición. No se fuerza la eliminación de contenido protegido. Las colas menores conservan el comportamiento anterior. Las estimaciones de los 251 fascículos son 63 con tres partes y 188 con cuatro; no son promesas de tamaño real, que depende del perfil, candidatos disponibles, actividades protegidas y selección. No se renumera lo ya iniciado.
- Se mantiene el guardado y preparación de 149/150, rotación entre partes, recuperación de errores y filtro de alcance existente. Dentro de la ruta el repaso de otros fascículos sigue confinado a Consolidación; los objetivos asignados expresamente cuentan como propios. No se modifica la generación de otras etapas.

## Banco gramatical

64 preguntas nuevas (16 en cada uno de cuatro bancos), 2 correcciones de mayúscula de Antwort en su índice original. Total 42.531, sin eliminar filas ni reactivar la cuarentena A2. Los cuatro bancos conservan clasificación histórica heurística y reciben 16 etiquetas nuevas de subcompetencia en las filas nuevas (cuatro por banco, cuatro filas por etiqueta). No se declara reclasificación completa ni mínimo cinco por cada una de estas nuevas etiquetas. Se mantienen los 18 bancos completamente clasificados de 151.

| Objetivo | Filas 151 → 152 |
|---|---:|
| B1 Adverbios pronominales y correlatos | 955 → 971 |
| C1 Subordinadas reducidas y elipsis del verbo | 658 → 674 |
| C1 Campos topológicos | 659 → 675 |
| C1 Comparación de igualdad, proporción y grado relativo | 664 → 680 |

20 de completado contextual, 20 de análisis y detección, 12 de reformulación guiada y 12 de interpretación y contraste. 20 con producción controlada cuando el modo lo admite. Ver EDITORIAL_152.json y VARIEDAD_152.json. No equivale a revisión semántica individual del banco histórico.

## Pruebas ejecutadas

- Chromium con DOM y almacenamiento de prueba: 42.531 filas, cero inválidas y cero duplicados exactos por banco; 372 vinculaciones con filas elegibles; 256 construcciones para las 64 nuevas. Se comprobó la identidad de un plan guardado de cinco partes. 251 estimaciones dentro de los límites.
- Siete planes preparados con perfil sintético (A1-01, A1-02 y primer fascículo de cada nivel posterior), 21 microlecciones; en cada uno estuvieron representados todos sus objetivos propios, sin incidencias de alcance ni repetición de fila gramatical. Primer fascículo: 300 actividades y cero anteriores. Tres pruebas del reductor sobre colas ampliadas artificialmente a 601: 400 actividades repartidas en cuatro partes de 100, sin perder referencias identificadas ni actividades protegidas. Son pruebas controladas, no generación natural de una cola de 601.
- Dos pruebas adicionales de generación real del motor con ocho fascículos anteriores completados: B2-01 599 → 400, 57 actividades protegidas y 257 claves de cobertura en la cola de partida; C2-01 600 → 400, 57 protegidas y 275 claves. Cero claves perdidas al reducir. Después de preparar las cuatro partes de 100: 78/79 actividades propias y 322/321 históricas respectivamente, sin objetivos propios ausentes, sin preguntas gramaticales repetidas ni incidencias de ámbito. La conservación de claves se refiere a las colas candidatas durante la reducción, no a una medición exhaustiva de todas las competencias de un alumno.
- 29 microlecciones preparadas, 2.308 actividades en los nueve planes probados. No se han generado todos los planes de los 251 fascículos ni todos los estados de progreso; la distribución puede variar.
- HTML idéntico a 151 salvo identificador de versión. Datos curriculares, recursos, Firebase y archivos de perfiles/guardado intactos. Service worker probado con red y caché simuladas: 1.583 archivos verificados, rechazo de recursos corruptos/publicaciones incompletas, actualización desde caché 144, reparación, aislamiento y navegación offline simulada. No equivale a una instalación publicada real.
- Pruebas reproducibles: `python tools/test_engine152.py .` y `python tools/test_engine152.py . long` con Chromium y Playwright; `node tools/test_sw152.cjs /ruta/a/144-descomprimida`. Resultados JSON adjuntos.

## Pendiente

153: auditoría lingüística transversal, alternativas legítimas y validación de aceptación. Mantener interfaz sin cambios salvo autorización. La candidata estable requiere pruebas en publicación real, dispositivos físicos y Firebase del usuario; la dificultad y cobertura pedagógica real se deben contrastar mediante piloto. La clasificación explícita de los 143 objetivos restantes (incluidos cuatro parcialmente etiquetados) puede seguir como mantenimiento por prioridades. No se afirma certificación MCER ni finalización exhaustiva de las preguntas.
