// Cada apartado es una página dentro de la misma web. La dirección (#/github, #/proyectos/fitclub...)
// dice cuál se ve, así que funcionan el botón Atrás y los enlaces directos.
const $ = (id) => document.getElementById(id);
const paginas = [...document.querySelectorAll('[data-pagina]')];
const enlaces = [...document.querySelectorAll('.menu a')];
const nombreBase = document.title;
document.documentElement.classList.add('con-js');

$('lista').append(...REPOSITORIOS.map((r) => {
  const li = document.createElement('li');
  const a = document.createElement('a');
  a.href = `#/github/${r.n}`;
  const nombre = document.createElement('b');
  nombre.textContent = r.n;
  const lenguaje = document.createElement('span');
  lenguaje.textContent = r.l;
  a.append(nombre, lenguaje);
  li.append(a);
  return li;
}));

function pintarRepositorio(repo) {
  $('repo-nombre').textContent = repo.n;
  $('repo-meta').textContent = `${repo.l}, ${repo.f.toLowerCase()}`;
  $('repo-texto').textContent = repo.d;
  $('repo-archivo').textContent = repo.a;
  $('repo-codigo').textContent = repo.c;
  $('repo-enlace').href = `https://github.com/marcosagudo/${repo.n}`;
  $('repo-pagina').hidden = !repo.p;
  if (repo.p) $('repo-pagina').href = repo.p;
  document.querySelectorAll('.lista a').forEach((a) => {
    if (a.getAttribute('href') === `#/github/${repo.n}`) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
}

function pintar() {
  const ruta = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
  const [apartado, elemento] = ruta.split('/');
  let clave = ruta;
  if (apartado === 'github') {
    const repo = REPOSITORIOS.find((r) => r.n === elemento);
    clave = 'github';
    document.body.classList.toggle('eligiendo', !repo);
    pintarRepositorio(repo || REPOSITORIOS[0]);
  }
  const pagina = paginas.find((p) => p.dataset.pagina === clave);
  paginas.forEach((p) => p.classList.toggle('abierta', p === pagina));
  document.body.dataset.vista = pagina ? apartado : 'inicio';
  enlaces.forEach((a) => {
    if (pagina && a.dataset.ir === apartado) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  document.title = pagina ? `${pagina.querySelector('h2').textContent} | Marcos Agudo` : nombreBase;
}

let anterior = location.hash;
window.addEventListener('hashchange', () => {
  if (location.hash === '#contenido') { history.replaceState(null, '', anterior || '#/'); $('contenido').focus(); return; }
  const mismoVisor = anterior.startsWith('#/github') && location.hash.startsWith('#/github') && innerWidth > 860;
  anterior = location.hash;
  pintar();
  if (mismoVisor) return;
  window.scrollTo({ top: 0, behavior: 'instant' });
  $('contenido').focus({ preventScroll: true });
});
pintar();

// En el inicio, la vista previa sigue a la opción del menú que se señala.
$('previa-codigo').textContent = REPOSITORIOS.find((r) => r.n === 'concurrency').c;
function previsualizar(enlace) {
  document.querySelectorAll('[data-previa]').forEach((d) => d.classList.toggle('ve', d.dataset.previa === enlace.dataset.ir));
  enlaces.forEach((a) => a.classList.toggle('activo', a === enlace));
}
enlaces.forEach((a) => ['mouseenter', 'focus'].forEach((ev) => a.addEventListener(ev, () => previsualizar(a))));
previsualizar(enlaces[0]);

// Cambia la captura de FitClub.
const captura = document.getElementById('captura');
const textos = {
  clases: 'Pantalla de clases de FitClub: una tabla con la fecha, el profesor y una barra con las plazas ocupadas de cada clase.',
  socios: 'Pantalla de socios de FitClub: una tabla con nombre, correo y teléfono, y un buscador.',
};
const botones = document.querySelectorAll('.vistas button');
botones.forEach((boton) => boton.addEventListener('click', () => {
  captura.src = `img/${boton.dataset.vista}.webp`;
  captura.alt = textos[boton.dataset.vista];
  botones.forEach((b) => b.setAttribute('aria-pressed', String(b === boton)));
}));

// Recorre los pasos de una reserva. El valor del caso es el paso donde se para (0: llega al final).
const pasos = [...document.querySelectorAll('#pasos li')];
const resultado = document.getElementById('resultado');
const mensajes = [
  'Reserva guardada.',
  'No se puede reservar una clase que ya ha pasado.',
  'El socio ya tiene esta clase reservada.',
  'La clase está llena, no quedan plazas.',
];
function mostrar(parada) {
  pasos.forEach((li, i) => {
    const n = i + 1;
    li.className = !parada || n < parada ? 'pasa' : n === parada ? 'para' : 'no';
  });
  resultado.textContent = mensajes[parada];
}
document.querySelectorAll('input[name=caso]').forEach((radio) => {
  radio.addEventListener('change', () => mostrar(Number(radio.value)));
  if (radio.checked) mostrar(Number(radio.value));
});
