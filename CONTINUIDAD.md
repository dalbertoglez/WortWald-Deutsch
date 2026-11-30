# WortWald Deutsch — ficha de continuidad (v122)

## Estado de v122 — Kultur V
- Base exacta: WortWald_Deutsch_121_PWA.zip. Se entregan PWA completo y parche acumulativo 118→122 (última versión publicada conocida); también parche 121→122.
- 33 nuevas recreaciones fotorrealistas, sin esquemas adicionales: A2 +4, B1 +26, B2 +2, C2 +1. 150/251 notas ilustradas, A1 y A2 completos, B1 42/43 (B1-36 pendiente). B2 10/46; C1 7/46; C2 4/29. 101 pendientes; 792 multimedia. Doce recortes panorámicos de resolución modesta; reemplazar cuando haya originales mejores. No se incorpora el gesto incorrecto ni el cartel promocional generado.
- Motor v121 intacto salvo asociaciones visuales e identificador de versión. Regresión dirigida de semillas, colisión, reanudación, abandono, contenido y SW 118→122 superada. No se repite la batería completa de 26 formatos en esta iteración visual; permanece documentada en PRUEBAS_ALEATORIZACION_121.json. Firebase y dispositivos físicos pendientes. Mantener el progreso y configuración activa; no incluir firebase-config.json ni .git en los ZIP.
- Consultar AUDITORIA_122.md, INVENTARIO_VISUAL_122.json, KULTUR_122.json y PRUEBAS_REGRESION_122.json. Próxima fase: B1-36 y ampliación B2/C1/C2.

---

# WortWald Deutsch — ficha de continuidad (v121)

## Estado de v121 — Kultur IV y aleatorización
- Base exacta: WortWald_Deutsch_120_PWA.zip; parche acumulativo 118→121 solicitado porque 118 es la última versión instalada. PWA completo incluido.
- 12 escenas fotorrealistas nuevas (sin esquemas adicionales); 117/251 notas con imagen, A1 42/42 y A2 41/45. Pendientes: A2-36, A2-38, A2-39, A2-42 y niveles superiores. 759 multimedia, 251 portadas, 11.263 acepciones, 42.178 filas de gramática, 26 formatos. No se alcanzó la meta de 50 fotos. Descartar carteles generados con estadísticas inventadas; usar inventario y catálogo reales. Separar originales fotográficos de los informes de versiones.
- Pruebas comparativas 118 y 121: 26 formatos y cinco tipos de examen presentan variación; el banco final y las fichas coinciden byte a byte tras serializar. Corrección WW97 en ww47Prepare para partes exclusivamente editoriales: guardar semilla y consumir ww47Renew; colisión forzada resuelta; preservar orden pedagógico y las sesiones en curso. Abandono y agotamiento de vidas regeneran semilla y reinician solo el bloque correspondiente. Las optimizaciones de la 120 se conservan. No se garantiza una prueba exhaustiva de todas las combinaciones.
- Consultar AUDITORIA_121.md, PRUEBAS_ALEATORIZACION_121.json, INVENTARIO_VISUAL_121.json y KULTUR_121.json. No incluir configuración real de Firebase; preservar `.git`, reglas, perfiles, datos y progreso. Pruebas en dispositivos reales y Firebase de producción pendientes.

---

# WortWald Deutsch — ficha de continuidad (v120)

