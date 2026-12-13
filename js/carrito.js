// Carrito simulado. No procesa pagos ni guarda datos personales.
const lista = document.querySelector('#lista-carrito');
const abrirPedido = document.querySelector('#abrir-pedido');
const dialogo = document.querySelector('#dialogo-pedido');
let descuentoActivo = false;
const tarjetasIniciales = [...lista.querySelectorAll('[data-cart-item]')];
const recomendados = [...document.querySelectorAll('[data-cart-add]')];
const formato = precio => precio.toFixed(2).replace('.', ',') + ' €';

function actualizarCarrito() {
  const cursos = [...lista.querySelectorAll('[data-cart-item]')];
  const cantidad = cursos.length;
  const subtotal = cursos.reduce((suma, curso) => suma + Number(curso.dataset.cartPrice), 0);
  const descuento = descuentoActivo ? Math.round(subtotal * 10) / 100 : 0;
  const total = subtotal - descuento;
  document.querySelector('#subtotal-pedido').textContent = formato(subtotal);
  document.querySelector('#fila-descuento').hidden = !descuentoActivo || !cantidad;
  document.querySelector('#descuento-pedido').textContent = '- ' + formato(descuento);
  document.querySelectorAll('[data-cart-total]').forEach(el => el.textContent = formato(total));
  guardarCarrito(cursos.map(curso => curso.querySelector('h3').textContent));
  document.querySelector('[data-cart-item-count-label]').textContent = `${cantidad} ${cantidad === 1 ? 'ítem' : 'ítems'}`;
  document.querySelector('[data-cart-course-count]').textContent = `${cantidad} ${cantidad === 1 ? 'curso' : 'cursos'}`;
  document.querySelector('[data-cart-subtotal-label]').textContent = `Subtotal (${cantidad} ${cantidad === 1 ? 'actividad' : 'actividades'})`;
  document.querySelector('[data-cart-empty]').hidden = cantidad > 0;
  abrirPedido.disabled = cantidad === 0;
}

lista.addEventListener('click', evento => {
  const boton = evento.target.closest('[data-cart-remove]');
  if (!boton) return;
  boton.closest('[data-cart-item]').remove();
  actualizarCarrito();
  mostrarAviso('Curso eliminado del carrito.');
});

// Crear una tarjeta sencilla para los cursos recomendados.
function crearTarjeta(boton) {
  const curso = document.createElement('article');
  curso.className = 'tarjeta tarjeta-anadida';
  curso.dataset.cartItem = '';
  curso.dataset.cartPrice = boton.dataset.cartPrice;
  const nombre = document.createElement('h3');
  nombre.textContent = boton.dataset.title;
  const precio = document.createElement('strong');
  precio.className = 'precio';
  precio.textContent = formato(Number(boton.dataset.cartPrice));
  const eliminar = document.createElement('button');
  eliminar.type = 'button';
  eliminar.className = 'eliminar';
  eliminar.dataset.cartRemove = '';
  eliminar.textContent = 'Eliminar';
  eliminar.setAttribute('aria-label', 'Eliminar ' + boton.dataset.title);
  curso.append(nombre, precio, eliminar);
  return curso;
}

// Recuperar la selección conservando las tarjetas originales de Stitch.
lista.replaceChildren();
carritoDemo.forEach(titulo => {
  const original = tarjetasIniciales.find(curso => curso.querySelector('h3').textContent === titulo);
  const recomendado = recomendados.find(boton => boton.dataset.title === titulo);
  if (original) lista.append(original);
  else if (recomendado) lista.append(crearTarjeta(recomendado));
});

recomendados.forEach(boton => {
  boton.addEventListener('click', () => {
    if (carritoDemo.includes(boton.dataset.title)) return mostrarAviso('Este curso ya está en tu carrito.');
    lista.append(crearTarjeta(boton));
    actualizarCarrito();
    mostrarAviso('Curso añadido al carrito.');
  });
});

document.querySelector('[data-coupon-apply]').addEventListener('click', () => {
  descuentoActivo = document.querySelector('#coupon-input').value.trim().toUpperCase() === 'AULA10';
  actualizarCarrito();
  mostrarAviso(descuentoActivo ? 'Descuento de demostración aplicado.' : 'Código no válido. Prueba AULA10.');
});
// Ventana de confirmación de inscripción (sin pagos reales).
abrirPedido.addEventListener('click', () => {
  const resumen = document.querySelector('#cursos-pedido');
  resumen.replaceChildren();
  lista.querySelectorAll('[data-cart-item]').forEach(curso => {
    const item = document.createElement('li');
    item.textContent = curso.querySelector('h3').textContent + ' — ' + formato(Number(curso.dataset.cartPrice));
    resumen.append(item);
  });
  const detalleDescuento = document.querySelector('#descuento-confirmacion');
  detalleDescuento.hidden = !descuentoActivo;
  detalleDescuento.textContent = 'Descuento (10%): ' + document.querySelector('#descuento-pedido').textContent;
  document.querySelector('#total-pedido').textContent = document.querySelector('[data-cart-total]').textContent;
  dialogo.showModal();
});

document.querySelector('#cancelar-pedido').addEventListener('click', () => dialogo.close());

document.querySelector('#confirmar-pedido').addEventListener('click', () => {
  dialogo.close();
  lista.replaceChildren();
  descuentoActivo = false;
  document.querySelector('#coupon-input').value = '';
  actualizarCarrito();
  document.querySelector('a.enlace[href="cursos.html"]').focus();
  mostrarAviso('¡Inscripción simulada confirmada! No se ha realizado ningún cobro.');
});

actualizarCarrito();
