# WortWald 120 — Kultur III y rendimiento móvil

Base exacta: PWA 119. Paquete acumulativo desde 118. Objetivo de 50 **recursos visuales**, no 50 fotografías: 20 escenas fotorrealistas (8 recortes de generaciones, incluidas anteriores, y 12 recursos históricos recuperados) + 30 recursos didácticos originales (2 mapas de Natural Earth, dominio público, y 28 esquemas). Se han rechazado los carteles promocionales y sus cifras ficticias; únicamente se aprovechan recortes de escena sin texto ni interfaz. No se han descargado originales de Wikimedia: DNS/directa y herramienta de descarga fallaron. Se conservan enlaces documentales de 118. No se afirma que las escenas sean fotografías documentales. Algunas tienen resolución inferior a la meta de 800–1000 px; no se han ampliado artificialmente. Priorizar su sustitución por mejores fotografías en entregas futuras. A1-41 utiliza un mapa didáctico, no una fotografía. 105/251 notas con imagen local, 146 pendientes. A1 42/42, A2 29/45, B1 16/43, B2 8/46, C1 7/46, C2 3/29. 747 recursos multimedia. El lote suma 1,343,346 bytes de WebP.

## Rendimiento

- Se ha sustituido la búsqueda repetitiva O(n×m) de vocabulario C2 por un índice que conserva la primera coincidencia exacta y se actualiza al añadir palabras. Se libera el índice temporal después de su uso.
- Banco gramatical final de 119 materializado antes de empaquetar: 42,178 filas, 157 grupos, mismo contenido y orden exactos. El motor 119 descartaba 23.717 filas durante su consolidación. Se retiran las tablas intermedias sustituidas (WW54/55/58/59/60/65) y la selección repetida WW80; el banco definitivo queda en WW80 y se interpreta por grupo al solicitarlo. Las notas y relaciones de gramática permanecen.
- Motor: 24,712,323 → 20,703,727 bytes (16.22% menos). Scripts externos defer, en orden; registro automático de service worker tras carga/idle; imágenes de portada de colecciones históricas observadas por viewport, imágenes de actividad siguen prioritarias. La ruta inicial actual no contiene tarjetas de esa colección: no se afirma una reducción medible de peticiones por esta medida en la ruta inicial.
- Chromium local (390 × 844, almacenamiento simulado, red bloqueada, inyección de scripts): medición consecutiva de ejecución interna del motor 119 8.211 ms, 120 3.105 ms; una ejecución por versión, reducción orientativa 62,2%. El banco gramatical no interpretó ningún grupo durante el arranque 120. No es tiempo real de descarga ni de arranque de un teléfono físico. No se garantiza el mismo resultado en Android/iOS.
- Caché: se examinan una vez las claves disponibles, se reutilizan archivos de aplicación idénticos solo si pasan SHA-256, se conservan verificaciones del inventario y de las imágenes con hash. No se cambia el origen, el ID de PWA, Firebase ni los datos del usuario.

## Procesamiento por lotes

`tools/kultur_batch.py` acepta varios recortes de un mismo archivo, manifest con IDs, texto bilingüe, procedencia y tipo; para foto documental exige créditos. Prepara WebP con hasta 8 trabajadores, hashes, dimensiones, duplicados exactos y catálogo de revisión. No descarga de forma oculta ni despliega automáticamente. La prueba con los 50 recursos locales terminó en 0,836 s, sin errores (4 trabajadores). La obtención y revisión editorial siguen siendo el cuello de botella. La herramienta anterior `kultur_prepare.py` sigue disponible para candidatos documentales.

## Comprobaciones

- Chromium local: 251 notas renderizadas por el motor, 105 asociaciones activas, 50 nuevas con sus figuras, textos y traducciones intactos, las otras 201 notas tienen HTML idéntico. 251 portadas, 11.263 fichas y 42.178 filas gramaticales exactas; 157 notas/grupos de banco (recuento de grupos, no número de notas gramaticales). Título 120 y sin errores de ejecución en el entorno de prueba. No prueba integral de las 26 actividades ni de rutas en dispositivos físicos.
- Simulación de SW sobre caché 118: 761 recursos (747 multimedia + 14 núcleo), reutiliza ocho archivos de núcleo en el escenario de una corrupción de lexicon-examples.js y una ilustración antigua. Corrige ambos; compara bytes de todos los archivos. Descarga 70 archivos, incluye 63 imágenes añadidas desde 118, núcleo cambiado y recuperaciones. Limpia caché antigua después de completar. Prueba real de GitHub Pages y Firebase pendiente.
- CRC, SHA-256, equivalencia exacta del parche acumulativo con el completo. Los archivos auth.js, cloud.js, session.js, profiles.js, firestore.rules, wortwald-data.js, lexicon-examples.js y manifest.webmanifest no se modifican. La configuración activa de Firebase no se empaqueta.

