# WortWald Deutsch 142 — Correcciones pedagógicas autorizadas

Base exacta: 141. Actualización acumulativa desde 131. Autorización explícita: ámbito del Desafío de dominio, 100 preguntas y diversificación de 16 bancos. No se modifica la interfaz (salvo identificadores de release), identidad PWA, Firebase, perfiles, sesiones, esquema de progreso, controles acumulativos ni la estructura de los exámenes de nivel. No se añade rotación de objetivos.

## Desafío de dominio
- La entrada real `startLesson(cid,8)` deriva a `ww65StartScoped('booklet',cid)`. La nueva protección se activa únicamente en esa rama, no en controles de grupos ni exámenes finales de nivel.
- 25 preguntas de gramática, 25 de vocabulario, 25 de lectura y 25 de escucha. Todas las notas curriculares asignadas al fascículo tienen representación; el selector se conserva por familias y semillas. Se descartan gramática genérica sin objetivo acreditado, referencias a otro fascículo, elementos acumulativos, preguntas inválidas y duplicados según firma de contenido, no según orden de opciones.
- Si faltan preguntas, se recurre a bancos y materiales existentes asociados al mismo fascículo. No se rellena con copias o preguntas de otros fascículos. Si no se pudiera obtener el conjunto válido, se rechaza la preparación antes de iniciar un desafío incompleto. La reserva lectora se reforzó tras detectar 24 candidatos en A2-18 en una prueba de agotamiento artificial.
- La ruta antigua de preparación (`ww47Prepare`, etapa 8) también verifica ámbito y 100 actividades distintas. Conserva su formato de lección, no cambia el visor de exámenes moderno. Los planes e intentos ya preparados no se reescriben, para preservar aciertos, posición y secuencia. Los nuevos intentos reciben el filtro.
- Regla permanente: el repaso automático de fascículos anteriores se realiza exclusivamente en Consolidación; los exámenes acumulativos independientes y el repaso a medida explícito tienen su propio ámbito. Una nota ya introducida pero asignada expresamente al fascículo actual es objetivo actual.

## Diversificación editorial
Se examinaron los 16 bancos señalados en la 141. Se retuvo una muestra espaciada de su plantilla dominante (hasta 48 filas) en el orden original, además del resto de familias. Se añadieron ocho ejercicios editoriales por banco. Se conservaron en archivo las 9.045 variantes retiradas; no se presentan como preguntas necesariamente incorrectas. El banco activo pasa de 40.825 a 31.908 filas: 40.825 − 9.045 + 128 = 31.908. No se han eliminado notas ni vinculaciones. No se ha revisado lingüísticamente cada fila histórica. La proporción de la familia más numerosa de cada banco intervenido queda como máximo en 50 %.

| Banco | Antes | Archivadas | Nuevas | Activas | Familia mayoritaria después |
|---|---:|---:|---:|---:|---:|
| a2-zu | 979 | 873 | 8 | 114 | 42.1% |
| b1-um-zu | 925 | 829 | 8 | 104 | 46.2% |
| b1-lassen | 916 | 828 | 8 | 96 | 50.0% |
| ww19-b1-lassen-konstruktionen | 922 | 832 | 8 | 98 | 49.0% |
| ww58-dagen | 924 | 820 | 8 | 112 | 42.9% |
| ww58-valence | 480 | 384 | 8 | 104 | 46.2% |
| ww58-nachfeld | 631 | 543 | 8 | 96 | 50.0% |
| ww58-verbless | 631 | 543 | 8 | 96 | 50.0% |
| ww58-comparative | 636 | 543 | 8 | 101 | 47.5% |
| ww59-particleverbs | 624 | 528 | 8 | 104 | 46.2% |
| ww59-subjectclauses | 329 | 287 | 8 | 50 | 50.0% |
| ww59-indirectcommands | 312 | 256 | 8 | 64 | 50.0% |
| ww59-coordination | 631 | 575 | 8 | 64 | 50.0% |
| ww59-numerals | 197 | 175 | 8 | 30 | 50.0% |
| ww59-extraposition | 601 | 545 | 8 | 64 | 50.0% |
| ww59-unless | 540 | 484 | 8 | 64 | 50.0% |

## Comprobaciones ejecutadas
- 251 fascículos; 161 notas y 372 vinculaciones; 31.908 filas activas; cero filas rechazadas por validador estructural, cero duplicados exactos intrabanco.
- 251 desafíos generados por la función real del motor (25.100 preguntas), cada uno con 100 y cuatro cuotas de 25, sin referencias externas detectadas ni objetivos gramaticales omitidos. La prueba se hizo con perfil simulado con las etapas completadas.
- 251 desafíos adicionales forzando banco inicial vacío (25.100 preguntas); todas las reservas alcanzaron 100 y las cuotas. Son pruebas de generación, no navegación real.
- 12 planes antiguos completos, incluida la muestra C1-31, y 12 pruebas adversariales con 98 actividades de otro fascículo: resultado 100 actividades locales diferentes. 12 reanudaciones de plan preparado sin modificación.
- 7 fascículos, tres intentos iniciados por `startLesson` en cada uno (21), con 21 comprobaciones de reanudación conservando respuesta e índice y 3 selecciones diferentes por fascículo. Se completaron los controles previos en el perfil de prueba después de detectar que el bloqueo legítimo impedía iniciar A1-14.
- 80 selecciones (cinco semillas × 16 bancos), ocho familias distintas por muestra; persistencia de plan histórico comprobada.
- Sintaxis JS, 1.569 recursos multimedia idénticos, hashes de arte acumulados, datos narrativos, diccionario, manifest de identidad, reglas de Firebase, autenticación, perfiles y almacenamiento conservados. No se incluye la configuración real `firebase-config.json` ni `.git`.
- El parche desde 131 se contrasta por SHA-256 con el PWA completo; se verifican CRC de los ZIP.

## Límites
El motor se ejecutó en Node VM con DOM y almacenamiento simulados; en la prueba de entrada se desactivó render/scroll únicamente en el entorno de prueba. No se certifica aquí la interfaz en navegador, dispositivos físicos, service worker real ni Firebase en producción. La comprobación de ámbito se basa en los identificadores, referencias y objetivos que reconoce el motor y los bancos asociados; no equivale a una revisión semántica de cada palabra de todas las preguntas. Las sesiones ya iniciadas conservan su contenido previo. No se altera la evaluación acumulativa ni se introduce rotación de objetivos. Para cambios futuros de interfaz o motor pedir autorización explícita.
