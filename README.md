# Actualización web 92.1 (desde 89, 91 o 92)

Mismos contenidos y lógica que 92. Solo se han extraído los dos scripts grandes de index.html, manteniendo su orden y sus bytes originales. Se ha cambiado la revisión de caché a 92.1. El distintivo dentro de la aplicación sigue mostrando 92; el título de la pestaña y version.json indican 92.1.

En GitHub, abre la raíz del repositorio → Add file → Upload files. Extrae el ZIP en tu equipo y sube los diez archivos juntos en un solo commit a la rama de publicación. No subas el ZIP. No reemplaces firebase-config.json ni los recursos existentes. Todos los archivos de este paquete tienen menos de 25 MB.

Exporta primero el progreso. Si vienes de 89, importa la copia en el perfil deseado; 91/92 usan el mismo almacenamiento diferenciado. Tras el despliegue, cierra las ventanas de Deutsch y vuelve a abrir con conexión. Descarga los recursos offline nuevamente si procede. No borres todos los datos del dominio.

# WortWald Deutsch 92 — PWA y perfiles Google locales

## Actualización directa desde 89 (o 91)
1. Antes de actualizar, abre la versión antigua y exporta el progreso de cada perfil que quieras conservar desde Perfiles → Exportar progreso. La edición 92 usa el prefijo `wortwald-deutsch:` de la 91 para no mezclar datos con English. No migra automáticamente los datos sin prefijo de la 89; tampoco los borra. La sesión Google de la 89 puede requerir una nueva identificación (nombre interno de Firebase distinto).
2. Para un repositorio ya publicado con la 89, utiliza el ZIP `WortWald_Deutsch_92_ACTUALIZACION_DESDE_89.zip`, que contiene solo archivos modificados/nuevos. Extrae su contenido en la raíz y confirma los cambios en Git. NO sustituyas `firebase-config.json`, ni las carpetas multimedia ni los iconos. No subas el ZIP comprimido como archivo único.
3. Sin GitHub Desktop, abre Code → Codespaces → Create codespace on main (o abre uno existente y comprueba la rama). Sube el ZIP reducido a la raíz del repositorio y ejecuta:

```bash
unzip -o WortWald_Deutsch_92_ACTUALIZACION_DESDE_89.zip
git add index.html manifest.webmanifest sw.js version.json pwa.js auth.js profiles.js README.md
git commit -m "WortWald Deutsch 92 - perfiles Google y PWA"
git push
```

4. Espera al despliegue correcto de GitHub Pages (Actions). Cierra todas las pestañas y ventanas instaladas de Deutsch y vuelve a abrir con conexión. Si el service worker está esperando, vuelve a cerrar y abrir para activarlo. No borres los datos de todo el dominio, pues pueden contener el progreso de English. Comprueba el distintivo `WortWald Deutsch 92`.
5. En Perfiles → Iniciar sesión con Google, identifica tu cuenta. La aplicación guarda el perfil anterior y recarga seleccionando automáticamente el perfil Google asociado al proyecto y UID. Si ya existe, recupera su progreso local. Puedes importar voluntariamente la copia anterior desde Perfiles → Importar progreso: esto sustituye los datos del perfil actual, no fusiona avances. Comprueba el perfil activo antes de importar.
6. Si necesitas cambiar a otro usuario Google, cierra sesión (vuelve a Invitado) y entra con otra cuenta. Los cinco perfiles manuales y el invitado se mantienen; las cuentas Google no consumen esos cinco puestos. Los perfiles Google no se seleccionan ni eliminan desde el selector manual. Su identificación sigue siendo opcional.
7. Guarda todos los recursos desde Perfiles para el uso sin conexión: 566 archivos (555 recursos multimedia, 11 archivos base). Una cuenta previamente seleccionada puede seguir estudiando offline; la identidad no se comprueba de nuevo mientras no haya conexión. Si el SDK de Firebase no está disponible offline, vuelve a conectarte para cerrar sesión. La síntesis de voz offline depende de las voces instaladas en el sistema.

## Publicación desde cero
1. Descomprime el ZIP completo en la raíz de un repositorio. Con GitHub Pages gratuito, el repositorio debe ser público; no publiques contenidos que no tengas derecho a distribuir. Settings → Pages → Deploy from a branch → main → / (root).
2. En Firebase Console, crea o reutiliza el proyecto Deutsch y registra una aplicación Web. No cambies el proyecto English. Authentication → Sign-in method → Google → Enable; selecciona correo de asistencia y guarda. Authentication → Settings → Authorized domains → añade TU-USUARIO.github.io (sin https ni ruta).
3. Project settings → General → Your apps → SDK setup and configuration → Config. Copia los valores de la aplicación web en `firebase-config.json` como JSON válido. Mantén el authDomain original. No introduzcas secretos OAuth ni claves privadas de cuentas de servicio. Si Firebase requiere el sitio auxiliar predeterminado para autenticación, créalo, sin publicar allí WortWald.
4. Commit/push y prueba el inicio de sesión desde Chrome o Edge en la URL publicada. Comprueba Authentication → Users en Firebase. Si el popup falla en la PWA instalada, prueba primero en una pestaña normal del mismo navegador y perfil. La compatibilidad de sesión entre el navegador y la app instalada depende de la plataforma.
5. Instala desde Perfiles o el menú del navegador y guarda los recursos. Para comprobar los perfiles, identifica una cuenta, realiza una actividad, cierra sesión, identifica otra cuenta y verifica que no comparte ese avance. Regresa a la primera cuenta. Prueba también el cierre y arranque sin conexión.

## Alcance
- `profiles.js`: registro local y derivación estable de un identificador de perfil a partir del proyecto Firebase y el UID. No almacena credenciales ni tokens propios. Firebase gestiona su sesión.
- `auth.js`: autenticación, enlace al perfil local, restauración de la sesión y cierre; los cambios guardan antes el progreso del perfil saliente.
- `index.html`: motor pedagógico, selector y exportación/importación; se elimina la tarjeta del laboratorio de la ruta principal, no sus bancos ni los accesos contextuales y de conversación.
- No se utiliza Firestore. Identificar un usuario no sincroniza el progreso entre dispositivos ni lo protege de otras personas con acceso al almacenamiento del navegador. Los datos se conservan localmente, incluso tras cerrar sesión. Exporta copias periódicamente.
- El acceso Google no protege el código estático público. El almacenamiento offline está sujeto al espacio y a las políticas del navegador.

## Validación
Sintaxis JS; pruebas con SDK simulado (alta, reentrada, dos UIDs, cambio de nombre/correo, cierre, sin conexión, conflicto de guardado y cinco manuales); motor real en Node con DOM simulado (251 fascículos, 87 simulaciones, generación de lectura y cambio de perfil guardando invitado); service worker simulado (564 archivos, reanudación, versión de despliegue, aislamiento de caché y configuración Firebase por red). Los 555 archivos multimedia se conservan idénticos. No se ha podido comprobar la autenticación real, la instalación ni la interacción completa: Chromium bloquea la navegación de prueba por política administrativa. No se ha accedido al repositorio ni al proyecto Firebase del usuario.

## Referencias
- https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://firebase.google.com/docs/auth/web/google-signin?hl=es-419
- https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/How_to/Trigger_install_prompt
