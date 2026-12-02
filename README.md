# Impulsa Asesores · sitio web

Sitio estático (HTML, CSS y JavaScript) listo para subir a Hostinger. No necesita instalar nada.

## Páginas

| Ruta | Contenido |
|---|---|
| `index.html` | Portada: entrada a Fianzas, Seguros y Quiénes somos |
| `nosotros.html` | Quiénes somos: empresa, misión, visión y valores |
| `fianzas/` | Inicio, Productos, Requisitos, Oficinas, Cotizador y Contacto |
| `seguros/` | Inicio, Productos, Oficinas y Contacto |

Las rutas `/fianzas` y `/seguros` son las mismas que en el sitio anterior, así que los enlaces existentes siguen funcionando.

## Cómo publicarlo en Hostinger

1. Entra a hPanel → **Administrador de archivos** → carpeta `public_html`.
2. Respalda (descarga) lo que haya ahí y bórralo.
3. Sube **todo el contenido** de esta carpeta (incluido el archivo oculto `.htaccess`).
4. Sube también el PDF del aviso de privacidad con el nombre `avisoprivacidad.pdf` en la raíz.

## Cambios frecuentes

- **Teléfono / correo / WhatsApp:** están en el HTML de cada página y en `lib/manifest.js`.
- **Tarifas del cotizador:** `lib/manifest.js` → `quote` (prima 1.2 %, licitación 3 %, mínimo $2,600, derechos 3.5 %, gastos de expedición $2,600, IVA 16 %).
- **Fotos:** `assets/img/fotos/` (formato WebP). Logos de afianzadoras y aseguradoras en `assets/img/afianzadoras/` y `assets/img/aseguradoras/`.
- Después de cambiar CSS o JS, cambia el número `?v=20261202` en las páginas para que los navegadores descarguen la versión nueva.

## Formularios

Los formularios de contacto y el botón “Solicitar cotización formal” abren el correo del visitante con el mensaje ya redactado hacia `atencion@impulsaasesores.mx`. No requieren servidor.
