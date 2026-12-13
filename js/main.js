// Funciones compartidas: menú y mensajes de demostración.
const menu = document.querySelector('.menu-movil');
const nav = document.querySelector('#navegacion');
const aviso = document.querySelector('#aviso');
let temporizador;

function mostrarAviso(texto) {
  aviso.textContent = texto;
  clearTimeout(temporizador);
  temporizador = setTimeout(() => aviso.textContent = '', 5000);
}

function cerrarMenu() {
  nav.classList.remove('abierto');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Abrir navegación');
}

menu.addEventListener('click', () => {
  const abierto = nav.classList.toggle('abierto');
  menu.setAttribute('aria-expanded', String(abierto));
  menu.setAttribute('aria-label', abierto ? 'Cerrar navegación' : 'Abrir navegación');
});
nav.addEventListener('click', cerrarMenu);
document.addEventListener('keydown', evento => {
  if (evento.key === 'Escape' && nav.classList.contains('abierto')) {
    cerrarMenu();
    menu.focus();
  }
});

document.querySelectorAll('[data-demo]').forEach(boton => {
  boton.addEventListener('click', () => mostrarAviso(boton.dataset.demo));
});

// Guardar solo la selección de cursos de ejemplo, no datos personales.
const cursosIniciales = [
  'Laboratorio de Monstruos: Dibujo creativo desde cero',
  'Mundo Submarino con Manchas de Acuarela'
];
let carritoDemo = cursosIniciales.slice();
try {
  const guardado = JSON.parse(localStorage.getItem('aula-carrito'));
  if (Array.isArray(guardado)) carritoDemo = [...new Set(guardado.filter(t => typeof t === 'string'))];
} catch { /* Si el navegador no permite almacenamiento, la página sigue funcionando. */ }

function guardarCarrito(titulos) {
  carritoDemo = titulos;
  try { localStorage.setItem('aula-carrito', JSON.stringify(titulos)); } catch {}
  document.querySelectorAll('[data-cart-count]').forEach(el => el.textContent = titulos.length);
  document.querySelectorAll('.carrito-icono').forEach(el => el.setAttribute('aria-label', `Carrito de compras: ${titulos.length} cursos`));
}

guardarCarrito(carritoDemo);

// La ficha disponible permite añadir su curso antes de abrir el carrito.
document.querySelectorAll('[data-inscribir]').forEach(enlace => {
  enlace.addEventListener('click', () => {
    if (!carritoDemo.includes(cursosIniciales[0])) guardarCarrito([...carritoDemo, cursosIniciales[0]]);
  });
});
