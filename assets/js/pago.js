// Este script envía el carrito al backend que crea la preferencia de Mercado Pago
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

    const json = await resp.json();

    if(json.init_point){
      window.location.href = json.init_point;
    } else {
      console.error(json);
      alert('No se pudo generar el link de pago.');
    }
  } catch (err) {
    console.error(err);
    alert('Error al procesar el pago');
  }
});