## Estado de v120 — Kultur III y rendimiento
- Base exacta: WortWald_Deutsch_119_PWA.zip. Entrega completa v120 y parche acumulativo 118→120.
- 105/251 notas con imagen local, 146 pendientes; A1 42/42. 50 recursos nuevos: 20 escenas fotorrealistas (8 recortes de generaciones y 12 recuperaciones históricas), 30 mapas/esquemas. No son 50 fotografías. 747 recursos multimedia; 251 portadas; 11.263 acepciones; 26 formatos. Las fotografías originales de Commons siguen sin poder descargarse.
- Usar INVENTARIO_VISUAL_120.json y KULTUR_120.json como fuente de asociaciones y procedencia. No usar las cifras de los carteles promocionales generados. No confundir recortes o esquemas con fotografías documentales.
- Optimización: banco gramatical final canónico en WW80 (42.178 filas; cadenas JSON por grupo con getters); no restaurar antiguas tablas sustituidas. Índice C2 conserva la primera coincidencia y libera memoria. Cache reutiliza núcleo con hash verificado. Mantener nombres, IDs, rutas antiguas y almacenamiento; no incluir configuración real de Firebase.
- Nuevo preparador de lotes tools/kultur_batch.py; revisar y aprobar los originales antes de integrar.
- Próxima versión: priorizar escenas fotorrealistas y fotos documentales de A2/B1; conseguir lotes de originales en entorno con descarga habilitada. Mantener la fase visual antes de viñetas y limpieza definitiva. Pruebas reales de móviles, Firebase y GitHub Pages pendientes.
- Ver AUDITORIA_120.md para mediciones y limitaciones.

---

# WortWald Deutsch 119 — Kultur II

- 55/251 notas con imagen local; 196 pendientes. 12 nuevas recreaciones y un recorte recuperado; 697 recursos multimedia. Ver `AUDITORIA_119.md`, `KULTUR_119.json` e `INVENTARIO_VISUAL_119.json`.
- Mantener la separación documental/recreación; los enlaces no equivalen a imágenes locales. No utilizar carteles generados con estadísticas inventadas. La descarga de originales no está disponible en este entorno.
- Continuar con Kultur III; resolución objetivo 800–1000 px cuando sea posible. No modificar Firebase, las rutas previas ni los datos del usuario.

## Historial anterior

# WortWald Deutsch 118 — Kultur I

- 42/251 notas con imagen local; 209 pendientes. Cuatro recreaciones nuevas, diez recursos históricos recuperados; ocho fuentes documentales enlazadas con autor/licencia, no descargadas. Ver `AUDITORIA_118.md`, `KULTUR_118.json` e `INVENTARIO_VISUAL_118.json`.
- No confundir las cifras de montajes generados con estadísticas reales del PWA. No usar fotomontajes promocionales como fotografías ni simular lugares específicos. Mantener imágenes identificadas, texto alternativo, procedencia y créditos. La nueva carpeta `media-kultur` no altera rutas antiguas.
- Próxima versión: Kultur II; procesar imágenes documentales por lotes cuando exista acceso a los binarios, y generar escenas representativas específicas por ID. Conservar configuración Firebase activa y exportaciones. 

- Herramienta opcional `tools/kultur_prepare.py` para preparar lotes de fuentes documentales sin modificar el PWA; revisión visual obligatoria. Pruebas y uso en `AUDITORIA_118.md`.

## Historial anterior

# WortWald Deutsch 117 — consolidación técnica

- Modo de pruebas oculto salvo sesión Google verificada de la cuenta designada; autorización local de interfaz, no privilegios de servidor. Sin clave de perfil. Se restaura progreso al perder autorización y se conservan reglas Firebase. No publicar datos de identificación en claro ni secretos del cliente.
- Registros de auditoría encapsulados; estructura histórica y rutas preservadas. No se elimina ningún recurso. Consultar `AUDITORIA_117.md` y `INVENTARIO_VISUAL_117.json` para la siguiente fase.
- Próxima versión 118: WortWald Kultur, inventario de 223 notas pendientes, lotes específicos por ID, documentación de licencia/autor o etiqueta de recreación y revisión individual. Después, cómics por guion y recursos adicionales justificados. No dar por terminada la fase visual ni las pruebas reales.
- Actualizar mediante parche 116→117 o PWA completo. Preservar `.git`, configuración Firebase activa y copias de progreso.

## Historial anterior

# WortWald Deutsch 116 — Beta final VI

## Estado de la versión 116

