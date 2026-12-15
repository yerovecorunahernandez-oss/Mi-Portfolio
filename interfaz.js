const pagina = document.documentElement;
const temas = document.querySelectorAll('[data-color]');
const botonMenu = document.querySelector('.abrir');
const menu = document.querySelector('nav');
const enlaces = [...menu.querySelectorAll('a')];
const secciones = enlaces.map(enlace => document.querySelector(enlace.hash));

function aplicarTema(tema) {
  pagina.dataset.tema = tema;
  temas.forEach(boton => boton.setAttribute('aria-pressed', boton.dataset.color === tema));
}

aplicarTema(pagina.dataset.tema);
temas.forEach(boton => boton.addEventListener('click', () => {
  aplicarTema(boton.dataset.color);
  try {
    localStorage.setItem('yc-tema', pagina.dataset.tema);
  } catch {
    // Si el navegador bloquea el almacenamiento, el cambio sigue activo en esta página.
  }
}));

function mostrarMenu(abierto) {
  menu.classList.toggle('visible', abierto);
  botonMenu.setAttribute('aria-expanded', abierto);
}

botonMenu.addEventListener('click', () => mostrarMenu(!menu.classList.contains('visible')));
document.addEventListener('click', evento => {
  if (!botonMenu.contains(evento.target)) mostrarMenu(false);
});
document.addEventListener('keydown', evento => {
  if (evento.key === 'Escape' && menu.classList.contains('visible')) {
    mostrarMenu(false);
    botonMenu.focus();
  }
});
document.addEventListener('focusin', evento => {
  if (!evento.target.closest('header')) mostrarMenu(false);
});
matchMedia('(max-width: 900px)').addEventListener('change', () => mostrarMenu(false));

function destacarSeccion() {
  const final = window.scrollY + window.innerHeight >= pagina.scrollHeight - 3;
  let actual = 0;
  secciones.forEach((seccion, i) => {
    if (seccion.getBoundingClientRect().top <= window.innerHeight * .3) actual = i;
  });
  if (final) actual = enlaces.length - 1;
  enlaces.forEach((enlace, i) => {
    if (actual === i) enlace.setAttribute('aria-current', 'location');
    else enlace.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', destacarSeccion, {passive: true});
window.addEventListener('resize', destacarSeccion);
destacarSeccion();
