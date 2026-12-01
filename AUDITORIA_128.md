# WortWald Deutsch 128 — Auditoría Comic II

Base: PWA 127. Se han añadido 72 viñetas de A1-07–42, para un total de 84/676 paneles y 42/251 guiones principales completos. Se mantienen los textos y personajes originales; las imágenes no contienen bocadillos incrustados. 977 recursos multimedia. Seis láminas aceptadas, ningún cartel promocional. Una fila extra fue descartada. Los recortes tienen resolución moderada y son recreaciones de IA; algunos elementos (mapas, relojes) no deben usarse como datos exactos. Las intervenciones genéricas de A1-31–38 se conservan; su revisión editorial queda pendiente.

## Pruebas ejecutadas

- JavaScript: sintaxis de motor, PWA y service worker correcta.
- Chromium: 251 guiones principales coinciden exactamente con el inventario; 42 guiones de A1 renderizados con sus imágenes y texto original; tres modos de lectura y cuatro dimensiones en A1-25; ninguna excepción observada. Entorno local con scripts insertados y almacenamiento simulado, sin iniciar Firebase. Archivos de imagen decodificados por separado.
- Motor idéntico al de 127 excepto el registro de nuevas imágenes y la versión; las semillas y el audio no se modifican. No se repitió la batería completa de aleatorización.
- 251 portadas y 251 notas culturales con rutas existentes; 84 ilustraciones de guiones principales decodificadas y verificadas por SHA-256.
- Service worker ejecutado con caché y red simuladas: 991 recursos exactos, 800 reutilizados, 191 solicitudes de red y recuperación de una imagen dañada. No sustituye una instalación real.
- Firebase y reglas, perfiles, sesiones y datos didácticos conservados byte a byte frente a 127. No se incluye configuración activa de Firebase.
- Paquetes íntegros: parche directo por comparación con ZIP 122 y reproducción exacta del completo.

Pendiente: uso real en móviles, audio, Firebase y publicación. Próximo objetivo: A2. El proceso de solicitud múltiple ha funcionado en esta entrega; no garantiza resultados idénticos futuros.