- Rendimiento de búsqueda, acceso por ID y preparación de repaso; cola de síntesis con reintento local, cancelación y contador de escuchas de examen; guardado sin escrituras idénticas y conflicto de pestañas. Se conservan perfiles, progreso y Firebase.
- «Cómo jugar» se desplaza al final de las actividades, después del teclado cuando corresponda, con un punto discreto. Adaptación móvil y horizontal, foco visible y menú accesible, sin nuevos iconos de casillas ni rediseño.
- 104 pruebas de layout en Chromium local, consultas equivalentes y pruebas de audio/guardado simuladas; faltan pruebas reales de voces, móviles y Firebase. 251 portadas, 677 recursos multimedia y 11.263 acepciones conservadas. Versión pública 116.
- Inventario preliminar: 28 notas con imagen, 223 sin imagen; 112 escenas separadas; 7 asignaciones históricas de viñetas sin coincidencia exacta con los 676 paneles de los 251 guiones principales actuales. Consultar `AUDITORIA_116.md` para alcance y criterios; no presentar el trabajo visual como completo.
- Instalar parche 115→116 o PWA completo, sin borrar `.git` ni `firebase-config.json`. Mantener copias de progreso. Modo de pruebas sin cambios de permisos hasta acordar autenticación de administrador.
- Próxima prioridad: candidata técnica y pruebas reales, acceso administrador, limpieza planificada, inventario de arte; ampliación cultural y viñetas en entregas específicas.

## Historial anterior

# WortWald Deutsch 115 — Beta final V

## Estado de la versión 115

- Auditoría de los 26 formatos de Repaso a medida (la antigua referencia a 22 estaba desactualizada). Correcciones de emparejamientos, ortografía, respuesta múltiple, instrucciones y explicaciones; controles y deduplicación semántica en nuevos repasos personalizados. Véase `AUDITORIA_115.md` para alcance y límites.
- Muestra de 292 candidatos de los 26 formatos; pruebas de interfaz en Chromium sin conexión con almacenamiento simulado. No equivale a partidas completas, audio o sincronización real. Se preservan identificadores, progreso y Firebase.
- 11.263 acepciones, 251 portadas y 677 recursos multimedia conservados. Título, versión y caché 115. Nombre estable del manifiesto.
- Instalación: actualización desde 114 o PWA completo. Conservar `.git`, `firebase-config.json` y exportación de progreso.
- Próxima prioridad 116: experiencia de usuario, accesibilidad, rendimiento, audio y pruebas reales. 117: candidata a lanzamiento. Mantener la interfaz libre de referencias internas de desarrollo.

## Historial anterior

# WortWald Deutsch 114 — Beta final IV

## Estado de la versión 114

- Consolidación lingüística: 2.380 registros de ejemplos mejorados, 15 encabezados corregidos y 10 duplicados reales consolidados. 11.263 acepciones visibles, cobertura bilingüe y nivel/tema completos. Se eliminan las familias de relleno identificadas; se mantienen frases compartidas válidas. Véase `AUDITORIA_114.md` para cifras, límites y criterios.
- Mejora de distractores y variantes contextualizadas de reconocimiento léxico en microlecciones nuevas o renovadas. Se conservan las sesiones guardadas y el banco de 3.344 preguntas editoriales; no se interviene en los 22 minijuegos ni los exámenes en esta fase.
- 251 fascículos con portada y 677 recursos multimedia intactos. Firebase y progreso compatibles. La configuración activa no se incluye. Título dinámico y metadatos de publicación 114. Pruebas simuladas de motor y caché superadas; navegador real, audio y Firebase publicados pendientes.
- Instalación: actualización desde 113 (también paquete acumulativo desde 112) o PWA completo. Conservar `.git`, `firebase-config.json` y exportación de progreso.
- Próxima prioridad 115: auditoría de minijuegos. Después accesibilidad, rendimiento y pruebas reales. Mantener la interfaz libre de referencias internas de desarrollo.

## Historial anterior

# WortWald Deutsch 113 — Beta final III

## Estado de la versión 113

- Se completa la sustitución de los 1.340 ejemplos «Wir sprechen heute …» de B2/C1; 81 correcciones adicionales de frases compartidas. Total: 1.421 pares. El diccionario conserva 11.273 acepciones y cobertura bilingüe completa. Quedan 1.133 acepciones con frases compartidas y 270 con inicio «Wir sollten» para revisión selectiva; no equivalen a errores confirmados. Véase `AUDITORIA_113.md`.
- Se preservan 251 fascículos con portada, 677 recursos multimedia, el banco de 3.344 preguntas y las mejoras de las versiones anteriores. Versiones públicas coherentes con v113; conservar el esquema de datos y el nombre estable del manifiesto.
- Instalación: actualización desde v112 o PWA completo. Conservar `.git`, configuración Firebase y exportación de progreso. Prueba real de navegador, audio y Firebase pendiente.
- Próxima prioridad: terminar los grupos de frases compartidas problemáticas y otras familias de relleno, y auditoría pedagógica. Mantener el lenguaje de la interfaz libre de referencias internas al desarrollo.

