# WortWald Deutsch 141 — Auditoría conjunta final

Base exacta 140. Actualización acumulativa desde 131. Por instrucción del usuario, no se modifica la interfaz ni la lógica del motor sin aprobación previa. Solo se sincronizan los identificadores públicos de versión, los hashes y la reutilización del inventario de caché; se añaden documentación y resultados de pruebas. No se modifican preguntas, notas, distribución curricular, planes, audio, Firebase, perfiles ni progreso. El motor es idéntico al de 140 salvo su valor de versión de respaldo.

## Comprobaciones ejecutadas
- Motor real en Node VM con DOM/almacenamiento simulados: 251 fascículos, 161 notas, 40.825 filas, 372 vinculaciones, sin bancos vacíos ni enlaces inválidos. Las 40.825 filas pasan el validador estructural vigente; cero duplicados exactos intrabanco. Se identifican 400 filas con contrastes de mayúscula ya tratados en 139. Esto no es una revisión lingüística individual.
- 4.016 pruebas sintéticas del filtro de ámbito (propietario ajeno y etiqueta acumulativa) y 753 pruebas de partición, para los 251 fascículos. Es una prueba directa de funciones, no de todas las rutas de generación.
- Perfil vacío: 16 microlecciones de las tres primeras etapas de A1-01, 683 actividades, sin objetivos léxicos anticipados detectados mediante las referencias que reconoce ww126Refs; se simula la presentación al recorrer cada tarjeta.
- 256 semillas distintas en la muestra; 13 objetivos de A1-01, A1-03, A1-08 y A1-14: cinco muestras diferentes por objetivo, 65 en total. No equivale a repetir toda la auditoría de minijuegos. Un plan legado conserva su índice, tamaño y aciertos después de normalizar.
- Dos exámenes finales por cada nivel B2, C1, C2: 100 preguntas y 25 por destreza, sin nivel ajeno. Objetivos gramaticales distintos: B2 24, C1 25, C2 25. Se completa el muestreo de A1–B1 efectuado en 140, no la cobertura exhaustiva de todas las semillas.
- 251 portadas, 251 imágenes culturales y 676 viñetas conservadas; asociaciones y hashes de 676 viñetas verificados; 1.569 recursos del inventario sin cambios respecto a 140; 1014 hashes históricos de ilustración verificados. Sintaxis de los scripts y hashes de núcleo comprobados.

## Hallazgos pendientes de autorización (no corregidos)
### P1. Desafío de dominio: control de ámbito incompleto
La función ww140Scope rechaza directamente propietario ajeno y etiqueta acumulativa; sin embargo, ww140Clean y la capa final de ww47Prepare omiten el índice 8 (Desafío de dominio). En la prueba adversa directa, 30 actividades ajenas introducidas artificialmente llegan intactas. En siete desafíos reales (A1-01, A1-14, A2-06, B1-19, B2-19, C1-31, C2-29), 698 actividades, ninguna tiene cid ajeno, pero 29 no superan el filtro de ámbito aplicado posteriormente como comprobación independiente. No todas son necesariamente de otro fascículo: algunas carecen de etiquetas de objetivo, por ejemplo transformaciones de presente básico. A1-01 no presenta alertas. En la muestra de C1-31 el desafío tiene 98 preguntas en vez de las 100 habituales. Se observó también duplicación de la aclaración «(ellos/ellas, plural)» en una consigna generada. Propuesta: validar y etiquetar procedencia/objetivos de las actividades, extender el control final al desafío, reemplazar las inadecuadas con material del fascículo actual y comprobar el tamaño y reparto del desafío. No tocar los desafíos en curso ni introducir repaso automático fuera de Consolidación. Requiere autorización por afectar al motor y a la selección de evaluación.

### P2. Diversidad editorial de bancos
16 bancos con al menos 100 filas tienen una familia que representa como mínimo el 90% de las filas según el clasificador vigente ww139Family. Es un indicador de concentración, no una prueba de error semántico de cada fila. Ejemplos: numerales 190/197; coordinación 607/631; extraposición 577/601; lassen B1 876/916; finalidad um … zu 877/925. El selector equilibrado reduce el predominio, pero no crea diversidad donde las familias son escasas. Propuesta: revisar editorialmente y diversificar las familias deficientes, preservando los objetivos y las cuotas. No se modifican en 141.

### P3. Exámenes de nivel y cobertura
C2 tiene 30 notas y 25 preguntas de gramática; no pueden evaluarse todas de forma individual en cada examen. Propuesta: conservar la distribución 25×4 y estudiar un mecanismo de rotación de objetivos entre intentos (sin alterar dificultad ni progreso). Requiere decisión del usuario si se modifica selección o duración.

### P4. Verificación pendiente en navegador/dispositivos
La ejecución completa del navegador no se ha podido validar en el entorno. Pendientes: navegación real, servicio de instalación, voz física, Firebase de producción, pruebas exhaustivas de combinaciones y auditoría visual/editorial. No se da por certificada la ausencia de fallos.

## Regla permanente
El repaso automático de fascículos anteriores se realiza exclusivamente en Consolidación. Fuera de ella se practican contenidos y objetivos asignados al fascículo actual. Los exámenes acumulativos independientes y el repaso a medida explícito conservan su propio ámbito. No modificar interfaz, motor, configuración real de Firebase, .git, ni migrar/borrar el progreso sin autorización.
