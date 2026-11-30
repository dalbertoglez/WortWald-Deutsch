# WortWald 121 — Kultur IV y auditoría de aleatorización

Base exacta: WortWald_Deutsch_120_PWA.zip. Actualización acumulativa desde 118. 12 asociaciones nuevas, todas recreaciones fotorrealistas, ninguna foto documental ni esquema nuevo. A1 42/42, A2 41/45, B1 16/43, B2 8/46, C1 7/46, C2 3/29; 117/251 notas con imagen, 134 pendientes. 759 recursos multimedia, 773 recursos de instalación. Se mantiene la optimización 120 sin cambios de rendimiento adicionales.

## Obtención visual

Una cuadrícula regular de doce escenas resultó correcta. Dos generaciones devolvieron carteles promocionales con cifras no verificadas y otro intento produjo dos fotografías de temas no pendientes (mercado y Biergarten). Se descartan íntegramente los carteles y las dos fotografías no asignadas; no se contabilizan. La descarga de Wikimedia sigue bloqueada (prueba de resolución DNS de upload.wikimedia.org fallida). No se ha alcanzado la meta de 50 fotografías por versión. Las imágenes recortadas son de 366 × aproximadamente 323 px; no se han ampliado artificialmente. Etiquetas bilingües de recreación y procedencia, WebP local. Los anteriores esquemas se conservan; no se cuentan como fotografía. Recomendación: separar la generación de originales en un encargo exclusivamente visual (sin números de versiones ni capturas de la aplicación) y luego integrar los archivos aprobados en lote. La herramienta de conversión no es el cuello de botella.

## Aleatorización: comparativa y corrección

Se revisaron las diferencias 118→119→120→121. La reducción del banco WW80 en 120 es determinista (grupos por texto de pregunta, deduplicación y umbrales, no RNG); el banco gramatical final tiene exactamente el mismo hash de JSON ordenado en 118 y 121 (e92e4ed0f0665b110b7952618e6e2c977da8c7017b05ec7ec1b3c1c975c0eb8d). Las 11.263 fichas con ejemplos también coinciden íntegramente (2f1be2b5b1e23dba3092429ead675fcb47a8df0cca104efb62125157df6f7e5c). Se mantienen los algoritmos existentes de selección, filtros y variedad, shuffle, ww34ShuffleGroup, ww47Seed, ww47Shuffle, ww93Renew/abandon y las rutas de exámenes, sin sustituir el azar por un orden fijo. En 121 solo cambia el identificador de versión, el registro visual y una rama de ww47Prepare (WW97).

Defecto preexistente confirmado mediante prueba aislada con preguntas editoriales de A1-22: si la parte no contiene ejercicios antiguos, la rama WW97 no ejecutaba la preparación anterior y no registraba ww47Prepared ni eliminaba ww47Renew. Volver a preparar podía alterar las alternativas aun sin un nuevo intento. Se corrige para que la primera preparación registre semilla no nula, se regenere cuando proceda y consuma la marca de renovación. Si se fuerza una colisión de semilla, se incrementa con aritmética uint32 y se evita cero. Se preserva el orden editorial (flashcard antes de su práctica), los IDs, el currículo y las sesiones ya almacenadas. No se fuerza una redistribución general de todos los bancos.

## Pruebas ejecutadas

Chromium local, 390×844, scripts reales cargados en orden; red bloqueada, almacenamiento simulado, modo de prueba interno activado únicamente en el entorno de auditoría. Los puntos de inspección se inyectan temporalmente en las pruebas, no en el código distribuido. Dos selecciones por formato en una muestra restringida de diez fascículos de los seis niveles, hasta doce candidatos por selección. Variación significa que cambia la secuencia semántica y/o distribución de opciones/elementos, no que todos los enunciados tengan que cambiar. Las conversaciones y relatos conservan orden narrativo; las presentaciones de vocabulario preceden a sus prácticas.

