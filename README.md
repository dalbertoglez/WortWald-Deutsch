# WortWald Deutsch 112 — Beta final II

## Estado de la versión 112

- 550 ejemplos bilingües corregidos por acepción; se eliminan las dos familias de relleno «Hier ist/sind» con personaje y «Wir üben heute das Wort». Revisión inicial de los grupos de frases compartidas más frecuentes. Quedan lotes pendientes, descritos en `AUDITORIA_112.md`.
- Título de pestaña, mantenimiento y metadatos de publicación coherentes con v112. No introducir números de versión fijos en funciones de renderizado. Mantener los identificadores de migración, progreso y caché compatibles.
- Se conservan 11.273 acepciones, 251 fascículos con portada, 677 recursos multimedia, las mejoras de v111, y Firebase. No se incluye `firebase-config.json` activo.
- Instalación: actualización acumulativa desde v110 o PWA completo. Conservar `.git`, configuración Firebase y exportación de progreso. Prueba real de navegador, audio y Firebase pendiente.
- Próxima prioridad: terminar los ejemplos de relleno B2/C1 y los grupos de frases compartidas que no representen la acepción; auditoría pedagógica posterior. Véase `AUDITORIA_112.md`.

## Historial anterior

# WortWald Deutsch 111 — Beta final I

## Estado de la versión 111

- Auditoría inicial: 125 pares de ejemplos corregidos, 104 niveles C2 restaurados, confirmación de copia en nube y reutilización de caché corregidas.
- Se conservan 251 fascículos con portada, 677 recursos multimedia y 11.273 acepciones. No se alteran las reglas de Firebase ni los identificadores de progreso.
- Véase `AUDITORIA_111.md` para alcance, comprobaciones y tareas pendientes. La prueba integral en navegador, Google/Firebase y audio real sigue pendiente.
- Instalación: utilizar el ZIP incremental correspondiente a la versión publicada (110 o 108), conservar `.git` y `firebase-config.json`, exportar el progreso antes de actualizar.

## Historial anterior

# WortWald Deutsch 110 — WortWald Visual · cierre de la ampliación visual

## Estado al cierre de v110

Se completa la fase **WortWald Visual** con las **24 portadas narrativas restantes**.

### Resultado
- **251 / 251 fascículos** con portada.
- Cobertura visual completa de **A1 a C2**.
- Se conservan las mejoras funcionales y editoriales de las versiones 104–109.
- No se incluye la configuración real de Firebase; sigue yendo aparte.

### Portadas nuevas en v110
- **C1**: 27, 29, 30, 31, 32, 34, 38, 41, 45, 46
- **C2**: 01, 02, 03, 07, 08, 09, 11, 14, 16, 17, 23, 24, 27, 28

### Recursos
- Recursos multimedia registrados: **677**.
- Las nuevas cubiertas se incorporan en `media69` con prefijo `ww110-`.
- `media37.json` incorpora las rutas para precache.
- `wortwald-engine.js` registra `WW110_ART` y deja la lista de pendientes vacía.

### Próximo paso recomendado
La siguiente versión debería centrarse ya en la **beta final**: auditoría lingüística, funcional, audio, Firebase, accesibilidad y pruebas reales con alumnado.

### Instalación desde v108
Extraer el ZIP incremental sobre la raíz del repositorio, sin eliminar `.git` ni `firebase-config.json`. Exportar antes el progreso; hacer commit y push, y actualizar desde la aplicación.

La validación de instalación del service worker es simulada, no una prueba en GitHub Pages o Firebase real.
