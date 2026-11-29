# WortWald Deutsch 111 — Auditoría de beta I

Base: PWA 110 corregido. Alcance: análisis estático, ejecución del motor en Node con DOM y almacenamiento simulados, comprobaciones de contenido y pruebas unitarias simuladas de caché y copia en nube. No es una certificación lingüística, de seguridad o de accesibilidad. La navegación en Chromium ha sido bloqueada por la política del entorno (ERR_BLOCKED_BY_ADMINISTRATOR), por lo que la interfaz desplegada, audio real, Google y Firestore requieren prueba externa.

## Cambios realizados

1. Diccionario: 104 acepciones sin nivel, todas con campo temático explícito `C2 · …`, pasan a C2 (nivel de ubicación curricular, no certificación del MCER). Se reescriben 125 pares de ejemplos por lema y traducción, incluyendo 97 de esas 104 y 28 adicionales. Los siete ejemplos restantes del grupo ya contenían el término de forma pertinente. No se crean ni eliminan acepciones ni se cambian identificadores. Ejemplos: `der Haushalt` como presupuesto, `die Beweislast`, `die Nebenwirkung`, `das Mädchen`, `die Uhr`.
2. Copia en nube: `flush()` ya no confirma una copia sin sesión válida, conexión o estado de guardado confirmado; se conserva el aviso previo al cierre de sesión si no hay confirmación. Sin cambios en reglas de Firestore, perfiles o esquema de progreso.
3. Actualización PWA: la lectura de la respuesta del inventario se clona antes de calcular el hash para permitir reutilizarla. Se permite reutilizar recursos idénticos de v110 (mismo inventario); las 122 ilustraciones con hash explícito se comprueban individualmente, se descarga solo la que falte o no coincida y se limita a seis descargas simultáneas. Se rechazan inventarios con rutas duplicadas. Los recursos multimedia y su lista no cambian. Se eleva la versión a 111.

## Resultados de comprobaciones

| Control | Resultado |
|---|---|
| Fascículos | 251: A1 42, A2 45, B1 43, B2 46, C1 46, C2 29 |
| Portadas | 251 rutas distintas, existentes, sin pendientes |
| Inventario multimedia | 677 rutas únicas y existentes; 122 hashes de arte registrados |
| Diccionario | 11.273 pares lema/acepción únicos; sin campos vacíos de ejemplo, traducción, nivel ni tema |
| Ejemplos corregidos | 125 comprobados contra el registro de corrección |
| Banco editorial WW98 | 3.344 preguntas, 21 tipos internos, sin ID duplicado ni defectos según validadores de opciones, alcance e índices del motor |
| Planes de actividad | Muestra de 108 bloques (9 por fascículo, primero y último de cada nivel), 16.396 preguntas en una ejecución; sin partes vacías, opciones inválidas ni referencias fuera de alcance según validadores |
| Comprensión introductoria | Respuesta presente en opciones de los fascículos comprobados automáticamente |
| Buscador | Haus: primer resultado das Haus — la casa; se conserva polisemia |
| Estado de avance | Prueba de limpieza de azul huérfano: gris; verde conservado |
| PWA | Instalación simulada desde cero; reutilización de caché 110 con 1 ilustración dañada, recuperada; 691/691 recursos en la simulación con caché previa completa |
| Nube | Empaquetado/desempaquetado con caracteres alemanes y españoles; rechazo de hash erróneo; no confirma flush sin sesión |
| JavaScript | Sintaxis comprobada por Node |

Estas comprobaciones no cubren todos los caminos de interacción ni todas las combinaciones aleatorias. El banco WW98 no equivale a todas las preguntas que el motor puede generar ni a los 22 minijuegos.

## Hallazgos pendientes y prioridades

- **P1 — calidad de ejemplos.** Tras corregir los 125 pares, aún hay 242 entradas que usan la plantilla «X sagt: Hier ist/sind …». Además, 1.326 entradas comparten una frase alemana con alguna otra (474 frases distintas repetidas). La repetición no demuestra por sí sola un error, pero conviene comprobar que cada ejemplo contenga la forma flexionada o separable del lema y su acepción. No confundir 100 % de cobertura de campos con 100 % de calidad. Revisar en lotes por nivel y significado; no alterar el currículo activo ni los ID.
- **P1 — audio real.** El motor ya fragmenta relatos largos y contempla voces locales; la reproducción depende de voces alemanas, políticas de interacción y navegador. Probar C2-26, lectura automática/manual, dictado, radio, diálogo y cancelación al navegar. Comprobar Chrome/Edge y Safari iOS con y sin Internet. No se afirma que el audio haya sido validado acústicamente.
- **P1 — progreso y Firebase.** Validar en un perfil de ensayo: pausa/reanudación/abandono, examen, importación/exportación, pérdida de conexión, dos dispositivos, caducidad de sesión, conflicto nube/local. No experimentar con el perfil principal sin copia. No cambiar las reglas de producción sin emulador y casos de prueba.
- **P1 — instalación y actualización.** Probar GitHub Pages desde 108/110, caché incompleta, conexión lenta, ventana adicional, modo offline y reactivación. La simulación no comprueba el comportamiento real del navegador.
- **P2 — pedagogía.** Auditar cada minijuego y el banco de preguntas en sesiones completas: distractores plausibles, respuestas equivalentes, variedad de nombres y contextos, distribución y repetición espaciada. Revisar exámenes A1–C2 con docentes. No variar umbrales, dificultad ni desbloqueos sin acuerdo.
- **P2 — rendimiento.** El motor JS sin comprimir pesa aproximadamente 24 MB y acumula numerosas capas de versiones. Medir carga inicial, búsqueda, memoria y navegación en móviles; considerar consolidación modular con pruebas de regresión antes de refactorizar. Evitar reestructuración masiva en esta beta.
- **P2 — accesibilidad y diseño.** Verificar teclado, lector de pantalla, foco de diálogos, contraste, tamaños táctiles, zoom y estados de microlección no dependientes exclusivamente del color. Revisar visualmente los seis niveles; se han comprobado rutas de portadas, no la calidad estética de cada escena ni su recorte en dispositivos.
- **P2 — privacidad y seguridad.** Revisar exportación, tratamiento de datos locales, bloqueo de perfiles, dependencias Firebase y reglas con emulador. No publicar credenciales privadas ni configuraciones de administrador. No confundir sesión cooperativa con una barrera de seguridad frente al acceso físico al navegador.

## Criterios para la siguiente versión

Priorizar correcciones reproducibles y revisión por lotes. Mantener el vocabulario, los ID y el progreso; no introducir funciones nuevas ni nombres de fases internas en la interfaz. Conservar configuración Firebase activa y copia del progreso. Propuesta v112: revisión editorial sistemática y pruebas de regresión en dispositivos; ajustar prioridades según los fallos observados por el usuario.
