# TOSTAO ONE · PWA

Interfaz web instalable del Centro de Control Regional TOSTAO ONE.

## Publicación

GitHub Actions publica GitHub Pages automáticamente desde la rama `main`.

## Instalación

- Android/Chrome: abrir la página y usar «Instalar aplicación» o «Añadir a pantalla de inicio».
- Escritorio/Chrome o Edge: usar el icono Instalar de la barra de direcciones o el menú del navegador.
- iPhone/iPad: Safari → Compartir → Añadir a pantalla de inicio.

## Funciones disponibles

- Interfaz propia de acceso regional, independiente de la pantalla de Apps Script.
- Detección visual de conexión y desconexión.
- Caché de los recursos de la PWA mediante service worker para volver a abrir la interfaz sin conexión, después de haberla cargado al menos una vez.
- Borradores locales en IndexedDB para Caja, Mantenimiento, Inventarios, CEDI, Calidad y Control de Plagas.
- Consulta de borradores pendientes y exportación de un respaldo JSON desde el dispositivo.
- Los botones de acceso abren la aplicación oficial de Apps Script en una pestaña aparte.

## Límites y seguridad

Los borradores se guardan únicamente en el dispositivo. **No se sincronizan con Google Sheets** ni se consideran registros oficiales. La exportación JSON es solo un respaldo local.

Los módulos oficiales, datos en vivo, autenticación, aprobaciones, firmas, permisos y envíos requieren conexión y continúan en la aplicación de Apps Script. La interfaz no confía en roles, CECO ni identidad enviados por el navegador.

La sincronización segura requiere un endpoint backend que preserve y valide la sesión corporativa de Google Workspace, derive la identidad en el servidor, compruebe permisos y procese operaciones idempotentes. Esa integración todavía no está implementada.

No se ha habilitado el enmarcado externo ni se han cambiado permisos, despliegues o configuración de seguridad de Apps Script.
