# WortWald Deutsch 122 — Auditoría Kultur V

## Resultado
- Base exacta: WortWald Deutsch 121. 33 nuevas recreaciones fotorrealistas, cada una asociada a una nota antes sin imagen. Sin esquemas adicionales ni nuevas fotografías documentales.
- 150/251 notas con imagen local (59,76 %). A1 42/42; A2 45/45; B1 42/43; B2 10/46; C1 7/46; C2 4/29. 101 pendientes.
- Se completan las cuatro notas de A2, 26 de B1 y tres de niveles superiores (B2-08, B2-32, C2-17). B1-36 queda pendiente: la imagen del gesto Daumen drücken no era fiel. No se cuenta el cartel promocional posterior ni las escenas sobrantes.
- Los primeros doce recortes son panorámicos de aproximadamente 375×120 px; los demás aproximadamente 350–375×325–353 px. No se ha aumentado artificialmente la resolución. Conviene sustituir los más pequeños por originales de calidad cuando sea posible. Etiquetas de recreación y descripciones bilingües; la galería de Dresde es una escena ilustrativa, no una imagen documental del museo.
- Peso de los 33 WebP: 664904 bytes. Catálogo construido a partir de los archivos realmente incorporados.

## Regresión y estabilidad
- Comparación del motor con la 121: únicos cambios son el bloque de asociaciones culturales y la referencia de versión. Las funciones de aleatorización, regeneración de semillas, progreso y rendimiento permanecen byte a byte idénticas.
- Chromium local (390×844, almacenamiento simulado): título 122, 251 portadas, 150 asociaciones culturales, diccionario 11.263 y banco de 42.178 filas con los mismos hashes serializados que v118 y v121. Sin errores de página observados.
- 128 semillas diferentes en 128 muestras; permutación reproducible con igual semilla y variable con otra; microlección exclusivamente editorial con semilla guardada, estabilidad al reanudar y regeneración aun forzando colisión. Dos microlecciones adicionales y abandono real en la interfaz del motor: nueva semilla, reinicio desde cero, bloques completados y posteriores conservados. No se repitió la batería completa de 26 formatos y 5 exámenes de la 121, porque su código no se modificó. Véase PRUEBAS_ALEATORIZACION_121.json.
- Simulación del service worker 118→122: 806 recursos comprobados byte a byte, incluida recuperación de una ilustración antigua y lexicon-examples.js deliberadamente dañados. 8 archivos de núcleo idénticos reutilizados. Sin verificación de Firebase real ni teléfonos físicos.
- Los 759 recursos anteriores permanecen intactos, 792 recursos multimedia finales. Sintaxis JS, hashes, CRC y equivalencia exacta del parche con el PWA completo verificados. Configuración Firebase real ausente; no se modifican las reglas, perfiles, sesiones o contenidos de aprendizaje.

## Nuevas imágenes
- A2-36 — Llamar y escribir mensajes: Una mujer habla por teléfono y sostiene un móvil. (375×120 px).
- A2-38 — Ascenso y descenso en el fútbol: Dos equipos de fútbol juegan ante espectadores en un campo deportivo. (372×120 px).
- A2-39 — Cita médica y seguro de salud: Un paciente entrega una tarjeta sanitaria en recepción. (373×120 px).
- A2-42 — Cementerios y recuerdo: Un cementerio verde con árboles, caminos y lápidas. (374×120 px).
- B1-06 — Señales, asociaciones senderistas y orientación: Dos senderistas junto a señales de ruta en forma de rombo. (375×120 px).
- B1-07 — Vecindad en un edificio de alquiler: Dos vecinos limpian juntos la escalera del edificio. (372×120 px).
- B1-08 — Dresde: arte y reconstrucción: Visitantes contemplan pinturas en una galería histórica; escena ilustrativa, no fotografía documental de Dresde. (373×120 px).
- B1-11 — Artesanía, oficiales y maestros: Un artesano experimentado enseña a un compañero joven a trabajar la madera. (374×120 px).
- B1-13 — Aprender idiomas y multilingüismo: Adultos de distintas procedencias aprenden juntos en un curso de idiomas. (375×120 px).
- B1-14 — Voluntariado e historia asociativa: Voluntarios colaboran en un proyecto de jardinería. (372×120 px).
- B1-16 — Horas de descanso y consideración: Una calle residencial tranquila de noche. (373×120 px).
- B1-17 — Registro de habitantes y administración: Una consulta con formularios en una oficina, como ejemplo de atención administrativa. (374×120 px).
- B1-20 — Estudios a distancia y vías abiertas: Una estudiante trabaja con portátil y auriculares en su escritorio. (373×325 px).
- B1-22 — Coche compartido y movilidad compartida: Un vehículo de uso compartido ocupa una plaza señalizada. (370×325 px).
- B1-23 — Orientación profesional: Una orientadora conversa con un joven sobre posibilidades profesionales. (374×325 px).
- B1-25 — Qué regula un reglamento del edificio: Una lavandería comunitaria con lavadoras y un tablón de avisos. (369×325 px).
- B1-26 — Periódico local y boletín municipal: Dos publicaciones impresas con noticias locales sobre una mesa. (373×326 px).
- B1-27 — Empresas medianas y pequeños negocios: Dos profesionales trabajan en un pequeño taller industrial. (370×326 px).
- B1-28 — Ciencia para el público: Una científica muestra un experimento a visitantes en un laboratorio. (374×326 px).
- B1-30 — Teletrabajo y colaboración: Un hombre teletrabaja con un portátil en casa. (369×326 px).
- B1-31 — Cultura narrativa: del cuento al radioteatro: Dos locutores leen un guion ante micrófonos de estudio. (373×333 px).
- B1-32 — Movimiento ambiental y transición energética: Paneles fotovoltaicos y aerogeneradores en un paisaje. (370×333 px).
- B1-33 — Digitalización cotidiana: Una viajera utiliza una máquina digital de billetes. (374×333 px).
- B1-34 — Emociones, asesoramiento y expectativas sociales: Una mujer conversa con una orientadora en una sala tranquila. (369×333 px).
- B1-35 — Albergues juveniles y cultura del viaje: Una habitación de albergue juvenil con literas. (353×350 px).
- B1-38 — Clubes deportivos y trabajo voluntario: Voluntarios organizan actividades deportivas junto al campo. (352×350 px).
- B1-39 — Emergencias y cultura de primeros auxilios: Participantes practican reanimación en un maniquí de formación. (355×350 px).
- B1-41 — Cuando falta una pieza de equipaje: Un viajero habla con una empleada en un mostrador de aeropuerto. (353×352 px).
- B1-42 — Juego limpio y responsabilidad deportiva: Un futbolista ayuda a levantarse a un rival. (352×352 px).
- B1-43 — Asesoramiento y ayuda social: Una asesora social conversa con una persona en su despacho. (352×352 px).
- B2-08 — Viviendas compartidas: Tres compañeros de piso conversan en la cocina compartida. (355×352 px).
- B2-32 — Participación municipal: Un ponente dialoga con ciudadanos en una reunión pública. (353×353 px).
- C2-17 — Restauración en museos: Una restauradora examina y trabaja sobre una pintura con ayuda de aumento. (352×353 px).

## Próxima fase
Terminar B1-36, ampliar B2 (36 pendientes), C1 (39) y C2 (25). Priorizar escenas fotorrealistas específicas y originales de resolución suficiente. Reemplazar los panoramas pequeños cuando se consigan originales mejores.