## Historial anterior

# WortWald Deutsch 112 — Beta final II

## Estado de la versión 112

- 550 ejemplos bilingües corregidos por acepción; se eliminan las dos familias de relleno «Hier ist/sind» con personaje y «Wir üben heute das Wort». Revisión inicial de los grupos de frases compartidas más frecuentes. Quedan lotes pendientes, descritos en `AUDITORIA_112.md`.
- Título de pestaña, mantenimiento y metadatos de publicación coherentes con v112. No introducir números de versión fijos en funciones de renderizado. Mantener los identificadores de migración, progreso y caché compatibles.
- Se conservan 11.273 acepciones, 251 fascículos con portada, 677 recursos multimedia, las mejoras de v111, y Firebase. No se incluye `firebase-config.json` activo.
- Instalación: actualización acumulativa desde v110 o PWA completo. Conservar `.git`, configuración Firebase y exportación de progreso. Prueba real de navegador, audio y Firebase pendiente.
- Próxima prioridad: terminar los ejemplos de relleno B2/C1 y los grupos de frases compartidas que no representen la acepción; auditoría pedagógica posterior. Véase `AUDITORIA_112.md`.

## Historial anterior

# WortWald Deutsch 111 — Beta final I

## Estado de la versión 111

- Auditoría inicial: 125 pares de ejemplos corregidos, 104 niveles C2 restaurados, confirmación de copia en nube y reutilización de caché corregidas.
- Se conservan 251 fascículos con portada, 677 recursos multimedia y 11.273 acepciones. No se alteran las reglas de Firebase ni los identificadores de progreso.
- Véase `AUDITORIA_111.md` para alcance, comprobaciones y tareas pendientes. La prueba integral en navegador, Google/Firebase y audio real sigue pendiente.
- Instalación: utilizar el ZIP incremental correspondiente a la versión publicada (110 o 108), conservar `.git` y `firebase-config.json`, exportar el progreso antes de actualizar.

## Historial anterior

# WortWald Deutsch — ficha de continuidad (v110)

## Estado al cierre de v110 — cierre de WortWald Visual

### Resumen verificable
- Base de trabajo: PWA v109.
- Objetivo de esta iteración: completar las **24 portadas pendientes**.
- Resultado: **251 / 251 fascículos con portada**.
- Cobertura completada en todos los niveles: **A1, A2, B1, B2, C1 y C2**.
- La configuración activa de Firebase **no** se incluye en los ZIP.

### Portadas añadidas en v110
- C1-27 — Baterías y movilidad eléctrica
- C1-29 — Información municipal comprensible
- C1-30 — Cómo cambia el alemán entre generaciones
- C1-31 — Investigar las corrientes marinas
- C1-32 — Pronosticar el tiempo
- C1-34 — Presión de grupo entre compañeros
- C1-38 — Prevención y detección precoz
- C1-41 — Transporte en zonas rurales
- C1-45 — Corregir un artículo científico
- C1-46 — Atención sanitaria cerca de casa
- C2-01 — El humor en el trabajo
- C2-02 — Elegir un seguro
- C2-03 — La publicidad de alimentos
- C2-07 — Dormir bien y estudiar mejor
- C2-08 — El ruido de un barrio
- C2-09 — La historia de una fábrica familiar
- C2-11 — Reformar una comunidad de vecinos
- C2-14 — Un desacuerdo por el reparto de turnos
- C2-16 — La selección de personal mediante algoritmos
- C2-17 — Restaurar una pintura antigua
- C2-23 — Una polémica por la reforma de un colegio
- C2-24 — Poesía sobre la ciudad y la naturaleza
- C2-27 — El aniversario de un club deportivo
- C2-28 — El futuro de un pueblo pequeño

