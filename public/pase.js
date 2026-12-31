// El pase de la web: le da al motor de la app las fotos, la plantilla, el título y la canción que se elijan.
import { STOCK_SONGS, SlideshowEngine, SlideshowRenderer } from './motor.js';

const [ANCHO, ALTO] = [1440, 960];
const aqui = (ruta) => new URL(ruta, import.meta.url);
const pide = async (ruta) => {
  const res = await fetch(aqui(ruta));
  if (!res.ok) throw new Error(`${ruta}: ${res.status}`);
  return res.blob();
};

const foto = ([id, pie]) => ({
  id,
  width: ANCHO,
  height: ALTO,
  caption: { text: pie, date: '' },
  load: async (lado) => {
    const k = Math.min(1, lado / ANCHO);
    return createImageBitmap(await pide(`fotos/${id}.jpg`), {
      resizeWidth: Math.round(ANCHO * k), resizeHeight: Math.round(ALTO * k), resizeQuality: 'high',
    });
  },
});

export function monta({ botonPausa, quieto }) {
  const seccion = document.querySelector('.pase');
  const caja = seccion.querySelector('.lienzo');
  const rotulo = seccion.querySelector('.rotulo input');
  const { pases, de } = JSON.parse(document.getElementById('pases').textContent);
  const falla = () => {
    caja.classList.remove('en-marcha');
    caja.querySelector('.pausa').hidden = true;
    caja.querySelector('.sin-webgl').hidden = false;
  };
  if (!SlideshowRenderer.isSupported()) return falla();

  let quiere = !quieto;
  let aLaVista = true;
  let decirPausa = () => {};
  let motor;
  try {
    motor = new SlideshowEngine(caja.querySelector('canvas'), {
      maxDpr: 2,
      maxCanvasSide: 1440,
      // Si el sistema corta la canción, el motor se para solo: el botón tiene que decirlo.
      onState: ({ playing, waiting }) => {
        if (!waiting) caja.classList.add('en-marcha');
        if (aLaVista) decirPausa(!playing);
      },
      onError: falla,
    });
  } catch {
    return falla();
  }

  /** El título que ha escrito quien mira. Mientras no toque nada, cada pase lleva el suyo. */
  let suyo = null;
  const elegida = (nombre) => seccion.querySelector(`input[name=${nombre}]:checked`).value;
  const pon = () => {
    const pase = pases[de[elegida('plantilla')]];
    if (suyo === null) rotulo.value = pase.titulo;
    motor.setShow(pase.fotos.map(foto), {
      templateId: elegida('plantilla'), pace: 'normal', fit: 'template', shuffle: false,
      title: suyo ?? pase.titulo, subtitle: suyo === null ? pase.fecha : '', showTitle: true,
    }, 7);
  };
  const mueve = () => (quiere && aLaVista ? motor.play() : motor.pause());

  decirPausa = botonPausa(caja.querySelector('.pausa'), () => {
    quiere = caja.querySelector('.pausa').classList.contains('parado');
    mueve();
  });
  pon();
  mueve();
  decirPausa(!quiere);

  for (const radio of seccion.querySelectorAll('input[name=plantilla]')) radio.addEventListener('change', pon);
  for (const radio of seccion.querySelectorAll('input[name=cancion]')) {
    radio.addEventListener('change', () => {
      const cancion = STOCK_SONGS.find((s) => s.id === radio.value);
      motor.setSong(cancion ? { id: cancion.id, ms: cancion.ms, load: () => pide(`canciones/${cancion.id}.m4a`) } : null);
      // Quien pide música quiere oírla, aunque lo tuviera parado.
      if (cancion) {
        quiere = true;
        mueve();
      }
    });
  }
  // Vuelve al título al dejar de escribir: a cada letra sería un parpadeo.
  let espera = 0;
  rotulo.addEventListener('input', () => {
    suyo = rotulo.value;
    clearTimeout(espera);
    espera = setTimeout(() => {
      pon();
      // Quien lo escribe quiere verlo, aunque lo tuviera parado.
      quiere = true;
      mueve();
    }, 350);
  });
  rotulo.addEventListener('keydown', (e) => e.key === 'Enter' && rotulo.blur());

  new IntersectionObserver(([e]) => {
    aLaVista = e.isIntersecting;
    mueve();
  }).observe(caja);
}
