# Checklist de publicación y aceptación 153

La versión 153 está verificada en pruebas locales/simuladas. No se ha probado el proyecto Firebase del usuario ni una instalación PWA real publicada. Para la actualización desde 144, utilizar el ZIP acumulativo y no instalar las versiones intermedias.

## Antes de publicar

- Exportar el progreso de cada perfil (invitado, manual y Google). Conservar las exportaciones en una carpeta segura; comprobar que son JSON no vacíos y tienen `app: WortWald` y `progress`.
- Guardar copia de la instalación actual y del `firebase-config.json` real por separado. Conservar `.git`, el mismo dominio, ruta y configuración Firebase. No sustituir por el archivo de ejemplo. No cambiar las reglas de Firestore si ya están funcionando.
- Descomprimir el parche sobre la raíz de la instalación 144, sustituyendo únicamente archivos coincidentes. No borrar archivos ajenos al parche. Revisar cambios, publicar y comprobar que `version.json` muestra 153.
- Cerrar las otras ventanas/pestañas de WortWald antes de actualizar. No pulsar descarga offline mientras el worker anterior prepara la actualización. Utilizar el botón de actualización existente. Si tarda o falla, comprobar la publicación y reintentar sin borrar datos ni desinstalar.

## Aceptación después de publicar

1. Comprobar versión 153, perfil, XP, notas, favoritos, lecciones aprobadas, historial y cursor de una sesión iniciada. No debe renumerarse un plan antiguo. Abrir otro perfil y verificar que no se ha mezclado el progreso.
2. En un perfil de prueba, completar una actividad, pausar, cerrar y volver a abrir. Verificar que continúa en el mismo punto. Probar exportación e importación con una copia de prueba, no sobre un perfil de producción sin respaldo.
3. Guardar todos los recursos desde el control existente y comprobar el resultado. Desconectar la red, cerrar y abrir de nuevo la PWA: ruta, diccionario, gramática, imágenes y lecciones locales. Verificar la voz alemana instalada; Google y ciertas voces requieren conexión.
4. Firebase: en un perfil de prueba Google, guardar un pequeño cambio con conexión, comprobar confirmación en nube, volver a abrir en otro dispositivo y verificar copia. Probar pérdida temporal de red, reconexión y conflicto controlado con exportación de las dos copias. Verificar que la sesión anterior se cierra cuando corresponde. No borrar datos para probar un fallo.
5. Móvil, tableta y ordenador: navegar, abrir menú, iniciar una microlección, contestar, pausar y retomar. Revisar foco, teclado, lector de pantalla y zoom; anotar cualquier propuesta visual para autorización previa.
6. Si una comprobación falla, conservar las exportaciones y registrar dispositivo, navegador, versión, perfil de prueba, paso y mensaje. No desinstalar ni borrar almacenamiento como primera medida.

La restauración de una copia antigua o del repositorio debe planificarse conservando las exportaciones actuales: no asumir que volver a una versión anterior conserva todas las estructuras nuevas.

## Comprobaciones pedagógicas finales

- Con un perfil nuevo A1-01, verificar Consolidación de tres microlecciones de 100. En un fascículo posterior, verificar que los contenidos de repaso histórico aparecen solo en Consolidación, no en las lecciones ordinarias ni en el desafío del fascículo.
- Probar una elección gramatical con opciones que difieren por coma y comprobar que la incorrecta se rechaza; probar las variantes escritas B2 explícitamente admitidas.
- Completar un recorrido de prueba con desafío, revisión de errores y reanudación. Si es posible, realizar un pequeño piloto con alumnos de distintos niveles y registrar incidencias y dificultad real.
- Adoptar 153 como estable solo tras superar las comprobaciones reales; si hay problemas, registrar y corregir el defecto concreto en lugar de programar nuevas versiones por rutina.