### Integración técnica
1. Nuevas imágenes en `media69/ww110-*.webp`.
2. `media37.json` actualizado para incluir las 24 rutas.
3. `wortwald-engine.js` amplía el registro con `WW110_ART`, actualiza las tablas de portadas y vacía `ww72MissingCover`.
4. `pwa.js`, `sw.js`, `manifest.webmanifest`, `index.html` y `version.json` se elevan a la versión 110.

### Recursos y recuento
- Recursos multimedia registrados: **677**.
- No quedan portadas pendientes.

### Recomendación para la siguiente fase
Pasar a una **beta final** centrada en: audio, Firebase, pruebas reales en navegador, revisión pedagógica y lingüística, accesibilidad y rendimiento.

### Validación de actualización
- Inventario y servicio de actualización coherentes (677 recursos); hashes de todos los archivos CORE conservados.
- La prueba real en GitHub Pages, navegador y Firebase sigue pendiente.

## Historial y criterios de continuidad hasta v109

# WortWald Deutsch — ficha de continuidad (v109)

## Estado al cierre de v109 — tercera entrega visual
- 8 nuevas portadas C1, asociadas a sus relatos concretos; 227/251 fascículos con portada (90,44 %). Quedan 24: 10 C1 y 14 C2. 653 recursos multimedia registrados. Se descartaron dos láminas que no respondían al encargo de escenas narrativas.
- Se preservan las ilustraciones y funcionalidades anteriores, identificadores, progreso y Firebase. No se incluye la configuración activa. Prueba real en navegador y Firebase pendiente.
- Instalación: extraer el ZIP incremental adecuado en la raíz del repositorio, conservar `.git` y `firebase-config.json`, hacer commit/push y actualizar desde la aplicación. Exportar antes el progreso.
- Próxima versión: completar las 24 portadas pendientes antes de beta final.

### Nuevas portadas
- C1-14 — Cuando falta un producto
- C1-15 — Observar el cielo nocturno
- C1-16 — Agua en tiempos de sequía
- C1-18 — Puentes que necesitan reparación
- C1-19 — Seguridad alimentaria y trazabilidad
- C1-21 — Cabaré y humor político
- C1-22 — Participar en un estudio médico
- C1-26 — Cambios de horario en el trabajo

### Portadas pendientes
- C1-27 — Baterías y movilidad eléctrica
- C1-29 — Información municipal comprensible
- C1-30 — Cómo cambia el alemán entre generaciones
- C1-31 — Investigar las corrientes marinas
- C1-32 — Pronosticar el tiempo
- C1-34 — Presión de grupo entre compañeros
- C1-38 — Prevención y detección precoz
- C1-41 — Transporte en zonas rurales
- C1-45 — Corregir un artículo científico
- C1-46 — Atención sanitaria cerca de casa
- C2-01 — El humor en el trabajo
- C2-02 — Elegir un seguro
- C2-03 — La publicidad de alimentos
- C2-07 — Dormir bien y estudiar mejor
- C2-08 — El ruido de un barrio
- C2-09 — La historia de una fábrica familiar
- C2-11 — Reformar una comunidad de vecinos
- C2-14 — Un desacuerdo por el reparto de turnos
- C2-16 — La selección de personal mediante algoritmos
- C2-17 — Restaurar una pintura antigua
- C2-23 — Una polémica por la reforma de un colegio
- C2-24 — Poesía sobre la ciudad y la naturaleza
- C2-27 — El aniversario de un club deportivo
- C2-28 — El futuro de un pueblo pequeño


## Historial de versiones anteriores

## Instalación de la v108
Extrae el ZIP incremental correspondiente a la última versión instalada (104, 106 o 107) en la raíz del repositorio. Conserva `.git`, `firebase-config.json` real y copias del progreso. No es necesario cambiar las reglas de Firestore. Tras commit y push, usa Actualizar WortWald.

