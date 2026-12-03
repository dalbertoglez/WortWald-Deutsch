# Auditoría 151 — Cobertura gramatical y variedad

Base directa: 150. Entregas: PWA completa y acumulativo desde 144. No hay modificación visual ni cambios en arquitectura del guardado, Firebase, rutas, exámenes o calificación.

## 1. Cambios editoriales

- 273 preguntas nuevas (126 de completado contextual, 57 de análisis/detección, 50 de reformulación guiada y 40 de interpretación/contraste); 121 están etiquetadas para producción controlada cuando el modo del motor es compatible. El resto usa opciones cerradas. No se añade un formato de interfaz nuevo.
- Ocho bancos nuevos clasificados mediante reglas específicas de consigna, respuesta y contexto: negación, es impersonal, Lassen I y II, condiciones exceptivas, relativos genitivos, coordinación y extraposición. Los otros tres bancos ya clasificados (infinitivo con zu, finalidad y preguntas indirectas) se refuerzan hasta cinco filas en sus grupos insuficientes. Las etiquetas nuevas se aplican al selector existente, no a una nueva interfaz. Se preserva la selección obligatoria, el ámbito curricular y la rotación interpartes de 149.
- 14 filas históricas corregidas en sus posiciones: cuatro contrastes temporales incoherentes con presente en negación; dos preguntas de Futur I anticipado en A1 es impersonal sustituidas por presente; cuatro consignas de Ersatzinfinitiv ajustadas para exigir expresamente esa forma; cuatro consignas de imperativo de lassen precisadas para pedir forma breve sin -e. La ficha de Lassen II se matiza: con infinitivo dependiente normalmente se usa Ersatzinfinitiv, pero en determinados usos se documenta también gelassen. No se califica como universalmente incorrecta una variante legítima. Las opciones de las preguntas nuevas sobre Ersatzinfinitiv están delimitadas por la consigna. Referencias de contraste: https://www.duden.de/rechtschreibung/lassen ; https://www.duden.de/rechtschreibung/stehen_lassen ; https://grammis.ids-mannheim.de/progr%40mm/4067 .
- No se elimina ninguna fila; no se reactiva la cuarentena A2. Todas las filas nuevas se añaden al final de su banco, preservando los índices guardados de 149. Las correcciones mantienen los índices anteriores; la cola persistida no se reconstruye. El registro de error que deja de coincidir con una fila corregida se omite de la recuperación canónica según el mecanismo conservador existente. No se cambia equivalencia global ni corrección de respuestas.

| Nivel | Objetivo | Filas 150 → 151 | Familias explícitas | Mínimo filas/familia |
|---|---|---:|---:|---:|
| A2 | Infinitivo con zu | 1024 → 1026 | 9 | 5 |
| B1 | Finalidad con um … zu e infinitivo con zu | 969 → 970 | 9 | 5 |
| B1 | Preguntas indirectas avanzadas: orden verbal y registro | 949 → 951 | 8 | 5 |
| A1 | Negación: nicht y kein | 552 → 587 | 9 | 5 |
| A1 | Es impersonal: tiempo atmosférico y expresiones fijas | 119 → 154 | 8 | 5 |
| B1 | Lassen I: permitir y encargar una acción | 943 → 973 | 9 | 6 |
| B1 | Lassen II: posibilidad, abstención y Perfekt | 947 → 985 | 9 | 5 |
| B2 | Condiciones exceptivas: es sei denn, außer wenn, andernfalls | 567 → 601 | 9 | 5 |
| B2 | Relativos en genitivo: dessen y deren | 496 → 519 | 9 | 5 |
| C1 | Coordinación de constituyentes, comparaciones y Zeugma | 659 → 694 | 10 | 5 |
| C2 | Extrapolación, dislocación y elementos periféricos | 629 → 667 | 9 | 5 |

## 2. Cobertura

