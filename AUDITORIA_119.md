# WortWald 119 — Kultur II

- Base exacta: ZIP 118. 13 asociaciones nuevas y archivos WebP (12 escenas nuevas, un recorte recuperado de la generación anterior). 55/251 notas con imagen local, 196 pendientes; 697 recursos multimedia.
- Originales documentales: la descarga sigue bloqueada (DNS y descarga directa). Se conservan las ocho fuentes enlazadas de 118, sin contarlas como archivos nuevos. No se afirma que las recreaciones sean fotografías documentales. Dos generaciones adicionales devolvieron carteles promocionales con cifras inventadas y fueron descartadas.
- Resolución del lote: aproximadamente 348 × 348 px por escena, inferior a la meta de 800–1000 px; no se ha ampliado artificialmente. Adecuadas como primera incorporación, revisar para reemplazo futuro.
- No se ha añadido una imagen por simple semejanza de tema; se han priorizado escenas correspondientes a las notas. No se han modificado textos, portadas, ejercicios, diccionario, modo de pruebas ni Firebase.
- Cómics: sin cambios. Próxima versión: seguir con A2 y niveles superiores; obtener originales documentales en un entorno con descarga habilitada. Usar `tools/kultur_prepare.py` y el inventario actualizado.

## Nuevas asociaciones

- A1-19 — ¡Feliz cumpleaños!: Una familia celebra un cumpleaños con tarta y velas.
- A1-22 — Cine en alemán: Espectadores en una sala de cine; la imagen no indica si la película está doblada.
- A1-29 — Paquetes y estaciones automáticas: Una persona recoge un paquete de una estación automática.
- A1-33 — Tranvías y transporte urbano: Un tranvía se detiene en una parada urbana; escena ilustrativa, sin ubicación concreta.
- A1-35 — Ropa y tallas: Una clienta se prueba un jersey en una tienda de ropa.
- A1-36 — Cuatro estaciones: Un parque con hojas otoñales.
- A1-37 — Móvil, wifi y código QR: Un viajero muestra un código QR en su móvil durante un control.
- A1-38 — Profesiones y empresas: Una aprendiz trabaja con un compañero experimentado en un taller.
- A1-39 — Fútbol en el club: Un grupo juega al fútbol en un campo deportivo.
- A1-40 — En el médico de cabecera: Un paciente habla con una médica en una consulta.
- A2-02 — Empadronamiento tras la mudanza: Una persona presenta documentos en una oficina; no es un trámite real documentado.
- A2-03 — Cuentos de los hermanos Grimm: Un libro de cuentos abierto con grabados; recreación, no es una edición histórica acreditada.
- A1-42 — Mar del Norte y mar Báltico: Playa de arena y paisaje costero; recreación sin localización concreta, no una fotografía del mar de Frisia.

## Comprobaciones ejecutadas
- Chromium local, almacenamiento simulado y red bloqueada: 251 notas renderizadas por el motor, 55 imágenes locales, 251 portadas y textos conservados; 27 etiquetas del registro acumulado y ocho créditos documentales; cuatro cambios de idioma en DOM móvil, sin errores JavaScript ni desbordamiento en la muestra; título y versión 119.
- Service worker simulado sobre caché 118: 711 recursos completos (697 multimedia + 14 núcleo), 13 WebP nuevos, reutilización de recursos previos y recuperación deliberada de una imagen corrupta; limpieza de caché antigua. Pruebas de copia de progreso, hash incorrecto y ausencia de falsa confirmación offline superadas.
- Sintaxis JS, rutas de inventario, SHA-256, CRC ZIP y equivalencia exacta del parche con la 118. No se ha comprobado Firebase real ni la instalación publicada.