## Estado al cierre de v108 — segunda entrega visual
- 28 nuevas portadas temáticas (C1: 17; C2: 11); 219/251 fascículos con portada; 32 pendientes (C1: 18; C2: 14). 645 recursos multimedia. Se descartaron las escenas que no correspondían a los relatos pendientes; no se declara completada la fase visual. Las láminas originales eran verticales; se mantienen las proporciones, sin estirar. La interfaz existente puede recortarlas al mostrar miniaturas.
- Se mantiene la norma de no mostrar etiquetas internas de desarrollo al alumno; se conservan las mejoras de interfaz, léxico, audio, autenticación y progreso de v107. Firebase activo no incluido.
- Paquetes completo y acumulativos desde 104, 106 y 107. Próximo objetivo: completar exactamente las portadas pendientes antes de beta. Ver lista de pendientes abajo. Prueba real de navegador/Firebase pendiente.

### Portadas incorporadas
- C1-03 — Restaurar un edificio histórico: Restauración de fachada con andamios y planos.
- C1-04 — El alquiler y el barrio: Visita a un barrio residencial con agente inmobiliario.
- C1-05 — De fábrica a espacio cultural: Nave industrial transformada en espacio cultural.
- C1-06 — Encuestas y opinión pública: Encuesta de opinión en una plaza.
- C1-08 — Campañas para reducir el desperdicio: Recuperación y aprovechamiento de alimentos.
- C1-09 — Ropa usada y consumo responsable: Mercado de prendas usadas.
- C1-10 — Una novela policíaca: Investigación detectivesca con pistas.
- C1-12 — La historia de una familia emigrante: Álbum familiar y recuerdos de emigración.
- C1-13 — Intercambios universitarios en Europa: Estudiantes en un campus universitario.
- C1-20 — Seguridad en un taller: Trabajo en taller con protección ocular.
- C1-23 — Recuerdos y silencios familiares: Conversación familiar sobre fotografías antiguas.
- C1-24 — Interpretación en servicios públicos: Atención administrativa a un grupo de visitantes.
- C1-25 — Estudiar lejos de casa: Despedida en una estación con equipaje.
- C1-28 — El archivo de un teatro histórico: Visita a un teatro histórico.
- C1-37 — Organizar un hospital en invierno: Atención y personal en una sala de hospital.
- C1-39 — Olas de calor y vida urbana: Calle urbana arbolada y movilidad sostenible.
- C1-40 — La vida de un electrodoméstico: Reparación de un electrodoméstico para prolongar su vida útil.
- C2-04 — Organizar una exposición internacional: Exposición en un museo.
- C2-05 — Una novela sobre una familia: Lectura de una novela y recuerdos de familia.
- C2-06 — Un accidente de tráfico ante el juez: Consulta de documentos judiciales y balanza de justicia.
- C2-12 — El comercio en los centros históricos: Comercio y visitantes en una plaza histórica.
- C2-13 — La pensión y el ahorro a largo plazo: Asesoramiento sobre ahorro y futuro.
- C2-15 — Cuidar a familiares y cuidar de uno mismo: Grupo de conversación y apoyo.
- C2-18 — Traducir instrucciones para viajeros: Viajeros internacionales en estación con mapa.
- C2-19 — Los juegos de palabras en una radio: Estudio de radio y micrófonos.
- C2-20 — El futuro de una estación de esquí: Senderismo alpino como alternativa de turismo.
- C2-21 — Decidir sobre un tratamiento médico: Consulta sobre tratamiento y rehabilitación.
- C2-26 — Una noticia que cambia al recortarla: Entrevista periodística en plaza pública.

