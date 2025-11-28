// Este script envía el carrito al endpoint del servidor que crea la preferencia de MercadoPago
document.getElementById('pagar')?.addEventListener('click', async () => {
  const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  if(carrito.length === 0){
    alert('Tu carrito está vacío');
    return;
  }

  try {
    const resp = await fetch('server/crear_preferencia.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cart: carrito })
    });

    if(!resp.ok) throw new Error('Error al comunicarse con el servidor');

    const json = await resp.json();

    // respuesta esperada: { init_point: "https://www.mercadopago.com/..." }
    if(json.init_point){
      window.location.href = json.init_point;
    } else {
      console.error(json);
      alert('No se pudo obtener el checkout de MercadoPago. Revisa el servidor.');
    }
  } catch (err) {
    console.error(err);
    alert('Error al procesar el pago. Revisa la consola del navegador.');
  }
});
