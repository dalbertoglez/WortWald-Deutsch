# WortWald Deutsch 94 · PWA

Actualización de la versión 93, preparada para GitHub Pages. La configuración Firebase, los perfiles, las claves locales de progreso, el manifiesto y los 555 recursos multimedia siguen intactos. Exportar el progreso antes de cualquier actualización es recomendable.

## Desde la versión 93

Descomprimir `WortWald_Deutsch_94_ACTUALIZACION_DESDE_93.zip` y subir juntos los seis archivos a la raíz del repositorio mediante Add file → Upload files. No modificar `firebase-config.json`. Realizar un único commit y comprobar el despliegue de Pages.

- `index.html`: interfaz, estilos y retirada de la insignia global de versión.
- `wortwald-engine.js`: controles de microlección, audio sin cambio de voz al fallar, avance de flashcards, Configuración, léxico y conversaciones.
- `pwa.js`: consulta de publicación y actualización explícita.
- `sw.js`: caché de versión, comprobación SHA-256 de los recursos principales y activación solicitada.
- `version.json`: versión y huellas de archivos para evitar instalar una publicación incompleta.
- `README.md`: instrucciones.

## Primera transición desde 93

La versión 93 no contiene el nuevo botón: cierra todas las pestañas de Deutsch y su PWA, abre la aplicación con conexión y permite que el nuevo service worker se instale; vuelve a cerrar y abrir si hace falta. En Chrome, para comprobar o desbloquear la actualización, usa DevTools (F12) → Application → Service Workers, selecciona exclusivamente el registro cuyo scope sea el de Deutsch, pulsa Update y, cuando haya un worker en espera, skipWaiting; recarga. No uses Clear site data, no borres Local Storage ni IndexedDB, ni elimines registros de English. En incógnito puedes comprobar la publicación sin afectar el progreso habitual.

## Actualizaciones desde 94

Configuración → Aplicación y mantenimiento → Actualizar WortWald. El botón consulta `version.json` en red sin utilizar su caché, solicita la actualización del service worker, verifica el conjunto de archivos y activa la versión preparada. Si hay otras ventanas de Deutsch abiertas, pide cerrarlas primero. Se preserva el almacenamiento de usuario. Los recursos multimedia ya almacenados pueden reutilizarse desde cachés compatibles; no se promete retención si el navegador elimina datos. El modo de pruebas debe estar desactivado antes de actualizar.

Al preparar futuras versiones, cambiar el número en `version.json`, `sw.js`, `pwa.js` y la identificación de Configuración; recalcular las huellas SHA-256 de todos los archivos CORE salvo version.json. `reuseMediaFrom` solo debe incluir versiones con recursos multimedia idénticos. Si se modifican las ilustraciones con el mismo nombre de archivo, no reutilizar la caché multimedia de la versión anterior.

## Cambios de uso

- Aspa de salir sin abandonar; botón circular ↻ a su derecha para abandonar con confirmación y resembrar el intento, no en exámenes.
- En flashcards, la primera pulsación muestra la traducción, la segunda avanza utilizando el mismo flujo que Continuar.
- En laboratorio auditivo y dictado se conserva la voz asignada. Si el automático falla, Escuchar permite reintentar sin seleccionar otra voz por el error.
- El modo de pruebas y la versión solo se muestran como controles en Configuración; el indicador de pruebas activas permanece por seguridad.
- Enriquecimiento de diccionario y nuevas conversaciones opcionales, sin cambiar el orden de la ruta.

Firebase Authentication y los datos de aprendizaje locales mantienen el comportamiento de 93. No se incorpora sincronización con Firestore.
