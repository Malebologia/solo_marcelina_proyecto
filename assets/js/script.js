// carrito en localStorage
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// guardar
function saveCarrito(){ localStorage.setItem('carrito', JSON.stringify(carrito)); }

// formateo CLP
const fmt = n => new Intl.NumberFormat('es-CL').format(n);

// agregar producto (botones .agregar y detalle)
function agregarProducto(nombre, precio, img){
  const existe = carrito.find(p => p.nombre === nombre);
  if(existe) existe.cantidad++;
  else carrito.push({ nombre, precio: Number(precio), img, cantidad: 1 });
  saveCarrito();
  // notificación simple
  alert(`${nombre} agregado al carrito`);
}

// bind botones de comprar
function bindAgregar(){
  document.querySelectorAll('.agregar').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      agregarProducto(btn.dataset.nombre, btn.dataset.precio, btn.dataset.img);
      renderMiniCart(); // actualiza mini vista si la hubiese
    });
  });
}

// detalle (page producto)
const btnDetalle = document.getElementById('agregar-detalle');
if(btnDetalle){
  btnDetalle.addEventListener('click', ()=>{
    agregarProducto(btnDetalle.dataset.nombre, btnDetalle.dataset.precio, btnDetalle.dataset.img);
  });
}

// render carrito (carrito.html)
function renderCarrito(){
  const cont = document.getElementById('carrito-lista');
  const totalEl = document.getElementById('total');
  if(!cont) return;

  cont.innerHTML = '';
  let total = 0;

  carrito.forEach((it, index) => {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'item d-flex align-items-center';
    const subtotal = it.precio * it.cantidad;
    total += subtotal;

    itemDiv.innerHTML = `
      <img src="${it.img}" alt="${it.nombre}" />
      <div class="flex-grow-1">
        <h5 class="mb-1">${it.nombre}</h5>
        <p class="mb-1 small">Precio unitario: $${fmt(it.precio)}</p>
        <p class="mb-1 small">Cantidad: ${it.cantidad}</p>
        <p class="mb-0 fw-bold">Subtotal: $${fmt(subtotal)}</p>
      </div>
      <div class="ms-3 d-flex flex-column gap-2">
        <button class="btn btn-sm btn-outline-secondary rounded-pill" data-action="plus" data-idx="${index}">+</button>
        <button class="btn btn-sm btn-outline-secondary rounded-pill" data-action="minus" data-idx="${index}">-</button>
      </div>
    `;
    cont.appendChild(itemDiv);
  });

  totalEl.textContent = `Total: $${fmt(total)}`;

  // bind + / -
  cont.querySelectorAll('button[data-action]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const idx = Number(btn.dataset.idx);
      const action = btn.dataset.action;
      if(action === 'plus') carrito[idx].cantidad++;
      if(action === 'minus'){
        carrito[idx].cantidad--;
        if(carrito[idx].cantidad <= 0) carrito.splice(idx,1);
      }
      saveCarrito();
      renderCarrito();
    });
  });
}

// vaciar
const vaciarBtn = document.getElementById('vaciar');
if(vaciarBtn){
  vaciarBtn.addEventListener('click', ()=>{
    carrito = [];
    saveCarrito();
    renderCarrito();
  });
}

// pagar (si existe botón pagar, pago.js controla la redirección)
const pagarBtn = document.getElementById('pagar');
if(pagarBtn){
  pagarBtn.addEventListener('click', async ()=>{
    // pago.js hace la llamada. Aquí solo preventivo si JS adicional
    // (pago.js toma el carrito de localStorage)
  });
}

// mini render opcional
function renderMiniCart(){
  // implementable: mostrar número de items en navbar, etc.
}

// inicializar
document.addEventListener('DOMContentLoaded', ()=>{
  bindAgregar();
  renderCarrito();
});
