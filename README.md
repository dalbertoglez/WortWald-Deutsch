# WortWald Deutsch 96 — Visual I y léxico esencial

Actualización directa desde la 95. Mantiene la PWA, Firebase Authentication, Firestore, perfiles y almacenamiento. No cambia las reglas de Firestore ni el archivo firebase-config.json.

## Novedades
- 20 portadas temáticas nuevas de fascículos (11 B2, 5 C1, 4 C2), 591 recursos multimedia totales; 86 portadas pendientes según el motor. Se conservan las 571 anteriores.
- 257 entradas lexicográficas originales nuevas y 18 fichas ampliadas; 11.005 acepciones consultables. La Biblioteca consulta todas las acepciones, con coincidencias exactas primero, y los catálogos de verbos/adjetivos incluyen fichas de referencia sin inventar paradigmas.
- La colección personal mantiene sus desbloqueos, y ofrece un enlace al diccionario completo. Los nuevos lemas son complementarios: no se modifican los índices de vocabulario obligatorio, los exámenes ni el progreso.
- Refuerzo de aislamiento al cambiar de cuenta mientras se establece una conexión de Firestore. Sigue el esquema y las reglas de la 95; no se necesita migración. El guardado real requiere Firestore configurado, conexión y autenticación Google.

## Actualización por GitHub
Descomprime el ZIP reducido. Sube juntos los archivos de la raíz y los 20 WebP a la carpeta `media69/`. No sobrescribas `firebase-config.json`. No borres recursos ni almacenamiento local. Tras el despliegue, Configuración → Aplicación y mantenimiento → Actualizar WortWald. El manifiesto de versión contiene hashes de los archivos principales y las nuevas portadas; el service worker verifica la publicación antes de activarla.

## Validación
Motor ejecutado en Chromium con almacenamiento simulado: 251 fascículos, 20 portadas nuevas, 11.005 acepciones y búsqueda exacta de wandern, verärgert, das Mal, ehe, bald. La comparación del vocabulario activo 95→96 conserva las 10.572 asociaciones. Pruebas simuladas de Firestore: primer guardado, guardado incremental, recuperación, conflicto, conexión offline y cambio de UID durante conexión. No se ha accedido al proyecto Firebase real ni probado su despliegue. Los CSV de auditoría se entregan por separado y no necesitan subirse al repositorio.