### Portadas pendientes
- C1-14 — Cuando falta un producto
- C1-15 — Observar el cielo nocturno
- C1-16 — Agua en tiempos de sequía
- C1-18 — Puentes que necesitan reparación
- C1-19 — Seguridad alimentaria y trazabilidad
- C1-21 — Cabaré y humor político
- C1-22 — Participar en un estudio médico
- C1-26 — Cambios de horario en el trabajo
- C1-27 — Baterías y movilidad eléctrica
- C1-29 — Información municipal comprensible
- C1-30 — Cómo cambia el alemán entre generaciones
- C1-31 — Investigar las corrientes marinas
- C1-32 — Pronosticar el tiempo
- C1-34 — Presión de grupo entre compañeros
- C1-38 — Prevención y detección precoz
- C1-41 — Transporte en zonas rurales
- C1-45 — Corregir un artículo científico
- C1-46 — Atención sanitaria cerca de casa
- C2-01 — El humor en el trabajo
- C2-02 — Elegir un seguro
- C2-03 — La publicidad de alimentos
- C2-07 — Dormir bien y estudiar mejor
- C2-08 — El ruido de un barrio
- C2-09 — La historia de una fábrica familiar
- C2-11 — Reformar una comunidad de vecinos
- C2-14 — Un desacuerdo por el reparto de turnos
- C2-16 — La selección de personal mediante algoritmos
- C2-17 — Restaurar una pintura antigua
- C2-23 — Una polémica por la reforma de un colegio
- C2-24 — Poesía sobre la ciudad y la naturaleza
- C2-27 — El aniversario de un club deportivo
- C2-28 — El futuro de un pueblo pequeño



## Punto de partida para futuras conversaciones
El ZIP v109 completo es la nueva entrega; hay ZIP incrementales desde 108, 107, 106 y 104. Usa siempre el último ZIP funcional y esta ficha como base. No se ha reconstruido la totalidad de la antigua conversación; esta ficha resume la información verificable del código, los README y la conversación de v104/v105.

## Estado al cierre de v107
- WortWald Visual, primera entrega: 8 portadas nuevas en acuarela narrativa, las siete pendientes de B2 y C1-02. 617 recursos multimedia; 60 portadas pendientes (35 C1 y 25 C2). No usar portadas genéricas, iconos, fotomontajes ni ilustraciones no vinculadas al fascículo; continuar la fase visual antes de beta. Las generaciones que no correspondan se descartan.
- Regla permanente de textos: ninguna denominación de versión de trabajo (Lexikon I/II/III, nombres de sprint, implementación, auditoría o log) en textos pedagógicos o controles de uso. Usar expresiones naturales y útiles, como «Uso de esta acepción». Historial y detalles internos solamente en README, CONTINUIDAD, comentarios o registros técnicos; número de versión y diagnósticos accionables permitidos en Ajustes/Mantenimiento.
- Selector de coincidencia nativo, estilo amarillo suave, contraste legible, foco visible y objetivo táctil de 44 px. Misma lógica y mismos modos de v106.
- PWA completo y parches 106→107 y 104→107. Conservar configuración Firebase activa y exportaciones. Validación estática y simulada; prueba real en navegador y Firebase pendiente.

## Estado al cierre de v106
- Lexikon III, primera entrega: 128 acepciones existentes enriquecidas, 15 nuevas de consulta; 11.273 ejemplos bilingües completos. No se altera la ruta con estas nuevas acepciones. 28 variantes adicionales para siete verbos de producción (véase README).
- Se reparan fichas de diccionario con identificación explícita de lema/sentido; temas y asociaciones se derivan de las fuentes existentes. Das Haus: Casa y muebles; A1-05 y A1-34. No se inventan asociaciones activas para las entradas exclusivamente de consulta.
- Búsqueda por coincidencia exacta, inicial o parcial, con y sin artículo. Reproducción automática de relatos y audio en fragmentos cancelables; prueba con voz simulada, falta comprobación auditiva real. Abandono explícito devuelve la casilla a gris; pausa conserva el intento. Se corrigen nivel C2 en modo de pruebas y orden de la nota de progreso.
- El parche 104→106 incorpora todos los archivos modificados en 105 y 106 y no modifica los 609 recursos ni Firebase real. No requiere instalar 105 antes. Conservar archivo firebase-config.json activo y exportaciones.
- El despliegue y la prueba real de navegador siguen pendientes; la navegación HTTP local en Chromium fue bloqueada por el entorno. Revisión lingüística selectiva; no confundir cobertura con calidad exhaustiva.

