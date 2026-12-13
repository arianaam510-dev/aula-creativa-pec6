// Filtrar los cursos activos por disciplina.
const filtros = document.querySelectorAll('[data-course-filter]');
const cursos = document.querySelectorAll('.tarjeta-aula');

filtros.forEach(boton => {
  boton.addEventListener('click', () => {
    filtros.forEach(filtro => filtro.setAttribute('aria-pressed', String(filtro === boton)));
    cursos.forEach(curso => {
      curso.hidden = boton.dataset.courseFilter !== 'all' && curso.dataset.category !== boton.dataset.courseFilter;
    });
  });
});


// Abrir las ventanas del aula.
document.querySelectorAll('[data-dialogo]').forEach(boton => {
  boton.addEventListener('click', () => document.getElementById(boton.dataset.dialogo).showModal());
});

// Reto semanal: completar los tres pasos de la actividad.
const pasos = document.querySelectorAll('.pasos-reto input');
const terminar = document.querySelector('#terminar-reto');
const estadoReto = document.querySelector('#estado-reto');
const progresoReto = document.querySelector('#progreso-reto');
let retoTerminado = false;

function actualizarReto() {
  const completados = [...pasos].filter(paso => paso.checked).length;
  progresoReto.value = completados;
  estadoReto.textContent = `${completados} de 3 pasos completados`;
  terminar.disabled = completados !== 3 || retoTerminado;
}
pasos.forEach(paso => paso.addEventListener('change', actualizarReto));
terminar.addEventListener('click', () => {
  retoTerminado = true;
  pasos.forEach(paso => paso.disabled = true);
  terminar.disabled = true;
  estadoReto.textContent = '¡Actividad completada!';
  document.querySelector('#informe-reto').textContent = 'Reto de cómic completado.';
  document.querySelector('[data-dialogo="dialogo-reto"]').textContent = 'Actividad completada';
});

// Código de ejemplo: no se almacena ni protege datos reales.
const formularioPin = document.querySelector('#formulario-pin');
formularioPin.addEventListener('submit', evento => {
  evento.preventDefault();
  if (document.querySelector('#pin-familias').value !== '1234') {
    document.querySelector('#estado-pin').textContent = 'Usa el código de ejemplo 1234.';
    return;
  }
  formularioPin.reset();
  document.querySelector('#estado-pin').textContent = '';
  document.querySelector('#dialogo-familias').close();
  document.querySelector('#dialogo-reporte').showModal();
});

// Una actividad de práctica por taller, sin fingir que hay vídeos completos.
const lecciones = {
  acuarela: ['El secreto de la sal y el agua', 'Materiales: papel, acuarelas, pincel y sal.', ['Pinta una zona del papel con acuarela húmeda.', 'Espolvorea un poco de sal sobre la pintura.', 'Deja secar y observa las texturas.']],
  carton: ['Construye tu nave espacial', 'Materiales: cartón, papel, pegamento escolar y colores.', ['Dibuja la forma de tu nave.', 'Une piezas de cartón con ayuda de un adulto.', 'Decora tu nave con colores y ventanas.']],
  comic: ['Bocadillos y expresiones', 'Materiales: papel y lápices.', ['Dibuja un personaje con tres expresiones distintas.', 'Añade un bocadillo a cada dibujo.', 'Combina los dibujos para contar una historia.']]
};
document.querySelectorAll('[data-leccion]').forEach(boton => {
  boton.addEventListener('click', () => {
    const [titulo, materiales, instrucciones] = lecciones[boton.dataset.leccion];
    document.querySelector('#titulo-leccion').textContent = titulo;
    document.querySelector('#materiales-leccion').textContent = materiales;
    const lista = document.querySelector('#pasos-leccion');
    lista.replaceChildren();
    instrucciones.forEach(texto => {
      const li = document.createElement('li');
      li.textContent = texto;
      lista.append(li);
    });
    document.querySelector('#dialogo-leccion').showModal();
  });
});
