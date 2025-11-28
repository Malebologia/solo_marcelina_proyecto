# Solo Marcelina — Tienda (Bootstrap + MercadoPago)

## Qué incluye
- Frontend: `index.html`, `producto.html`, `carrito.html`, `contacto.html`, `sobre.html`
- Estilos: `assets/css/estilos.css` (paleta café y degradados)
- Cart JS: `assets/js/script.js` (gestión de carrito en localStorage)
- Pago: `assets/js/pago.js` (envía carrito al backend)
- Backend ejemplo: `server/crear_preferencia.php` (crea preferencia en MercadoPago)
- Imagenes: coloca tus imágenes en `assets/img/` (nombres esperados: `logo.png`, `prod1.jpg`...`prod5.jpg`)

## Pasos para activar MercadoPago (modo básico)
1. Crea cuenta en MercadoPago y obtén **Access Token** (Credenciales > Access Token).
2. Coloca tu token en `server/crear_preferencia.php` en la variable `$access_token`.
3. Sube la carpeta `server/` a un hosting con PHP (o tu propio servidor). Asegúrate que `crear_preferencia.php` sea accesible desde el frontend (ruta relativa `server/crear_preferencia.php`).
4. Prueba con productos en el carrito y haz clic en **Pagar con MercadoPago**. Se te redirigirá al checkout.

## Notas de seguridad
- **Nunca** subas tu Access Token privado a repositorios públicos. Usa variables de entorno o un servidor protegido.
- Para producción, valida los datos del carrito en el servidor y restringe orígenes (CORS) adecuadamente.
- Considera usar HTTPS y revisar la documentación oficial de MercadoPago para recibir notificaciones (webhooks) y verificar pagos.

## Personalización / mejoras futuras
- Integrar webhooks para actualizar estado de pedidos.
- Añadir panel de administración para ver pedidos.
- Reemplazar el archivo PHP por un microservicio Node/Express si prefieres JavaScript en el backend.