- 26/26 formatos presentan variación en 118 y 121, con 603 y 599 actividades aceptadas respectivamente, sin incidencias estructurales según ww115Issue. No se exige obtener 12 actividades si el corpus válido es menor (en especial crucigramas). No son partidas completas.
- 5 tipos de examen, dos generaciones por tipo: diagnóstico A1 (24), específico B2 (100), final C2 (100), examen del fascículo A1-01 (100), control acumulativo de cinco fascículos A2 (100). 848 preguntas comprobadas en 121, los cinco pares cambian, ww59Valid sin fallos. El diagnóstico conserva exactamente su lista de 24 preguntas al renderizarlo de nuevo dos veces.
- Dos muestras de 128 semillas por versión (una muestra de 128 en cada versión, 256 en conjunto), todas diferentes dentro de cada muestra. Para una permutación de 12 elementos la misma semilla reproduce el mismo orden y otra lo cambia, sin pérdidas. La semilla controla los procesos que la usan, no toda generación de preguntas (también se usa Math.random y fecha en otras rutas).
- Seis partes en los seis niveles (sub 0,1,3,4,6,7), más dos de sub 2 y 5: semilla guardada y estable al preparar otra vez, nueva tras ww47RenewPart, marca consumida, nueva secuencia, segunda preparación estable, opciones válidas. Sub 8 se cubre mediante los exámenes de fascículo y demás pruebas.
- Abandono real: A1-02, estado gris, nuevo intento desde 0 y con nueva semilla; bloque posterior y completados intactos. Agotamiento de vidas: estado rojo, nueva semilla y secuencia al iniciar de nuevo, sin alterar completados ni partes futuras. Prueba específica de colisión en rama exclusivamente editorial superada después de corregirla; fallaba en 118.
- Generación repetida de una pregunta cerrada WW97, 256 pruebas: respuesta correcta en posiciones 1–4: [66, 71, 60, 59]. Todas válidas; muestra orientativa, no certificación estadística universal. Banco de una nota gramatical: 544 preguntas en ambas llamadas, opciones variables.
- Las pruebas no prueban todas las combinaciones de 251 fascículos, todas las respuestas interactivas, persistencia real en Firebase ni tiempos en teléfonos físicos. No se modifica la aleatorización de una sesión ya guardada solo por actualizar el PWA. La regeneración es para un nuevo intento, no para reanudar o renderizar el actual.

## Integridad del PWA

- 251 portadas, 11.263 acepciones, 42.178 filas gramaticales, 26 formatos y todos los recursos anteriores conservados. 251 asociaciones culturales comparadas con el inventario; 12 nuevas. Texto y traducciones intactos.
- SW 118→121 con corrupción deliberada de lexicon-examples.js y una ilustración antigua: 773 recursos validados byte a byte; 82 descargas; ocho archivos de núcleo idénticos reutilizados. Recupera los dos dañados y elimina la caché antigua después de completar. Sin datos reales de Firebase.
- La configuración real de Firebase no se empaqueta. auth.js, cloud.js, profiles.js, session.js, firestore.rules, datos, ejemplos y manifest sin cambios desde 118. Versiones públicas 121. Sintaxis JS, CRC y overlay exacto del parche verificados durante el empaquetado.

## Nuevas notas
- A2-04 — Fotografías en el archivo municipal: Una trabajadora examina fotografías antiguas de una ciudad en un archivo. (366×323 px).
- A2-07 — Citas y puntualidad: Una cita de asesoramiento en una oficina, con un reloj en la pared. (366×323 px).
- A2-09 — Música en la ciudad: Una orquesta toca ante el público en una plaza. (366×323 px).
- A2-11 — La ensalada de patata no es igual en todas partes: Dos variantes de ensalada de patata: con vinagre y aceite, y con salsa cremosa. (366×323 px).
- A2-15 — Ropa en invierno: Una persona lleva gorro, bufanda, guantes y chaqueta de invierno. (366×324 px).
- A2-20 — Alojarse y pagar la tasa turística: Una pequeña pensión con flores en la entrada. (366×324 px).
- A2-23 — Recuerdos familiares: Un álbum familiar antiguo con fotos y cartas. (366×324 px).
- A2-24 — Invitación, detalle y celebración: Un invitado entrega un ramo de flores a su anfitriona. (366×324 px).
- A2-29 — Ocio cuando llueve: Una piscina cubierta con calles de natación. (366×323 px).
- A2-31 — Deporte entre club y vida cotidiana: Dos equipos juegan al balonmano en un pabellón. (366×323 px).
- A2-32 — Vida laboral y formación profesional: Un aprendiz recibe instrucciones en una máquina herramienta. (366×323 px).
- A2-34 — Animales autóctonos y sus hábitats: Un corzo en un bosque luminoso. (366×323 px).

## Próxima fase
Terminar A2-36, A2-38, A2-39 y A2-42 y avanzar B1. Priorizar originales fotorrealistas aprobados; no utilizar infografías promocionales ni declarar cifras no verificadas. Mantener la corrección de semillas y repetir estas pruebas al tocar el motor.
