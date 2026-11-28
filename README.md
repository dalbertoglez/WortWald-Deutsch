# WortWald Deutsch 93 — actualización de la PWA

## Actualización desde 92.1
Exporta el progreso de cada perfil que quieras conservar. Descomprime `WortWald_Deutsch_93_ACTUALIZACION_DESDE_92_1.zip` y sube los cinco archivos juntos mediante GitHub → Add file → Upload files → Commit changes. No subas el ZIP. No reemplaces `firebase-config.json`, ni borres los datos locales de Deutsch o English. Se mantienen `auth.js`, `profiles.js`, `pwa.js`, `wortwald-data.js`, el manifiesto y los recursos multimedia.

Cuando el despliegue de Pages termine, cierra las ventanas de Deutsch y vuelve a abrir con conexión. El service worker no fuerza la activación durante una sesión. Si queda pendiente, cierra y abre todas las pestañas de Deutsch; comprueba el distintivo 93. Descarga los recursos offline de nuevo si es necesario.

## Cambios
- Retirada de la plantilla literal de parejas WW78 en lectura y escucha. 27 pares de documentos y 56 preguntas editoriales nuevas, vinculados a su fascículo y nivel, disponibles en bancos y bloques de lectura. Se conserva la comprensión directa adecuada a niveles iniciales. Reserva de atribución documental para completar cuotas cuando el banco ordinario no basta; no equivale a inferencia avanzada.
- Autoplay de `listen` y `dictation`: control por pregunta, reintento si la voz no inicia, alternativa local y voz alemana predeterminada, cancelación al navegar. Se respeta el ajuste de voz automática y las restricciones del navegador. Si ninguna voz funciona, se muestra aviso y se puede reintentar manualmente.
- Solo los fallos entran en la cola de reparación. El casi correcto conserva la corrección pedagógica y puntuación parcial. No se reescriben colas ya iniciadas.
- Cierre de grupos de tarjetas con hasta tres prácticas distintas cuando faltan. Se emplean índices ya presentados en el mismo segmento; no se introducen palabras desconocidas. Si solo hay una palabra, pueden ser dos modalidades distintas.
- Botón Abandonar microlección: confirmación, retorno a la ruta, reinicio con nueva semilla al volver, conserva los segmentos previamente completados. Revierte los XP netos positivos de ese intento registrados en v93. No aplica a exámenes. Una nueva semilla no implica que todas las preguntas sean nuevas; se conservan los contenidos obligatorios y el orden pedagógico.
- XP: primer intento correcto +3, casi correcto +2; repetición de microlección completada +2 y +1 respectivamente; recuperación de fallo +1; fallo -1. No modifica los XP históricos ni la nota de examen.
- Canción original: reproductor renovado permanente; retirada de la etiqueta y del selector experimental. Se conservan las sesiones guardadas.
- 53 ampliaciones lexicográficas (incluidas cinco entradas complementarias nuevas), 16 notas de contexto, tres adiciones culturales, tres ampliaciones gramaticales. No se modifica la estructura de fascículos.

## Validación
Motor real en Node con DOM simulado: 251 bancos WW78 recorridos, preguntas editoriales y fichas comprobadas; muestra de 21 bloques y siete exámenes de fascículo, incluida la prueba del banco de B2-41. Prueba lógica de abandono y nueva semilla, XP, casi correcto y fallo. Sintaxis JS y archivo ZIP verificados. No se han probado los dispositivos del usuario, el sonido real, la instalación ni la autenticación real; tampoco todas las combinaciones aleatorias de lecciones ni una revisión humana exhaustiva de los contenidos históricos.

## Alcance técnico
PWA estática con Firebase Authentication. Las cuentas Google seleccionan perfiles locales vinculados al proyecto y UID. No se añade Firestore ni sincronización entre dispositivos. Se conservan configuración, claves de almacenamiento y perfiles de 92.1. El modo offline está condicionado por el almacenamiento del navegador y las voces instaladas. No se ha accedido al repositorio ni al Firebase del usuario.
