# WortWald Deutsch 95 · PWA

Actualización desde la 94. Conserva los 251 fascículos, sus actividades, el almacenamiento local, el proveedor Google y los 555 recursos multimedia existentes. Incorpora 16 portadas temáticas nuevas (571 recursos multimedia en total) y guardado automático por UID mediante Cloud Firestore. No modifica `firebase-config.json`.

## Publicar desde la 94

Descomprimir el ZIP reducido. Subir los archivos de la raíz y los 16 nuevos `.webp` **dentro de `media69/`**, no en la raíz. Hacer un único commit si es posible. El mayor archivo ocupa menos de 25 MB. No sustituir `firebase-config.json` ni borrar recursos preexistentes. En la aplicación 94, Configuración → Aplicación y mantenimiento → Actualizar WortWald. Cerrar las demás ventanas de Deutsch si se solicita. No borrar datos del navegador. Si aún no tienes copia del progreso local, exportarla antes de actualizar.

## Activar la nube (una sola vez)

1. En https://console.firebase.google.com/ selecciona el proyecto **WortWald Deutsch** que ya usa Authentication. No modifiques el proyecto English.
2. En Compilación/Build → Firestore Database, crea una base de datos si no existe. Selecciona la edición Standard y el modo Native de Firestore, base `(default)`, una ubicación europea adecuada para tus usuarios si está disponible y no hay una ya elegida. Comienza en modo de producción. La ubicación no se puede cambiar de forma sencilla. No hace falta activar otro proveedor ni registrar otra aplicación web. No uses el modo de prueba abierto.
3. En Firestore Database → Reglas, abre `firestore.rules` de este ZIP y copia su contenido completo en la consola si la base es nueva y exclusiva de Deutsch. Si ya hay otras reglas o aplicaciones en ese proyecto, integra únicamente las funciones y el bloque `match /users/{uid}/wortwaldDeutsch/progress` dentro de las reglas existentes, comprobando que ninguna regla general permita acceso a otros usuarios. Pulsa Publicar. Subir el archivo a GitHub **no** publica las reglas en Firebase.
4. Abre WortWald 95 con conexión, entra con Google y abre Perfiles. Comprueba el apartado Guardado automático en la nube. Pulsa Comprobar y guardar ahora para la primera prueba y espera el mensaje «Guardado en la nube confirmado».
5. En Firestore → Datos se creará `users/{UID}/wortwaldDeutsch/progress`, con una subcolección `chunks`. No crees los documentos manualmente. Comprueba en un segundo navegador o dispositivo, con la misma cuenta Google, que se recupera el progreso. No borres el almacenamiento del primero para hacer esta prueba.

### Funcionamiento

- Las escrituras se agrupan tras aproximadamente 20 segundos de inactividad en los cambios; también hay comprobaciones periódicas, al recuperar conexión, volver al foco y salir de la aplicación cuando el navegador lo permite. Al cerrar sesión se intenta sincronizar antes de salir.
- Se conserva el progreso local completo. Se guarda una instantánea JSON comprimida si el navegador lo permite, fragmentada y verificada por SHA-256. No se envían contenidos del diccionario, ilustraciones ni contraseñas; las colas de actividades en curso forman parte del progreso si existen.
- Cuando hay copia remota nueva y el local está vacío o no ha cambiado desde la última sincronización, se recupera automáticamente al estar fuera de una actividad. Si ambos han cambiado, se pausa la sincronización y se muestran dos opciones; la copia descartada se exporta como respaldo antes de sustituirla. No se fusionan automáticamente dos historiales divergentes. No compartir sesión de navegador entre personas sin cerrar sesión.
- Invitado, perfiles manuales y modo de pruebas no se suben. Los perfiles Google previamente identificados siguen disponibles sin conexión, pero el respaldo remoto requiere autenticación y conexión confirmadas. La copia pendiente no equivale a copia confirmada: comprobar el estado antes de borrar datos o cerrar el navegador. El guardado depende de cuotas, disponibilidad y permisos de Firebase. Un cierre inmediato del navegador puede impedir que se complete la copia pendiente; se reintenta al abrir de nuevo el mismo perfil.
- Las reglas limitan las lecturas y escrituras al UID autenticado por Google y al espacio Deutsch. Revisar cualquier otra regla más permisiva existente, pues Firestore combina permisos por OR. No publicar secretos de cuentas de servicio ni usar claves de administrador. La configuración web Firebase que ya tienes se conserva.

## Ilustraciones

16 nuevos recursos WebP a partir de una cuadrícula original de escenas de acuarela, asignadas a A1-17, A1-40, A1-41, A2-38, A2-39, A2-42, A2-43, A2-44, A2-45, B1-39, B1-41, B1-42, B1-43, B2-33, B2-34 y B2-42. Son portadas temáticas, no fotografías culturales ni viñetas específicas de cada ejercicio. La imagen de mapa es decorativa, no una referencia cartográfica. Se conservan las imágenes anteriores.

## Validación

Pruebas Node con backend simulado: compresión, integridad, primera subida, cambios posteriores, restauración en dispositivo nuevo, cambios remotos, conflicto, desconexión y reconexión, modo de pruebas y cierre de sesión. Chromium aislado con almacenamiento simulado y scripts reales: arranque, 251 fascículos, 16 rutas nuevas de portada, panel de nube. El entorno bloquea navegación HTTPS real; no se ha probado tu instancia Firebase ni el despliegue de reglas en el emulador. No se garantiza el guardado real hasta que se configure y compruebe el proyecto. El archivo de reglas es una configuración propuesta, no una modificación ejecutada en Firebase.
