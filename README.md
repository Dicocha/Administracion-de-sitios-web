# NimbusCR Soluciones Logísticas

Sitio estático demostrativo para una empresa logística ficticia de Costa Rica. Incluye información de servicios, cobertura nacional, rastreo simulado y un formulario de cotización que no envía ni almacena datos.

## Contenido

- `index.html`: inicio, servicios destacados y cifras ilustrativas.
- `servicios.html`: servicios, tarifas ficticias y provincias atendidas.
- `rastreo.html` y `js/rastreo.js`: consulta local con tres guías de demostración.
- `contacto.html`: formulario con validación HTML5, sin conexión a un servidor.
- `css/estilo.css`: estilos responsivos sin frameworks ni recursos externos.
- `_headers`: referencia de cabeceras de seguridad para configurar en Render.
- `.github/workflows/deploy.yml`: comprobaciones y disparo del deploy de Render.

## Probar localmente

Abrí `index.html` en un navegador. Para probar el rastreo, usá alguna de estas guías:

- `NBC-2026-001` — entregado.
- `NBC-2026-002` — en centro de distribución.
- `NBC-2026-003` — en tránsito.

Todo el contenido, los estados de envío, los contactos y las tarifas son ficticios. El rastreo no consulta una API y el formulario no transmite información.

## Crear el repositorio en GitHub

1. En GitHub, seleccioná **New repository**, asignale un nombre (por ejemplo, `nimbuscr`) y crealo vacío, sin README ni archivos iniciales.
2. Desde esta carpeta, conectá el repositorio y publicá la rama `main`:

   ```bash
   git remote add origin https://github.com/TU-USUARIO/nimbuscr.git
   git push -u origin main
   ```

   Si ya existe un remoto `origin`, actualizalo con `git remote set-url origin https://github.com/TU-USUARIO/nimbuscr.git`.

## Publicar en Render

1. En Render, elegí **New + → Static Site** y conectá el repositorio de GitHub.
2. Configurá la rama `main`, dejá vacío **Build Command** y usá `.` como **Publish Directory**.
3. Creá el sitio. Render servirá directamente los archivos estáticos. Render no aplica automáticamente el archivo `_headers`, así que configurá sus valores en **Settings → Headers** del sitio:

   | Header | Valor |
   | --- | --- |
   | `Strict-Transport-Security` | `max-age=31536000; includeSubDomains` |
   | `X-Content-Type-Options` | `nosniff` |
   | `X-Frame-Options` | `SAMEORIGIN` |
   | `Referrer-Policy` | `strict-origin-when-cross-origin` |
   | `Content-Security-Policy` | `default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'` |
   | `Permissions-Policy` | `accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()` |

   Aplicá cada cabecera a la ruta `/*` para que cubra todas las páginas y recursos.
4. En la configuración del sitio en Render, creá un **Deploy Hook** y copiá la URL generada.
5. En GitHub, abrí **Settings → Secrets and variables → Actions → New repository secret**. Usá el nombre `RENDER_DEPLOY_HOOK` y pegá la URL del hook como valor. No la guardés en el repositorio.
6. Desactivá **Auto-Deploy** en Render para que cada push a `main` no genere un deploy duplicado. El workflow `.github/workflows/deploy.yml` comprueba los archivos y solicita el deploy a Render. Los pull requests solo ejecutan las comprobaciones; no despliegan.

También podés ejecutar el workflow desde **Actions → Deploy static site → Run workflow** para validar el proyecto. El despliegue automático se realiza al subir cambios a `main`.

## Tecnologías

HTML5 semántico, CSS puro y JavaScript únicamente para el rastreo simulado. No hay backend, base de datos, paquetes ni imágenes de terceros.
