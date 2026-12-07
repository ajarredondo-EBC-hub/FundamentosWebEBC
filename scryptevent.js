const eventoBoton = document.getElementById('evento-boton');
const eventoTexto = document.getElementById('evento-texto');
const eventoImagen = document.getElementById('evento-imagen');

eventoBoton?.addEventListener('click', () => {
  if (eventoTexto) eventoTexto.textContent = 'evento realizado';
  if (eventoImagen) eventoImagen.src = 'media/pulque.jpg';
});