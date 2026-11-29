# WortWald Deutsch — ficha de continuidad (v107)

## Punto de partida para futuras conversaciones
El ZIP v107 completo es la nueva entrega; hay ZIP incrementales desde 106 y desde 104. Usa siempre el último ZIP funcional y esta ficha como base. No se ha reconstruido la totalidad de la antigua conversación; esta ficha resume la información verificable del código, los README y la conversación de v104/v105.

## Estado al cierre de v107
- WortWald Visual, primera entrega: 8 portadas nuevas en acuarela narrativa, las siete pendientes de B2 y C1-02. 617 recursos multimedia; 60 portadas pendientes (35 C1 y 25 C2). No usar portadas genéricas, iconos, fotomontajes ni ilustraciones no vinculadas al fascículo; continuar la fase visual antes de beta. Las generaciones que no correspondan se descartan.
- Regla permanente de textos: ninguna denominación de versión de trabajo (Lexikon I/II/III, nombres de sprint, implementación, auditoría o log) en textos pedagógicos o controles de uso. Usar expresiones naturales y útiles, como «Uso de esta acepción». Historial y detalles internos solamente en README, CONTINUIDAD, comentarios o registros técnicos; número de versión y diagnósticos accionables permitidos en Ajustes/Mantenimiento.
- Selector de coincidencia nativo, estilo amarillo suave, contraste legible, foco visible y objetivo táctil de 44 px. Misma lógica y mismos modos de v106.
- PWA completo y parches 106→107 y 104→107. Conservar configuración Firebase activa y exportaciones. Validación estática y simulada; prueba real en navegador y Firebase pendiente.

## Estado al cierre de v106
- Lexikon III, primera entrega: 128 acepciones existentes enriquecidas, 15 nuevas de consulta; 11.273 ejemplos bilingües completos. No se altera la ruta con estas nuevas acepciones. 28 variantes adicionales para siete verbos de producción (véase README).
- Se reparan fichas de diccionario con identificación explícita de lema/sentido; temas y asociaciones se derivan de las fuentes existentes. Das Haus: Casa y muebles; A1-05 y A1-34. No se inventan asociaciones activas para las entradas exclusivamente de consulta.
- Búsqueda por coincidencia exacta, inicial o parcial, con y sin artículo. Reproducción automática de relatos y audio en fragmentos cancelables; prueba con voz simulada, falta comprobación auditiva real. Abandono explícito devuelve la casilla a gris; pausa conserva el intento. Se corrigen nivel C2 en modo de pruebas y orden de la nota de progreso.
- El parche 104→106 incorpora todos los archivos modificados en 105 y 106 y no modifica los 609 recursos ni Firebase real. No requiere instalar 105 antes. Conservar archivo firebase-config.json activo y exportaciones.
- El despliegue y la prueba real de navegador siguen pendientes; la navegación HTTP local en Chromium fue bloqueada por el entorno. Revisión lingüística selectiva; no confundir cobertura con calidad exhaustiva.

## Estado al cierre de v105
- Diccionario alemán-español: 11.258 acepciones, todas con ejemplo alemán y traducción española. Evolución: v102 5.845; v103 7.908; v104 9.034; v105 11.258. La v105 completa las 2.224 restantes: 1 A2, 346 B1, 766 B2, 832 C1, 279 C2. Los 9.034 ejemplos completos previos no se modifican. Los tres ajustes de entradas antes incompletas son `ausschließlich` (exclusivamente / únicamente, adverbio), `den Grundriss lesen`, `der Haushaltsplan`.
- Preguntas: v104 amplía `sie/Sie` (52 contextos de interpretación, 12 de producción); v105 incorpora 48 contextos de `ich/du/er/es/wir/ihr` para preguntas elegibles de A1. Variar nombres, lugares, verbos y situaciones; no limitarse a reordenar opciones. Conservar aprendizaje espaciado, identidad de preguntas, respuestas y sesiones activas. Las barajas son por ejecución y no garantizan ausencia de repetición entre sesiones.
- Ruta: controles tras cada cinco fascículos obligatorios nuevos, respetar el examen final de nivel y arrastrar resto al siguiente nivel, cierre en C2; preservar historial de controles. No cambiar arbitrariamente rutas y progreso.
- Firebase: sesión única cooperativa por UID Google, cierre por tres horas de inactividad y guardado local previo. Conservar `auth.js`, `cloud.js`, `profiles.js`, `session.js`, reglas, almacenamiento y dominio salvo cambios expresamente planificados. v105 mejora solo los diagnósticos de configuración en auth.js. No se ha hecho una prueba en Firebase real.
- Diseño: 609 recursos multimedia. 68 portadas narrativas pendientes; solo acuarelas narrativas temáticas y personajes WortWald, no vectores de relleno; dejar vacías las no aprobadas. Iconos funcionales no afectados. No incorporar taller de escritura ni IA al PWA sin solicitud expresa.

## Hoja de ruta propuesta
106 — Lexikon III: primera entrega realizada; seguir ampliando la revisión editorial y bancos de preguntas de forma progresiva. 107 — WortWald Visual: 8 portadas nuevas; quedan 60, que deben cerrarse antes de dar por terminada la fase visual. 108 — Beta final (tras cerrar la fase visual): auditoría lingüística, pedagógica, funcional, rendimiento, audio, Firebase, accesibilidad y pruebas con estudiantes. Ajustar si las pruebas revelan errores prioritarios.

## Publicación y seguridad del progreso
1. Exportar progreso de todos los perfiles. Guardar copia del repositorio y del `firebase-config.json` real por separado, sin publicar credenciales privadas ni cuentas de servicio.
2. Sustituir archivos en la raíz del mismo repositorio, sin borrar `.git`, ni cambiar dominio/ruta ni configuraciones propias. No usar `firebase-config.example.json` como configuración real. El ZIP no incluye la configuración activa.
3. Verificar cambios, commit, push, esperar despliegue. Las reglas de Firestore no cambian de 104 a 105. No volver a reemplazarlas si ya funcionan.
4. Configuración > Aplicación y mantenimiento > Actualizar WortWald. Comprobar perfil, progreso, sesión Google y funcionamiento offline. No desinstalar ni borrar datos para resolver un error de actualización.
5. Mantener el ZIP v107, la ficha, los archivos de configuración real, exportaciones de progreso y los ZIP/recursos históricos que se quieran conservar antes de eliminar conversaciones anteriores.

## Mantenimiento técnico y validación
- Datos: `wortwald-data.js`, `wortwald-engine.js`, `lexicon-examples.js`; los lotes de ejemplos se aplican por `ww85Sense(de,es)` sin reemplazar pares completos. Auditorías `window.__wortwaldAudit104` y `window.__wortwaldAudit105`.
- Release: `index.html`, `pwa.js`, `sw.js`, `version.json`; recalcular SHA-256 de archivos CORE, revisar inventario multimedia y reutilización de caché. Mantener manifest ID y rutas.
- 100 % de cobertura de ejemplos comprobada en ejecución del motor con DOM simulado; comprobar naturalidad y acepciones mediante revisión editorial humana. Pruebas unitarias no sustituyen prueba integral en navegador, dispositivos y Firebase real. No se certifican la calidad exhaustiva del diccionario ni la totalidad de preguntas históricas.
