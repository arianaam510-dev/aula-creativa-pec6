// Selección de perfil, contador y validación del formulario.
const perfiles = document.querySelectorAll('.perfiles button');
perfiles.forEach(boton => {
  boton.addEventListener('click', () => {
    perfiles.forEach(perfil => perfil.setAttribute('aria-pressed', String(perfil === boton)));
  });
});

const mensaje = document.querySelector('#message-content');
const contador = document.querySelector('#char-counter');
mensaje.addEventListener('input', () => {
  contador.textContent = `${mensaje.value.length} / 500 caracteres`;
});

document.querySelector('#contact-form').addEventListener('submit', evento => {
  evento.preventDefault();
  mostrarAviso('Formulario de demostración: no se han enviado ni guardado datos.');
});
