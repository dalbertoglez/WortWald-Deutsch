# WortWald Deutsch 115 — Beta final V: auditoría de minijuegos

## Alcance y resultados
Base: PWA 114. Auditoría del catálogo seleccionable de Repaso a medida y de la generación, validación y presentación de los formatos. Sin ampliaciones de contenido lingüístico ni nuevos juegos. Se preservan las colas guardadas, identificadores históricos, Firebase y reglas. Se conservan las 11.263 acepciones (sin nivel ni ejemplos ausentes en la comprobación del motor), 251 portadas y 677 recursos multimedia.

La interfaz real se cargó en Chromium sin conexión, inyectando los scripts originales y usando almacenamiento local simulado; las peticiones de red se bloquearon. El catálogo visible contiene 26 formatos y seis niveles. No es una prueba de despliegue, de persistencia real ni de sonido. Se generó una muestra acotada de 292 candidatos válidos de repaso en 26 formatos (hasta 12 por formato, salvo 3 emparejamientos y 1 crucigrama), con una selección de fascículos de los seis niveles y una selección adicional de A1–B2 para imágenes. Los candidatos aceptados no presentaron incidencias según los nuevos controles estructurales. La selección está condicionada a disponibilidad: estas cantidades no son tamaños del banco completo ni prueban ausencia de defectos en él.

## Cambios
- El aviso de pruebas muestra los niveles y formatos disponibles, sin números obsoletos. El título del navegador y los identificadores de publicación son 115.
- Emparejamientos: registro de aciertos con el fascículo de la pregunta; errores de dominio atribuidos a la palabra preguntada y no a la opción elegida; observación por identificador real de pareja, no por posición dentro del grupo. Se distingue el juego de sinónimos de los pares de vocabulario.
- Opciones cerradas: al elegir una alternativa visible, la respuesta exacta prevalece frente a normalizaciones que podían equiparar grafías distintas (Maße/Masse). Las reglas de escritura libre y exámenes no se sustituyen. Ortografía: conserva la tolerancia de mayúsculas/minúsculas anunciada; distingue ß y ss en este formato, según la ortografía estándar con ß. No se amplía aquí la aceptación de variantes suizas ni se revisa exhaustivamente el dictado.
- Respuesta múltiple: se muestran los textos de las respuestas correctas, no solo letras; se indica que deben seleccionarse todas. Ajustes de teclado y límites de opciones.
- Repaso a medida: validación estructural de nuevas preguntas antes de presentarlas, eliminación de duplicados semánticos aunque cambie el orden de opciones, alternancia de capítulos y niveles en los candidatos disponibles. Se conservan los filtros y el historial de repaso. Una solicitud puede devolver menos preguntas si no hay suficientes candidatos distintos y válidos. No es una reescritura global de la generación de las microlecciones ni una validación semántica exhaustiva de los distractores.
- Los 26 formatos incorporan «Cómo jugar»; tras fallos se ofrece, cuando existe, información pertinente de la pregunta original o del diccionario: texto de las opciones correctas, relato ordenado, oración corregida, ejemplo de la acepción o fragmento de evidencia. No se inventan explicaciones para preguntas sin evidencia disponible.

## Formatos comprobados y criterios
| Formato | Criterio principal |
|---|---|
| Flashcards | Presentación y recordatorio previo a revelar |
| Emparejamiento | Identificadores, correspondencias y registro de palabra |
| Selección léxica | Opciones distintas y clave exacta |
| Reconocimiento visual | Imágenes disponibles y alternativas diferenciadas cuando hay mapa de iconos |
| Escucha | Audio textual y respuesta válidos |
| Escritura del lema | Clave no vacía, tolerancia existente |
| Banco de letras/palabras | Fichas reconstruibles y posiciones únicas |
| Dictado | Texto de locución coherente con la clave |
| Discriminación auditiva | Audio y clave coherentes; alternativas |
| Laboratorio gramatical | Clave y opciones |
| Transformación | Clave y opciones cuando procede |
| Detección de error | Token localizado |
| Conversación ramificada | Opciones y contexto |
| Reconstrucción auditiva | Partes reconstruyen el audio y la clave |
| Viñetas | Paneles textuales y clave |
| Teléfono | Intervenciones y clave |
| Canción | Versos y clave |
| Radio | Texto para locución y clave |
| Comprensión lectora | Escena y clave |
| Inferencia | Escena y clave |
| Lectura crítica | Escena y clave |
| Huecos | Clave no vacía |
| Traducción libre | Clave y tolerancia existente |
| Crucigrama | Cuadrícula, intersecciones y pistas |
| Ortografía | Especificación de corrección verificable |
| Respuesta múltiple | Índices válidos, clave coherente y selección no trivial |

## Pruebas ejecutadas
Se cargó la interfaz con una actividad de cada formato en Chromium. Para los formatos con introducción previa de vocabulario, se realizó una segunda comprobación con el vocabulario marcado como presentado. Se comprobó una pareja correcta y el registro en su ficha B1-01:20; contraste Maße/Masse; aceptación y rechazo de una respuesta en 22 formatos de clave directa mediante la función de equivalencia; crucigrama incompleto/completo; ortografía correcta/incorrecta. No equivalen a completar una partida de cada formato mediante interacción física ni a probar todos sus casos. La cobertura de fichas y portadas se obtuvo del motor. El archivo de diccionario y los recursos multimedia no se modificaron.

## Pendientes
Pruebas de todas las partidas completas, dificultad medida con estudiantes, revisión lingüística humana de distractores, rendimiento en móviles, audio real (incluidos iOS y Android), accesibilidad mediante teclado/lector de pantalla y Firebase en producción. La navegación hacia un despliegue publicado estuvo bloqueada en el entorno. La próxima fase 116 se dedica a experiencia de usuario, audio, rendimiento y estabilidad; 117 candidata a lanzamiento. Mantener notas internas fuera de la interfaz pedagógica. No borrar configuración Firebase ni almacenamiento del navegador.