18 objetivos con clasificación explícita (158 grupos en total, mínimo 5 filas por grupo). Los otros 143 conservan el indicador heurístico; no se afirma que todas sus familias sean diferentes subcompetencias pedagógicas ni que se hayan revisado individualmente las 42.467 filas. Todos los bancos tienen al menos 60 filas y 8 familias según el motor. Los 143 pendientes quedan ordenados por concentración dominante en VARIEDAD_151.json. La clasificación nueva se basa en reglas concretas de los objetivos y en revisión de familias representativas, no en inspección semántica de cada pregunta histórica. Algunas familias siguen siendo muy numerosas; el selector las alterna, no elimina su contenido. Se han priorizado los bancos muy concentrados y los grupos escasos, no la ampliación indiscriminada.

## 3. Pruebas ejecutadas

- Se cargó el motor original de 150 y el de 151 en Chromium con DOM/almacenamiento aislados. Comparación de las 42.194 filas de 150: 42.180 idénticas, 14 correcciones documentadas, 273 filas añadidas al final; 161 objetivos, 372 vinculaciones, 251 fascículos. Todos los índices conservados; mismos vínculos. Cero filas duplicadas exactas dentro de un banco y cero filas inválidas según el validador real. Las 273 nuevas superan la prueba de elegibilidad en su primer fascículo vinculado. Se construyeron 1.092 preguntas (cuatro modos solicitados por fila; el motor usa el modo permitido) y 1.488 muestras de las 372 vinculaciones, con respuestas y ámbito válidos. 90 pruebas (5 semillas × 18 objetivos) cubrieron cada familia elegible en una extracción de tamaño igual al número de familias. Esta prueba no implica que un alumno vea todos los grupos en una única sesión real.
- A1-01 Consolidación: prerrequisitos marcados como completados y vocabulario presentado en perfil sintético; tres partes de 100, 300 actividades, ninguna de otro fascículo. No se ha repetido la auditoría exhaustiva de planes completos de todas las lecciones; el código de alcance, planes, exámenes y rotación no cambia.
- El HTML 151 es idéntico al de 150 salvo cuatro referencias de versión. Los datos curriculares, léxico, reglas de Firebase, perfiles, autenticación, sincronización y sesión son byte a byte idénticos. No se hace cambio de CSS ni plantillas de presentación. No hay modificación visual que requiera autorización. No se ha repetido la migración real con cuentas; se preserva el código de 150 y no se modifica la estructura de almacenamiento.
- Service worker real con caché/red simuladas y archivos exactos de 144 y 151: instalación rechaza publicación incompleta; 1.583/1.583 recursos verificados; corrupción detectada y reparada, rechazo de mezcla de versiones, caché futura y ajena conservadas; navegación y medio en red simulada desactivada. No equivale a instalación real en navegador ni a Firebase real. Ver PRUEBAS_SW_151.json y PRUEBAS_MOTOR_151.json. Repetir con `node tools/test_sw151.cjs /ruta/a/144-descomprimida` y `python tools/test_engine151.py . extended` (Chromium y Playwright).

## 4. Próximas fases y límites

La base pedagógica y técnica es amplia; la 151 es una candidata de continuación estable, no una certificación. No es imprescindible convertir las 143 clasificaciones heurísticas en explícitas antes de probar una publicación; conviene avanzar por prioridades. 152: reducir las consolidaciones anormalmente largas a 3–4 cuando sea posible sin perder objetivos y sin repasar fascículos anteriores fuera de Consolidación; seguir con bancos más concentrados (adverbios pronominales, elipsis de verbo, campos topológicos y comparativas). 153: revisión lingüística transversal, alternativas de respuesta y prueba de uso real. Antes de declarar versión de referencia: validar publicación, actualización, perfiles y Firebase entre dispositivos, offline y piloto de aprendizaje. Interfaz intacta salvo autorización expresa. Ver CHECKLIST_PUBLICACION_151.md.
