# WortWald Deutsch 127 — Comic I

Base: 126. Actualización acumulativa desde 122.

## Incorporaciones
12 viñetas específicas de los seis guiones principales A1-01 a A1-06 (`ww36Comic(c,0)`), identificadas por capítulo, hash de roles y diálogo e índice de panel. Los textos alemanes permanecen en el DOM y no están incrustados en las imágenes. Los siete archivos de cómic históricos se conservan; no coinciden con los guiones principales inventariados. No se asignan las imágenes nuevas a variantes que no correspondan al guion. El visor antiguo reemplazaba imágenes por retratos; se corrige mediante materialización explícita del recurso asociado y se conserva la vista normal, ampliada y solo texto. El estilo general y los datos pedagógicos no cambian.

## Resultado
- 12/676 paneles de los 251 guiones principales, seis guiones completos; 664 paneles pendientes. Las variantes adicionales no están incluidas en este denominador.
- 251 portadas y 251 notas culturales intactas. 905 recursos multimedia.
- Una lámina válida, una generación promocional descartada. Imágenes de resolución moderada, unos 350 píxeles por lado. No se contabilizan como fotogramas de cómic los carteles ni las ilustraciones de otros guiones.

## Pruebas
- Chromium: HTML y scripts reales insertados directamente en página local con almacenamiento simulado, sin tráfico de red. 251 guiones examinados por el motor; 676 paneles, 12 asociaciones válidas. Las seis historias se renderizan con sus archivos, roles y diálogos; las imágenes WebP se decodifican por separado (la política de navegación impide cargar el sitio publicado). Tres modos de lectura y cuatro dimensiones (390×844, 844×390, 1280×800, 320×568). Variante distinta de A1-01 sin asignación improcedente. 0 excepciones JavaScript observadas.
- 128 semillas diferentes; la preparación de A1-01 conserva el plan al reanudar, genera otra semilla al renovar y conserva el control pedagógico 126. No se repite toda la auditoría de la 126.
- Comparación de motor: idéntico a 126 excepto el nuevo bloque de visor/arte y la versión; scripts de datos, Firebase, perfiles, sesión y medios anteriores idénticos. Comprobación sintáctica de JS, inventario de 905 medios y hashes de aplicación/arte. Service worker: revisión estática, no prueba de instalación real.
- Pendientes: pruebas reales en móviles, audio y Firebase; ampliación de guiones principales de A1 y después A2.

## Registro
- `comic:A1-01:1ewmy19:1` — Fina: Hallo, ich bin Fina. — ./media71/comic-A1-01-1ewmy19-1.webp
- `comic:A1-01:1ewmy19:2` — Leni: Ich komme aus Bremen. — ./media71/comic-A1-01-1ewmy19-2.webp
- `comic:A1-02:y6rlew:1` — Fina: Das Brot ist frisch. — ./media71/comic-A1-02-y6rlew-1.webp
- `comic:A1-02:y6rlew:2` — Bruno: Hier ist die Milch. — ./media71/comic-A1-02-y6rlew-2.webp
- `comic:A1-03:1twpo2w:1` — Fina: Das ist meine Mutter. — ./media71/comic-A1-03-1twpo2w-1.webp
- `comic:A1-03:1twpo2w:2` — Bruno: Mein Bruder heißt Paul. — ./media71/comic-A1-03-1twpo2w-2.webp
- `comic:A1-04:1m7x0dz:1` — Fina: Woher kommst du? — ./media71/comic-A1-04-1m7x0dz-1.webp
- `comic:A1-04:1m7x0dz:2` — Bruno: Ich wohne in Berlin. — ./media71/comic-A1-04-1m7x0dz-2.webp
- `comic:A1-05:19ylal4:1` — Fina: Unsere Wohnung ist klein. — ./media71/comic-A1-05-19ylal4-1.webp
- `comic:A1-05:19ylal4:2` — Leni: Wir haben einen Balkon. — ./media71/comic-A1-05-19ylal4-2.webp
- `comic:A1-06:15eorq4:1` — Fina: Ich lerne Deutsch. — ./media71/comic-A1-06-15eorq4-1.webp
- `comic:A1-06:15eorq4:2` — Bruno: Wir sprechen langsam. — ./media71/comic-A1-06-15eorq4-2.webp
