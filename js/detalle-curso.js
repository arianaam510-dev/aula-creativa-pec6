// Abrir y cerrar la clase de muestra sin dependencias externas.
const clase = document.querySelector('#clase-muestra');
const videoClase = clase.querySelector('video');
document.querySelectorAll('[data-abrir-clase]').forEach(boton => {
  boton.addEventListener('click', () => {
    clase.showModal();
    videoClase.play().catch(() => {}); // Los controles permiten iniciar el vídeo manualmente.
  });
});
document.querySelector('#cerrar-clase').addEventListener('click', () => clase.close());
clase.addEventListener('close', () => videoClase.pause());