## Nuevas asociaciones
- A1-20 — El Jardín Inglés de Múnich: recreacion_generada. Recreación de la Torre China y una cervecería al aire libre en un parque; no documenta el lugar real. (222×161 px).
- A1-23 — Los músicos de Bremen: recreacion_generada. Recreación de la figura de bronce de los cuatro músicos de Bremen; no es una fotografía de la obra original. (164×161 px).
- A1-30 — Lugares de encuentro en la ciudad: recorte_reutilizado. Personas en una plaza ante una catedral gótica; recreación anterior relacionada con Colonia, no una toma documental. (356×266 px).
- A1-41 — El alemán en Europa: esquema_didactico. Alemania, Austria, Suiza, Luxemburgo, Liechtenstein y Tirol del Sur en Italia. Los colores y puntos marcan ejemplos del texto, no áreas lingüísticas. (780×780 px).
- A2-05 — Dieciséis estados federados: esquema_didactico. Los 16 estados federados; en verde las tres ciudades-estado: Berlín, Bremen y Hamburgo. (960×580 px).
- A2-06 — Un museo para muchos intereses: recreacion_generada. Una escultura en una sala de museo de arte; escena representativa. (373×167 px).
- A2-08 — Postales y saludos: esquema_didactico. Modelo ficticio: saludo a la izquierda, dirección a la derecha y sello arriba a la derecha. (960×580 px).
- A2-10 — Alemania y sus vecinos: esquema_didactico. Alemania y sus nueve vecinos: Dinamarca, Polonia, Chequia, Austria, Suiza, Francia, Luxemburgo, Bélgica y Países Bajos. (780×780 px).
- A2-12 — Clima entre la costa y los Alpes: esquema_didactico. Tiempo: situación en un lugar y día; clima: condiciones típicas de muchos años. Influencia atlántica y altitud. (960×580 px).
- A2-14 — Exámenes y certificados de idiomas: esquema_didactico. Seis niveles del MCER y cuatro destrezas que pueden evaluarse. Los requisitos dependen de la entidad. (960×580 px).
- A2-16 — Una carta a una autoridad: esquema_didactico. Modelo de carta formal ficticia: remitente, destinatario, fecha, asunto, saludo, pregunta concreta y despedida. (960×580 px).
- A2-17 — ¿Parque natural o parque nacional?: esquema_didactico. Un parque natural combina protección, ocio y desarrollo regional; un parque nacional busca procesos naturales con mínima intervención. (960×580 px).
- A2-18 — Correo, carta y paquete: esquema_didactico. Modelo ficticio: remitente arriba a la izquierda, sello arriba a la derecha, destinatario abajo a la derecha y código postal antes de la localidad. (960×580 px).
- A2-19 — Alérgenos en la carta: esquema_didactico. Carta ficticia: las letras remiten a la leyenda de alérgenos; el sistema de códigos puede variar según el establecimiento. (960×580 px).
- A2-21 — En la estación: entender los paneles: esquema_didactico. Panel de salidas ficticio con hora, destino, número de tren y vía. No es un horario real. (960×580 px).
- A2-22 — Tarjeta sanitaria y medicamentos: esquema_didactico. Consulta: mostrar tarjeta sanitaria, atención, receta si procede y retirada del medicamento. (960×580 px).
- A2-25 — Alquiler base y gastos adicionales: esquema_didactico. Ejemplo ficticio: alquiler base de 600 €, gastos de 150 €, total de 750 € en este caso; comprobar el contrato. (960×580 px).
- A2-26 — Tren y avión en comparación: esquema_didactico. Comparar todo el trayecto, incluidos acceso a estación/aeropuerto y desplazamiento hasta el destino. (960×580 px).
- A2-28 — La oficina de atención ciudadana: esquema_didactico. Ejemplos de competencias: oficina ciudadana y registro civil; verificar trámite y documentos. (960×580 px).
- A2-30 — Universidades populares: educación local: recorte_reutilizado. Personas adultas asisten a una clase; escena educativa representativa, no una Volkshochschule identificada. (405×394 px).
- A2-37 — Cambio y reclamación: esquema_didactico. Distinguir cambio por preferencia del comprador de reclamación por defecto; conservar justificante. (960×580 px).
- A2-40 — Senderismo en los Alpes: recreacion_generada. Paisaje alpino recreado con montañas y un castillo; no representa una ruta de senderismo acreditada. (417×219 px).
- A2-44 — Entrega de la vivienda y acta: esquema_didactico. Acta de entrega: estado, daños, lecturas de contadores, llaves y fecha; lista ilustrativa. (960×580 px).
- A2-45 — Entender las alertas meteorológicas: esquema_didactico. Cómo leer una alerta: fenómeno, zona, periodo e indicaciones. No es un aviso meteorológico vigente. (960×580 px).
- B1-01 — La formación dual y su historia: esquema_didactico. Formación dual: aprendizaje práctico en empresa, enseñanza en escuela profesional y contrato formativo. (960×580 px).
- B1-02 — Radiodifusión pública regional: esquema_didactico. Ejemplos de organismos regionales de la ARD: WDR, NDR y BR, con producción regional y programas comunes. (960×580 px).
- B1-05 — Citas y compromisos en el trabajo: esquema_didactico. Orden del día, reunión y acta: documentar decisiones, responsables y plazos. (960×580 px).
- B1-09 — Hospitalidad sin patrón fijo: recreacion_generada. Personas conversando en una mesa al aire libre; encuentro informal. (252×224 px).
- B1-12 — Hacerse socio: asociaciones y estatutos: esquema_didactico. Asociación: estatutos, adhesión y asamblea de socios; comprobar sus reglas concretas. (960×580 px).
- B1-15 — Candidaturas y certificados laborales: esquema_didactico. Candidatura: currículo, certificados, carta si se pide y ejemplos de experiencia en la entrevista. (960×580 px).
- B1-19 — El contrato de alquiler y sus términos: esquema_didactico. Lectura de contrato de alquiler: renta, fianza, uso y posibles cambios pactados. (960×580 px).
- B1-21 — Comprobar noticias en lugar de solo compartirlas: esquema_didactico. Verificación de noticias: fuente, fecha, contexto, otras publicaciones independientes y género. (960×580 px).
- B1-24 — Centros de consumidores y reclamaciones: esquema_didactico. Reclamación: fecha y justificante, problema objetivo, solución solicitada y asesoramiento si hace falta. (960×580 px).
- B1-29 — Participar en el municipio: recorte_reutilizado. Debate público con asistentes; recreación de una forma de participación, no una sesión municipal identificada. (553×310 px).
- B1-37 — ¿Quién es competente para cada solicitud?: esquema_didactico. Competencias orientativas: oficina ciudadana, registro civil y extranjería. Una resolución no es solo el acuse de recibo. (960×580 px).
- B1-40 — Protección de monumentos y edificios históricos: recorte_reutilizado. Edificio monumental histórico inspirado en la Puerta de Brandeburgo; recreación, no fotografía documental. (309×309 px).
- B2-01 — Urbanismo y comercio de proximidad: recreacion_generada. Plaza urbana con terrazas, comercio y peatones; escena representativa. (303×140 px).
- B2-03 — Vivir en edificios antiguos: recreacion_generada. Casas antiguas de entramado de madera en una calle; recreación sin lugar identificado. (261×184 px).
- B2-24 — Información nutricional en la vida cotidiana europea: esquema_didactico. Tablas nutricionales ficticias de dos productos por 100 g: una misma cantidad de referencia permite comparar. (960×580 px).
- B2-26 — Protección frente al calor urbano: recreacion_generada. Árboles, praderas y agua en un espacio público; ejemplo visual de zonas verdes. (303×137 px).
- B2-33 — Separación de residuos y punto limpio: recorte_reutilizado. Contenedores de residuos de distintos colores; las reglas de separación dependen del municipio. (309×309 px).
- B2-46 — Periodismo local: recorte_reutilizado. Una periodista entrevista a una persona en un espacio público; escena ilustrativa. (553×309 px).
- C1-14 — Cadenas de suministro cotidianas: recorte_reutilizado. Alimentos frescos en un puesto de mercado, punto de venta de una cadena de suministro. (404×393 px).
- C1-17 — Redes de transporte: recorte_reutilizado. Tren de larga distancia en una estación; ilustración de una red de transporte. (430×394 px).
- C1-19 — Control alimentario: esquema_didactico. Trazabilidad alimentaria: lote, documentos de entrega, identificación de partida y distinción entre medidas preventivas y hallazgos confirmados. (960×580 px).
- C1-25 — Estudios y lugar de residencia: recorte_reutilizado. Una persona estudia con libros en una biblioteca; escena relacionada con los lugares de estudio. (554×309 px).
- C1-40 — Ciclo de vida del producto: recorte_reutilizado. Electrodomésticos en un entorno de ensayo técnico; una fase posible de la evaluación de productos. (554×310 px).
- C1-45 — Integridad científica y correcciones: esquema_didactico. Corrección científica: distinguir afirmación original, aviso de corrección y efectos en conclusiones. (960×580 px).
- C2-06 — Declaraciones de testigos: recorte_reutilizado. Sala de vistas judicial vacía; escena ilustrativa del contexto de las declaraciones de testigos. (554×310 px).
- C2-20 — Turismo alpino: recorte_reutilizado. Edificio de estilo alpino con balcones floridos ante montañas; recreación, no alojamiento acreditado. (433×394 px).

## Próxima fase
Mantener prioridad fotográfica. No usar nuevos esquemas para cubrir artificialmente una cuota de fotografías; cuando un esquema sea útil conservarlo y complementar con una foto independiente si se obtiene. Para aumentar el ritmo de fotos reales, obtener originales con licencia desde un entorno con descarga habilitada y preparar lotes de 50+ mediante el conversor. Seguir con A2 y B1. Probar carga real desde móvil, con caché fría y caliente, sin borrar datos locales.
