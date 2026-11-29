# WortWald Deutsch 100 — portadas temáticas

Versión de cobertura visual sobre la 99. Se incorporan 86 portadas para los fascículos pendientes: 16 recortes originales de una lámina de acuarela y 70 composiciones vectoriales editoriales, de estilo más esquemático. Las 70 vectoriales son una solución visual provisional; queda pendiente la unificación artística. No son fotografías culturales ni viñetas narrativas nuevas. Se conservan todos los 591 recursos anteriores, el vocabulario, las preguntas, la planificación de la 99 y la sincronización de Firebase. El nuevo inventario tiene 677 recursos. 

## Actualización acumulada desde 96

1. Exportar progreso y comprobar copia remota. Abrir el repositorio existente en GitHub Desktop, seleccionar su rama publicada y hacer Fetch origin / Pull origin.
2. Guardar una copia de firebase-config.json fuera del repositorio. La PWA completa contiene una configuración vacía; no sustituir la del sitio publicado. Conservar .git, archivos personalizados, CNAME y flujos de trabajo si existen.
3. Recomendado: descomprimir el ZIP ACTUALIZACION_ACUMULADA_DESDE_96 en la raíz del repositorio, reemplazando archivos del mismo nombre. Incluye todos los cambios entre las PWA de referencia 96 y 100, sin firebase-config.json. No hay que instalar 97, 98 ni 99 por separado. Alternativamente copiar todos los archivos de la PWA completa sin borrar la carpeta .git y sin sobrescribir firebase-config.json.
4. Revisar Changes, hacer commit en la rama publicada y Push origin. Comprobar el despliegue de Pages en Actions. En la web, Configuración > Aplicación y mantenimiento > Actualizar WortWald. Cerrar otras ventanas de Deutsch si lo solicita. No limpiar almacenamiento del dominio.
5. Comprobar versión 100, inicio de sesión, estado del guardado en nube y progreso. Las reglas Firestore no cambian; si ya estaban configuradas no volver a publicarlas.

El ZIP acumulado se basa en los paquetes de referencia, no en una inspección remota del repositorio del usuario. Mantener archivos personalizados.
