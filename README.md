# TOSTAO ONE · PWA

PWA instalable que muestra el acceso oficial a la aplicación regional alojada en Google Apps Script.

## Publicación
Este repositorio usa GitHub Actions para publicar GitHub Pages automáticamente al hacer push a `main`.

## Instalación
- Android/Chrome: abrir la página y usar «Instalar aplicación» o «Añadir a pantalla de inicio».
- Escritorio/Chrome o Edge: usar el icono Instalar de la barra de direcciones o el menú del navegador.
- iPhone/iPad: Safari → Compartir → Añadir a pantalla de inicio.

## Alcance y seguridad
La PWA requiere internet. El service worker guarda únicamente los archivos estáticos de esta pantalla; nunca almacena datos de la aplicación.
El botón abre TOSTAO ONE en una pestaña/ventana de Google Apps Script. No se ha habilitado el enmarcado externo ni se han cambiado permisos de Apps Script.
La interfaz actual de Apps Script usa `google.script.run`; por ello esta capa no intenta incrustarla en un iframe, lo que podría romper autenticación corporativa o ampliar riesgos de clickjacking.