## Estado al cierre de v105
- Diccionario alemán-español: 11.258 acepciones, todas con ejemplo alemán y traducción española. Evolución: v102 5.845; v103 7.908; v104 9.034; v105 11.258. La v105 completa las 2.224 restantes: 1 A2, 346 B1, 766 B2, 832 C1, 279 C2. Los 9.034 ejemplos completos previos no se modifican. Los tres ajustes de entradas antes incompletas son `ausschließlich` (exclusivamente / únicamente, adverbio), `den Grundriss lesen`, `der Haushaltsplan`.
- Preguntas: v104 amplía `sie/Sie` (52 contextos de interpretación, 12 de producción); v105 incorpora 48 contextos de `ich/du/er/es/wir/ihr` para preguntas elegibles de A1. Variar nombres, lugares, verbos y situaciones; no limitarse a reordenar opciones. Conservar aprendizaje espaciado, identidad de preguntas, respuestas y sesiones activas. Las barajas son por ejecución y no garantizan ausencia de repetición entre sesiones.
- Ruta: controles tras cada cinco fascículos obligatorios nuevos, respetar el examen final de nivel y arrastrar resto al siguiente nivel, cierre en C2; preservar historial de controles. No cambiar arbitrariamente rutas y progreso.
- Firebase: sesión única cooperativa por UID Google, cierre por tres horas de inactividad y guardado local previo. Conservar `auth.js`, `cloud.js`, `profiles.js`, `session.js`, reglas, almacenamiento y dominio salvo cambios expresamente planificados. v105 mejora solo los diagnósticos de configuración en auth.js. No se ha hecho una prueba en Firebase real.
- Diseño: 609 recursos multimedia. 68 portadas narrativas pendientes; solo acuarelas narrativas temáticas y personajes WortWald, no vectores de relleno; dejar vacías las no aprobadas. Iconos funcionales no afectados. No incorporar taller de escritura ni IA al PWA sin solicitud expresa.

## Hoja de ruta propuesta
106 — Lexikon III: primera entrega realizada; seguir ampliando la revisión editorial y bancos de preguntas de forma progresiva. 107 — WortWald Visual: 8 portadas nuevas; quedan 60, que deben cerrarse antes de dar por terminada la fase visual. 108 — segunda entrega visual; completar pendientes en la siguiente entrega. Beta final (tras cerrar la fase visual): auditoría lingüística, pedagógica, funcional, rendimiento, audio, Firebase, accesibilidad y pruebas con estudiantes. Ajustar si las pruebas revelan errores prioritarios.

## Publicación y seguridad del progreso
1. Exportar progreso de todos los perfiles. Guardar copia del repositorio y del `firebase-config.json` real por separado, sin publicar credenciales privadas ni cuentas de servicio.
2. Sustituir archivos en la raíz del mismo repositorio, sin borrar `.git`, ni cambiar dominio/ruta ni configuraciones propias. No usar `firebase-config.example.json` como configuración real. El ZIP no incluye la configuración activa.
3. Verificar cambios, commit, push, esperar despliegue. Las reglas de Firestore no cambian de 104 a 105. No volver a reemplazarlas si ya funcionan.
4. Configuración > Aplicación y mantenimiento > Actualizar WortWald. Comprobar perfil, progreso, sesión Google y funcionamiento offline. No desinstalar ni borrar datos para resolver un error de actualización.
5. Mantener el ZIP v109, la ficha, los archivos de configuración real, exportaciones de progreso y los ZIP/recursos históricos que se quieran conservar antes de eliminar conversaciones anteriores.

## Mantenimiento técnico y validación
- Datos: `wortwald-data.js`, `wortwald-engine.js`, `lexicon-examples.js`; los lotes de ejemplos se aplican por `ww85Sense(de,es)` sin reemplazar pares completos. Auditorías `window.__wortwaldAudit104` y `window.__wortwaldAudit105`.
- Release: `index.html`, `pwa.js`, `sw.js`, `version.json`; recalcular SHA-256 de archivos CORE, revisar inventario multimedia y reutilización de caché. Mantener manifest ID y rutas.
- 100 % de cobertura de ejemplos comprobada en ejecución del motor con DOM simulado; comprobar naturalidad y acepciones mediante revisión editorial humana. Pruebas unitarias no sustituyen prueba integral en navegador, dispositivos y Firebase real. No se certifican la calidad exhaustiva del diccionario ni la totalidad de preguntas históricas.
