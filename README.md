🛍️ Solo Marcelina — Tienda Web de Cosmética

Proyecto de tienda web desarrollado con HTML, CSS, JavaScript y PHP, enfocado en la venta de productos de cosmética y cuidado personal.
El sistema implementa carrito de compras persistente, gestión de sesiones por usuario, registro de navegación y pasarela de pago con Mercado Pago.

📌 Objetivo del Proyecto

Desarrollar una aplicación web que permita:

Mostrar productos de manera clara y responsiva

Permitir agregar, modificar y eliminar productos del carrito

Mantener información del usuario entre sesiones

Registrar las últimas páginas visitadas

Simular un flujo real de compra con pasarela de pago

🚀 Funcionalidades Principales

📦 Catálogo de productos dinámico

🛒 Carrito de compras persistente (localStorage)

➕➖ Gestión de cantidades por producto

👤 Simulación de sesiones de usuario

🧭 Registro de últimas localizaciones visitadas

💳 Integración con Mercado Pago

📱 Diseño responsive con Bootstrap

🎨 Estilos personalizados (tema café)

🧠 Lógica de Sesiones de Usuario

Cada usuario mantiene su información de manera independiente usando localStorage, permitiendo:

Conservar el carrito aunque se recargue la página

Mantener datos del usuario durante la navegación

Registrar las últimas páginas visitadas

Ejemplo de datos almacenados:

{
  "carrito": [
    { "nombre": "Crema Hidratante", "precio": 9990, "cantidad": 2 }
  ],
  "historial": ["index.html", "producto.html", "carrito.html"]
}

💾 Uso de localStorage

Se utiliza localStorage para:

Guardar el carrito de compras

Recuperar el carrito al recargar la página

Registrar navegación del usuario

Ejemplo de implementación
localStorage.setItem('carrito', JSON.stringify(carrito));
JSON.parse(localStorage.getItem('carrito'));

🗂️ Estructura del Proyecto
SoloMarcelina/
│
├── index.html
├── producto.html
├── carrito.html
├── contacto.html
├── sobre.html
│
├── assets/
│   ├── css/
│   │   └── estilos.css
│   ├── js/
│   │   ├── script.js
│   │   └── pago.js
│   └── img/
│
├── server/
│   └── crear_preferencia.php
│
└── README.md

🎨 Tecnologías Utilizadas

HTML5 – Estructura

CSS3 – Estilos personalizados

Bootstrap 5 – Diseño responsive

JavaScript ES6 – Lógica del sistema

PHP – Backend para pagos

Mercado Pago API – Pasarela de pago

localStorage – Persistencia de datos

🔄 Diagramas de Flujo
🛒 Flujo: Agregar Producto al Carrito
[Usuario]
   ↓
[Clic en "Comprar"]
   ↓
¿Producto existe?
 ├─ Sí → Aumentar cantidad
 └─ No → Agregar nuevo producto
   ↓
Guardar en localStorage
   ↓
Actualizar vista del carrito

💾 Flujo: Carga de Sesión del Usuario
[Inicio de página]
   ↓
¿Existe carrito en localStorage?
 ├─ Sí → Cargar datos
 └─ No → Crear carrito vacío
   ↓
Renderizar productos

🧭 Flujo: Registro de Navegación
[Cargar página]
   ↓
Obtener historial del usuario
   ↓
Agregar página actual
   ↓
Limitar a últimas N páginas
   ↓
Guardar en localStorage

💳 Flujo de Pago con Mercado Pago
[Usuario presiona "Pagar"]
   ↓
Validar carrito
   ↓
Enviar datos al servidor (PHP)
   ↓
Crear preferencia Mercado Pago
   ↓
Recibir init_point
   ↓
Redirigir a Mercado Pago

✅ Mejoras Implementadas

✔ Persistencia total del carrito

✔ Manejo de cantidades (+ / -)

✔ Interfaz más clara y moderna

✔ Separación de lógica JS

✔ Uso de arreglos para productos

✔ Integración real de pago

✔ Registro de navegación del usuario

✔ Código modular y comentado

📌 Posibles Mejoras Futuras

Autenticación real de usuarios

Panel de administración

Base de datos (MySQL)

Historial de compras

Mini carrito en navbar

Filtros por categoría

👩‍💻 Autor

Proyecto desarrollado por Alonso Soto con fines educativos como práctica de JavaScript, manejo de arreglos, sesiones y almacenamiento local, simulando un entorno real de e-commerce.
