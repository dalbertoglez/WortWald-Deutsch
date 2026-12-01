# WortWald Deutsch 130 — Comic IV (entrega parcial)

- Base: PWA 129. Objetivo de completar B1 (86 paneles) no alcanzado. 27 incorporaciones: 22 recortes de nuevas cuadrículas y 5 recortes de originales alternativos de 129 nunca incorporados, todos distintos por hash. 12/43 guiones B1 completos, 3 parciales, 28 sin imágenes específicas; 59 paneles pendientes. Total 201/676 paneles, 99/251 guiones completos, 102 con alguna ilustración. A1 y A2 permanecen completos. 1094 recursos multimedia.
- Generación: varias solicitudes devolvieron escenas aisladas, cuadrículas genéricas o carteles con cifras ficticias. Los carteles se descartaron íntegramente. Se seleccionaron escenas por pertinencia al guion, no por posición de cuadrícula. Algunas ilustran el contexto, no literalmente cada detalle (p. ej. B1-35, estación en vez de interior del tren; B1-14, conversación de café). Cinco originales recuperados tienen resolución provisional. No incorporar material no pertinente solo para completar cifras. Catálogo construido a partir de archivos WebP reales.
- Se conserva el motor 129 exactamente salvo registro de imágenes y versión. No se modifican las reglas de aprendizaje, semillas, perfiles, audio, Firebase, ni datos.
- Auditoría gramatical: 157 notas, 42.178 filas, todas con banco y vínculos; 117 identificadores distintos de nota principal. 193 fascículos sin nota complementaria en el mapa activo, 54 con una, 4 con dos. `WW34_RELATED_GRAMMAR` se usa para biblioteca, repaso y selección de exámenes; algunas rutas emplean el banco principal. Una generación de B1-35 mostró varios IDs de gramática en etapa 4 y consolidación, y `ww32-tekamolo` en desafío. No implica que toda nota vinculada se practique obligatoriamente en cada intento. A1-01 tiene principal `pronombres` (189 filas, dos consignas explícitas de sein: bin y sind). La nota `sein-haben` (189 filas) está vinculada a A1-05. En una generación A1-01 se observó una consigna explícita de sein en consolidación; ninguna en etapa 4 ni desafío. Pendiente futuro: matriz de objetivos gramaticales obligatorios por nivel y fascículo, con cuotas mínimas y requisitos previos, garantizando que sein se ejercite desde A1-01 sin anticipar explicaciones, sin sacrificar la aleatorización. No es una modificación solicitada en 130. Véanse GRAMATICA_130.json y GRAMATICA_RUTA_130.json. No se certifica aquí la cobertura pedagógica exhaustiva de los seis niveles.
- Pruebas: Chromium 251 guiones comparados con inventario, 102 representados con sus textos y paneles asignados, tres modos y cuatro dimensiones (B1-43). Decodificación y hashes de 201 paneles. Service worker simulado desde 122: 1108 recursos, 800 reutilizados, 308 solicitudes, recuperación de imagen dañada. Firebase real, audio físico y despliegue no probados. Código de aleatorización intacto; no se repitió batería completa.
- Próxima fase: completar los siguientes paneles de B1 antes de B2. Resolver la producción de originales específicos sin contaminación por contexto de informes. Base: WortWald_Deutsch_130_PWA.zip. Parche acumulativo desde 122. Conservar configuración real de Firebase, reglas, .git, perfiles y progreso.

## Paneles B1 pendientes (59)
- B1-01: viñeta(s) 1, 2
- B1-02: viñeta(s) 1, 2
- B1-03: viñeta(s) 1, 2
- B1-04: viñeta(s) 1, 2
- B1-05: viñeta(s) 1, 2
- B1-06: viñeta(s) 1, 2
- B1-07: viñeta(s) 1, 2
- B1-08: viñeta(s) 1, 2
- B1-11: viñeta(s) 1, 2
- B1-12: viñeta(s) 1, 2
- B1-13: viñeta(s) 1, 2
- B1-15: viñeta(s) 1, 2
- B1-16: viñeta(s) 1, 2
- B1-17: viñeta(s) 1, 2
- B1-18: viñeta(s) 1, 2
- B1-20: viñeta(s) 1, 2
- B1-21: viñeta(s) 1, 2
- B1-22: viñeta(s) 1, 2
- B1-23: viñeta(s) 1, 2
- B1-24: viñeta(s) 1, 2
- B1-26: viñeta(s) 1, 2
- B1-27: viñeta(s) 1, 2
- B1-28: viñeta(s) 2
- B1-29: viñeta(s) 1, 2
- B1-33: viñeta(s) 1, 2
- B1-35: viñeta(s) 2
- B1-37: viñeta(s) 1, 2
- B1-38: viñeta(s) 1, 2
- B1-39: viñeta(s) 1, 2
- B1-40: viñeta(s) 2
- B1-42: viñeta(s) 1, 2


## Verificación de empaquetado
Comparación por SHA-256 de los ZIP 122 y 130, sin eliminaciones, verificación de CRC y equivalencia de superposición.
