const $ = (que, en = document) => en.querySelector(que);
const $$ = (que, en = document) => [...en.querySelectorAll(que)];
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Un botón de pausa que dice lo que va a hacer. Devuelve cómo ponerlo. */
function botonPausa(boton, alPulsar) {
  boton.hidden = false;
  boton.addEventListener('click', alPulsar);
  return (parado) => {
    boton.classList.toggle('parado', parado);
    boton.setAttribute('aria-label', parado ? boton.dataset.seguir : boton.dataset.pausar);
  };
}

// ─── La tele de la portada ───────────────────────────────────────────────────

const salon = $('.salon');
const cristal = $('.cristal');
const nieve = $('.nieve').getContext('2d');
let enMarcha = !quieto;
let aLaVista = true;
let zapeo = 0;

const puesta = () => $('.emision.puesta', cristal);
/** Solo se mueve lo que se ve: el vídeo del canal puesto, y con la tele en pantalla. */
function ponVideo() {
  for (const video of $$('video', cristal)) {
    if (video === puesta() && enMarcha && aLaVista) video.play().catch(() => {});
    else video.pause();
  }
  salon.classList.toggle('quieta', !enMarcha);
}
const decirPausa = botonPausa($('.pausa', cristal), () => {
  enMarcha = !enMarcha;
  decirPausa(!enMarcha);
  ponVideo();
});
decirPausa(!enMarcha);

/** Un cuarto de segundo sin señal, que es lo que tarda en llegar el otro canal. */
function sinSenal() {
  cancelAnimationFrame(zapeo);
  if (quieto) return;
  salon.classList.remove('zapeo');
  void salon.offsetWidth; // para que las antenas vuelvan a moverse
  salon.classList.add('zapeo');
  const { width, height } = nieve.canvas;
  const grano = nieve.createImageData(width, height);
  const empieza = performance.now();
  const pinta = (ahora) => {
    if (ahora - empieza > 260) {
      nieve.canvas.style.opacity = 0;
      return;
    }
    for (let i = 0; i < grano.data.length; i += 4) {
      grano.data.fill(Math.random() * 200, i, i + 3);
      grano.data[i + 3] = 255;
    }
    nieve.putImageData(grano, 0, 0);
    zapeo = requestAnimationFrame(pinta);
  };
  nieve.canvas.style.opacity = '';
  zapeo = requestAnimationFrame(pinta);
}

for (const boton of $$('.canal')) {
  boton.addEventListener('click', () => {
    if (boton.getAttribute('aria-pressed') === 'true') return;
    for (const b of $$('.canal')) b.setAttribute('aria-pressed', b === boton);
    for (const e of $$('.emision', cristal)) e.classList.toggle('puesta', e.dataset.emite === boton.dataset.canal);
    $('.mosca', cristal).replaceChildren($('.simbolo', boton).cloneNode(true));
    $('.arriba b').textContent = $('.cual b', boton).textContent;
    sinSenal();
    ponVideo();
  });
}
new IntersectionObserver(([e]) => {
  aLaVista = e.isIntersecting;
  ponVideo();
}).observe(cristal);

// ─── La guía, en hora ────────────────────────────────────────────────────────

const DURA = 50;
const escrita = new Intl.DateTimeFormat(document.documentElement.lang, { hour: 'numeric', minute: '2-digit' });
function enHora() {
  const ahora = new Date();
  const minuto = ahora.getHours() * 60 + ahora.getMinutes();
  const lleva = minuto % DURA;
  for (const nodo of $$('time[data-programa]')) {
    const a = minuto - lleva + nodo.dataset.programa * DURA;
    nodo.textContent = escrita.format(new Date(2026, 0, 1, 0, a));
  }
  $('.guia .avance').style.setProperty('--va', lleva / DURA);
  $('.canal[data-canal=coralia] .avance').style.setProperty('--va', lleva / DURA);
  const quedan = $('.quedan');
  quedan.textContent = quedan.dataset.texto.replace('{n}', DURA - lleva);
}
enHora();
setInterval(enHora, 20_000);

// ─── Las etiquetas ───────────────────────────────────────────────────────────

const filtros = $$('[data-etiqueta]');
for (const boton of filtros) {
  boton.addEventListener('click', () => {
    for (const b of filtros) b.setAttribute('aria-pressed', b === boton);
    for (const c of $$('[data-lleva]')) c.hidden = !c.dataset.lleva.split(' ').includes(boton.dataset.etiqueta);
  });
}

// ─── El pase: se carga al acercarse a él ─────────────────────────────────────

new IntersectionObserver(
  ([entrada], vigia) => {
    if (!entrada.isIntersecting) return;
    vigia.disconnect();
    import('./pase.js').then(({ monta }) => monta({ botonPausa, quieto }));
  },
  { rootMargin: '600px' },
).observe($('.lienzo'));

// ─── Lo demás ────────────────────────────────────────────────────────────────

const lenguas = $('.lenguas');
document.addEventListener('click', (e) => !lenguas.contains(e.target) && (lenguas.open = false));
lenguas.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  lenguas.open = false;
  $('summary', lenguas).focus();
});
