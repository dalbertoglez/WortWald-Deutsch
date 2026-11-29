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
