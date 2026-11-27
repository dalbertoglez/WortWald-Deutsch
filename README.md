# WortWald 89 — publicación y acceso Google

## Arranque
Descomprime el ZIP en la raíz del repositorio, no subas el ZIP. `index.html`, `sw.js`, `firebase-config.json`, `.nojekyll` y las carpetas multimedia deben estar en la raíz. En GitHub Desktop, haz commit y Publish repository / Push origin.

## Pages y Codespaces
Pages: Settings → Pages → Deploy from a branch → main → / (root) → Save. GitHub Free requiere repositorio público para Pages; un repositorio privado no garantiza una web privada. No publiques si no tienes derechos de distribución. Para Codespaces, Code → Codespaces → Create codespace on main; terminal `python3 -m http.server 8000 --bind 0.0.0.0`; Ports → 8000 → Open in Browser. Mantén el puerto privado. El host de la vista previa es distinto de Pages. No es alojamiento permanente; detén el codespace al terminar.

## Firebase
1. En https://console.firebase.google.com/ crea un proyecto; registra una aplicación Web (icono </>), sin necesidad de Analytics ni Hosting para esta prueba.
2. En Authentication → Get started → Sign-in method, activa Google, elige correo de asistencia y guarda. En Authentication → Settings → Authorized domains añade el dominio exacto de Pages (`TU-USUARIO.github.io`) y, si vas a probar OAuth en Codespaces, el hostname de la URL del puerto 8000, sin https ni ruta. Para localhost añádelo si no figura.
3. En Project settings → General → Your apps → SDK setup and configuration, copia los valores del objeto firebaseConfig a `firebase-config.json` (JSON estricto, comillas dobles, sin `const` ni punto y coma). Conserva authDomain que proporciona Firebase, normalmente `PROYECTO.firebaseapp.com`. Estos valores son configuración pública de la aplicación web, no credenciales administrativas. Nunca subas claves de servicio, contraseñas ni secretos OAuth.
4. Commit y push. Abre Pages en una pestaña normal (no iframe), pantalla principal → Perfiles → Iniciar sesión con Google. Selecciona tu cuenta y comprueba el correo verificado. Comprueba Authentication → Users en Firebase. Cierra sesión y prueba otra cuenta. Se utiliza Google como proveedor; también admite cuentas Google con correo que no sea Gmail.

## Alcance
El acceso usa Firebase JS SDK modular 12.11.0, GoogleAuthProvider, signInWithPopup y onAuthStateChanged. El SDK se carga desde la CDN únicamente al abrir Perfiles en una web compatible y configurada. El HTML local sigue funcionando sin Firebase. Se mantiene una sesión Google persistente en el navegador; cierra sesión en equipos compartidos. La identidad Google no se vincula ni sincroniza con los cinco perfiles locales: no hay escritura ni lectura de Firestore en esta versión. Firebase Authentication almacena la identidad, no el aprendizaje. No configures Firestore en modo de prueba ni publiques datos personales. La interfaz de acceso no protege los archivos estáticos públicos. Exporta progreso antes de cambiar de origen (local, Pages o Codespaces).

Fuentes oficiales:
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/codespaces/developing-in-a-codespace/creating-a-codespace-for-a-repository
- https://docs.github.com/en/codespaces/developing-in-a-codespace/forwarding-ports-in-your-codespace
- https://firebase.google.com/docs/web/setup
- https://firebase.google.com/docs/auth/web/google-signin
