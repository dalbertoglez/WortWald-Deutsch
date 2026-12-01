# WortWald Deutsch 125 — Kultur VIII y voces alemanas

## Resultado
- 25 recreaciones fotorrealistas locales, todas las notas pendientes de C2. 251/251 notas con imagen; 251/251 portadas. 893 recursos multimedia, 907 recursos de instalación. Se mantiene la cobertura previa, que incluye esquemas didácticos: no son 251 fotografías.
- Las nueve primeras escenas son recortes verticales estrechos (137–174 px de ancho); deben revisarse o sustituirse por originales mejores. Las otras 16 son de aproximadamente 500 px de ancho. Las recreaciones no son fotografías documentales; un montaje promocional fue descartado.

## Audio
En v124, `ww116Run` permitía una utterance sin voz explícita si la lista de voces estaba vacía y había conexión. Esto puede activar la voz predeterminada del dispositivo, incluso una inglesa, aunque se solicite `de-DE`. Es una causa plausible, no un diagnóstico confirmado en el teléfono del usuario. También se localizó un camino heredado de diálogos/canciones que podía usar la voz implícita.

La v125 exige una voz con idioma alemán explícito; espera hasta 2,5 s cuando no hay ninguna disponible, normaliza el idioma de la voz seleccionada, prioriza voces naturales/mejoradas y proveedores conocidos, conserva la selección manual disponible, respeta modo local y ausencia de conexión. Si la voz falla antes de iniciar, intenta hasta tres voces alemanas en total, sin repetir las que han fallado durante la reproducción. Si falla después de iniciar, detiene la secuencia para reintentar sin omitir texto. Los diálogos y canciones heredados pasan por el controlador común; se mantienen los efectos de teléfono y reproductor moderno. No se descuentan escuchas por errores antes de iniciar. El usuario puede elegir Automático o preferir voces en línea y probar el diálogo en Configuración. No se suministran voces neuronales propias ni se cambia el motor TTS del sistema operativo.

## Pruebas
- Chromium en página local reconstruida con scripts reales, almacenamiento y síntesis simulados (sin PWA de red; la navegación externa está bloqueada). 251 asociaciones culturales comparadas con el inventario; 251 portadas; diccionario 11.263; gramática 42.178 filas; 128 semillas diferentes. 11 casos de audio superados: prioridad natural, lista tardía, lista inglesa, lista vacía, dos fallos sucesivos, voz manual, elección obsoleta, sin conexión, modo local, variante alemana, cancelación durante espera. No se ha comprobado el sonido físico de un teléfono.
- Service worker ejecutado con cachés y red simuladas desde v122: 907/907, 107 descargas y recuperación de un archivo corrupto.
- Código pedagógico y aleatorización sin cambios respecto a v124; no se repite la batería completa de la v121.
- Sintaxis JS, hashes de los 13 archivos de aplicación y de las imágenes registradas, existencia de todas las rutas y equivalencia de parche desde v122. Firebase, reglas, perfiles, almacenamiento y datos de curso conservados.

## Imágenes incorporadas
- C2-01 — Humor en el trabajo: Compañeros de trabajo ríen juntos en la oficina. (174 × 326 px).
- C2-02 — Condiciones del seguro: Dos adultos comparan documentos de seguros. (163 × 326 px).
- C2-03 — Publicidad y declaración nutricional: Una compradora compara información de envases de alimentos. (137 × 326 px).
- C2-04 — Préstamo entre museos: Personal de museo prepara un cuadro para su transporte. (174 × 328 px).
- C2-05 — Perspectivas narrativas: Un club de lectura comenta libros. (163 × 328 px).
- C2-07 — Comunicación científica: Investigadores hablan ante micrófonos sobre su trabajo. (137 × 328 px).
- C2-08 — Vecindario y cultura: Visitantes y un empleado conversan en una terraza. (174 × 330 px).
- C2-09 — Historia industrial: Un empleado observa fotografías industriales históricas en un archivo. (163 × 330 px).
- C2-10 — Alemán pluricéntrico: Dos estudiantes comparan mapas de un libro. (137 × 330 px).
- C2-11 — Propiedad horizontal y fondo de conservación: Propietarios consultan a un profesional sobre obras en un edificio. (500 × 328 px).
- C2-13 — Planificación doméstica: Una familia revisa conjuntamente documentación y gastos. (499 × 328 px).
- C2-14 — Organización laboral: Trabajadores y un moderador conversan en una mesa. (500 × 328 px).
- C2-15 — Familiares cuidadores: Familiares comparten experiencias en un grupo de conversación. (500 × 328 px).
- C2-16 — Digitalización del trabajo: Una profesional de recursos humanos revisa candidaturas en el ordenador. (499 × 328 px).
- C2-18 — Información multilingüe a viajeros: Viajeros se orientan mediante indicaciones multilingües en una estación. (500 × 328 px).
- C2-19 — Juegos lingüísticos en radio: Dos locutores de radio conversan y ríen ante micrófonos. (500 × 328 px).
- C2-21 — Autonomía y explicación médica: Un médico explica documentos a una paciente. (499 × 328 px).
- C2-22 — Minimización de datos cotidianos: Una persona revisa permisos en un teléfono móvil. (500 × 328 px).
- C2-23 — Participación escolar: Adultos debaten en un aula. (505 × 334 px).
- C2-24 — Encuentros literarios: Una autora lee un libro ante el público. (502 × 334 px).
- C2-25 — Cortesía cotidiana: Dos personas conversan amablemente en una puerta. (505 × 334 px).
- C2-26 — Citas periodísticas: Una periodista toma notas durante una cobertura en exteriores. (505 × 333 px).
- C2-27 — Vida asociativa: Miembros de un club deportivo homenajean a un compañero. (502 × 256 px).
- C2-28 — Desarrollo rural: Un grupo delibera sobre planificación local con ayuda de mapas. (505 × 333 px).
- C2-29 — Transformación económica regional: Un antiguo edificio industrial se rehabilita. (505 × 335 px).
