# WortWald Deutsch 129 — Auditoría Comic III

Base: PWA 128. Se han añadido 90 viñetas de A2-01–45, para un total de 174/676 paneles y 87/251 guiones principales completos. Se mantienen los textos y personajes originales; las imágenes no contienen bocadillos incrustados. 1067 recursos multimedia. El encargo múltiple generó mosaicos que contenían varios bloques; se seleccionaron escenas de tres mosaicos, sin material promocional. Una segunda tentativa produjo dos láminas de personajes humanos, descartadas. Las nuevas imágenes son de resolución nativa reducida (107–241 × 90–170 px, según escena); se conservan como provisionales, sin ampliación artificial. Conviene sustituirlas por originales de mayor nitidez. Las intervenciones genéricas de A2-31–36 se conservan; su revisión editorial queda pendiente.

## Pruebas ejecutadas

- JavaScript: sintaxis de motor, PWA y service worker correcta.
- Chromium: 251 guiones principales coinciden exactamente con el inventario; 87 guiones de A1 y A2 renderizados con sus imágenes y texto original; tres modos de lectura y cuatro dimensiones en A2-25; ninguna excepción observada. Entorno local con scripts insertados y almacenamiento simulado, sin iniciar Firebase. Archivos de imagen decodificados por separado.
- Motor idéntico al de 128 excepto el registro de nuevas imágenes y la versión; las semillas y el audio no se modifican. No se repitió la batería completa de aleatorización.
- 251 portadas y 251 notas culturales con rutas existentes; 174 ilustraciones de guiones principales decodificadas y verificadas por SHA-256, sin duplicados exactos en ese mapa. 90 nuevas imágenes, 869566 bytes en total.
- Service worker ejecutado con caché y red simuladas: 1081 recursos exactos, 800 reutilizados, 281 solicitudes de red y recuperación de una imagen dañada. No sustituye una instalación real.
- Firebase y reglas, perfiles, sesiones y datos didácticos conservados byte a byte frente a 128. No se incluye configuración activa de Firebase.
- Paquetes íntegros: parche directo por comparación con ZIP 122 y reproducción exacta del completo.

Pendiente: uso real en móviles, audio, Firebase y publicación; calidad visual en ampliación. Próximo objetivo: B1, con originales de mayor resolución por lámina.
