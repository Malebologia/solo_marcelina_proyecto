🌸 Solo Marcelina — Tienda de Belleza

Solo Marcelina es una tienda web de productos cosméticos y de cuidado personal.
Este proyecto incluye catálogo, vista de producto, carrito de compras persistente, página de contacto y una integración básica de pago mediante MercadoPago.

🛒 Características principales

✔ Catálogo dinámico de productos
✔ Carrito de compras con localStorage (persistencia aunque cierres la página)
✔ Sistema de aumento/disminución de cantidades
✔ Cálculo automático del total
✔ Integración de MercadoPago (pago.js)
✔ Diseño responsivo con Bootstrap 5
✔ Estilos personalizados con paleta tipo “café”
✔ Páginas incluidas: Inicio, Productos, Sobre Nosotros, Contacto, Carrito, Producto individual
✔ Código organizado, mantenible y escalable

📁 Estructura del proyecto
Solo-Marcelina/
│
├── index.html
├── producto.html
├── carrito.html
├── sobre.html
├── contacto.html
│
├── assets/
│   ├── css/
│   │   └── estilos.css
│   ├── js/
│   │   ├── script.js
│   │   └── pago.js
│   └── img/
│       ├── logo.jpg
│       ├── prod1.jpg
│       ├── prod2.jpg
│       ├── ...
│
└── README.md

🧰 Tecnologías utilizadas

HTML5

CSS3 + Custom Design

Bootstrap 5.3

JavaScript (DOM, eventos, localStorage)

MercadoPago Checkout

Responsive Web Design (RWD)

🛍️ Funcionamiento del carrito

📌 El carrito funciona completamente con JavaScript + localStorage.

Cada vez que se presiona Comprar, se agrega un producto.

Si el producto ya existe, se incrementa su cantidad.

El usuario puede:

Aumentar cantidad

Disminuir cantidad

Eliminar productos cuando su cantidad llega a 0

Vaciar el carrito completo

El total se actualiza automáticamente.

📦 Instalación y uso

Clonar el repositorio:

git clone https://github.com/usuario/solo-marcelina.git


Abrir index.html en el navegador.

Asegurarse de usar un servidor local si se usa la API de MercadoPago.

Ejemplo con Live Server (VS Code):

Click derecho → Open with Live Server

💳 Pagos con MercadoPago

El archivo pago.js utiliza los datos del carrito almacenados en localStorage para generar una preferencia de pago.

📌 Requiere clave pública + clave secreta de MercadoPago.

👩‍💻 Autor
Alonso Soto
Solo Marcelina
Proyecto desarrollado con fines educativos y de práctica de desarrollo web.

📄 Licencia

Uso libre para fines educativos.
