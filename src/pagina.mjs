import { readFileSync } from 'node:fs';
import { LENGUAS } from './textos/index.mjs';

export const POLITICA = 'https://dvlpr.tech/tvesday/privacy/';
const CORREO = 'apps@dvlpr.tech';

const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** `branding/logo-claro.svg` de la app. La tinta la pone el estilo, para que cambie con el tema. */
const DIBUJO = readFileSync(new URL('./logo.svg', import.meta.url), 'utf8').trim();
/** `id` separa los degradados de cada copia: si se repiten y una no se ve, la otra se queda sin color. */
export const logo = (id = 'a') =>
  DIBUJO.replaceAll('"rojo"', `"rojo-${id}"`).replaceAll('#rojo', `#rojo-${id}`).replaceAll('"corte"', `"corte-${id}"`).replaceAll('#corte', `#corte-${id}`);

/** Los de `store/montaje/muestras.mjs` de la app: formas sueltas, que no recuerden a ningún canal de verdad. */
const CANALES = {
  coralia: ['#0fa3b1', '<path d="M10 58q10-12 20 0t20 0 20 0 20 0M10 42q10-12 20 0t20 0 20 0 20 0" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>'],
  candil: ['#b45309', '<path d="M50 16c14 16 20 26 20 37a20 20 0 0 1-40 0c0-11 6-21 20-37z" fill="#fff"/>'],
  astrolabia: ['#1e3a8a', '<circle cx="50" cy="50" r="27" fill="none" stroke="#fff" stroke-width="6"/><circle cx="50" cy="50" r="7" fill="#fff"/><circle cx="74" cy="30" r="7" fill="#fff"/>'],
  cumbrea: ['#4d7c0f', '<path d="M12 70 38 28l14 22 9-13 27 33z" fill="#fff"/>'],
  vinilia: ['#be185d', '<circle cx="50" cy="50" r="33" fill="#fff"/><circle cx="50" cy="50" r="12" fill="#be185d"/><circle cx="50" cy="50" r="4" fill="#fff"/>'],
  perejil: ['#15803d', '<path d="M50 82V46" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="30" r="14" fill="#fff"/><circle cx="32" cy="44" r="13" fill="#fff"/><circle cx="68" cy="44" r="13" fill="#fff"/>'],
};
const NOMBRES = { coralia: 'Coralia', candil: 'Candil', astrolabia: 'Astrolabia', cumbrea: 'Cumbrea', vinilia: 'Vinilia', perejil: 'Perejil' };
/** Lo que emite cada uno en la portada. Los dos vídeos son los de ejemplo de la app. */
const EMITE = { coralia: { video: 'mar' }, candil: { video: 'chimenea' }, astrolabia: { foto: 'noche1' }, cumbrea: { foto: 'sierra2' } };
/** Quién lleva cada etiqueta. */
const ETIQUETADOS = {
  favoritos: ['coralia', 'candil', 'astrolabia', 'cumbrea', 'vinilia', 'perejil'],
  dormir: ['coralia', 'candil', 'astrolabia'],
  domingos: ['vinilia', 'perejil', 'cumbrea'],
};

/** Las fotos de cada pase, y qué plantilla enseña cuál. Sale todo de `store/montaje/contenido.mjs`, que se lo inventa. */
export const FOTOS = {
  verano: ['mar2', 'mar1', 'dunas1', 'lavanda', 'mar4', 'noche1'],
  montana: ['lago1', 'sierra1', 'lago2', 'sierra2', 'noche2'],
  navidad: ['nieve1', 'nieve2', 'nieve3'],
};
export const PASE_DE = {
  clasica: 'montana', cine: 'montana', recuerdos: 'verano', dinamica: 'verano', byn: 'montana', sorpresa: 'verano',
  navidad: 'navidad', fiesta: 'verano', boda: 'verano', super8: 'verano', polaroid: 'verano', galeria: 'montana',
};
export const PLANTILLA = 'polaroid';

const ESTRELLA = '<svg class="estrella" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m12 2.6 2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.6l-5.9 3.2 1.2-6.6L2.5 9.6l6.6-.9z"/></svg>';
const PAUSA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="de-pausa" fill="currentColor" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/><path class="de-seguir" fill="currentColor" d="M8 4.8v14.4L19.5 12z"/></svg>';
const TELE = '<svg viewBox="28 20 52 66" aria-hidden="true"><path d="M41 24.5 54 44 67 24.5" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="29" y="42" width="50" height="38" rx="10" fill="#e8202c"/><rect x="36" y="49" width="36" height="24" rx="5" fill="#16161a"/></svg>';

const simbolo = (id) => `<svg class="simbolo" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="24" fill="${CANALES[id][0]}"/>${CANALES[id][1]}</svg>`;

/** `raiz` es cómo se llega desde esta página a la raíz de la web; `sitio`, la dirección completa. */
export function pagina(lengua, { sitio, raiz, entrada = false }) {
  const t = LENGUAS[lengua];
  const politica = `${POLITICA}#${lengua}`;
  const botonPausa = ({ pausar, seguir }) =>
    `<button class="pausa" type="button" data-pausar="${esc(pausar)}" data-seguir="${esc(seguir)}" aria-label="${esc(pausar)}" hidden>${PAUSA}</button>`;
  /** Una hora de la guía: `pagina.js` la pone en hora. Sin él, las nueve de la noche. */
  const hora = (n) => `<time data-programa="${n}">${['21:00', '21:50', '22:40'][n]}</time>`;
  const cae = t.canales.aviso.replace('{caida}', t.canales.listas[0]).replace('{otra}', t.canales.listas[1]);
  const pases = Object.fromEntries(Object.entries(FOTOS).map(([id, fotos]) => [id, {
    titulo: t.pases[id].titulo, fecha: t.pases[id].fecha, fotos: fotos.map((f, i) => [f, t.pases[id].pies[i]]),
  }]));

  return `<!doctype html>
<html lang="${lengua}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'self' 'unsafe-inline'; media-src 'self' blob:; base-uri 'none'; form-action 'none'">
${entrada ? `<script src="${raiz}entrada.js"></script>\n` : ''}<title>${esc(t.titulo)}</title>
<meta name="description" content="${esc(t.descripcion)}">
<link rel="canonical" href="${sitio}/${lengua}/">
${Object.keys(LENGUAS).map((l) => `<link rel="alternate" hreflang="${l}" href="${sitio}/${l}/">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${sitio}/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="TVesday">
<meta property="og:title" content="${esc(t.titulo)}">
<meta property="og:description" content="${esc(t.descripcion)}">
<meta property="og:url" content="${sitio}/${lengua}/">
<meta property="og:image" content="${sitio}/compartir.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#dcdfe6">
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#1e1f25">
<link rel="icon" href="${raiz}icono.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${raiz}icono-180.png">
<link rel="preload" href="${raiz}fuentes/roboto.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${raiz}estilo.css">
<script type="module" src="${raiz}pagina.js"></script>
</head>
<body>
<a class="saltar" href="#contenido">${esc(t.saltar)}</a>
<header class="cabecera"><div class="ancho">
${logo('cabecera')}
<details class="lenguas">
<summary aria-label="${esc(t.idioma)}: ${t.nombre}">${t.nombre}</summary>
<ul>
${Object.entries(LENGUAS).map(([l, { nombre }]) => `<li><a href="${raiz}${l}/" lang="${l}" hreflang="${l}"${l === lengua ? ' aria-current="page"' : ''}>${nombre}</a></li>`).join('\n')}
</ul>
</details>
</div></header>
<main id="contenido">
<div class="inicio">
<div class="ancho">
<div class="lema">
<h1>${esc(t.lema)}</h1>
<p>${esc(t.entrada)}</p>
<p><strong class="pronto">${esc(t.pronto)}</strong></p>
<p class="menor">${esc(t.requisitos)}</p>
</div>
<div class="salon">
<div class="tele">
<svg class="antenas" viewBox="0 0 100 46" aria-hidden="true"><g><path d="M22 8 50 44" /><circle cx="22" cy="8" r="7"/></g><g><path d="M78 8 50 44"/><circle cx="78" cy="8" r="7"/></g></svg>
<div class="caja">
<div class="cristal">
${Object.entries(EMITE).map(([id, { video, foto }], i) => {
    const clase = `class="emision${i ? '' : ' puesta'}" data-emite="${id}"`;
    return video
      ? `<video ${clase} src="${raiz}video/${video}.mp4" poster="${raiz}video/${video}.jpg" width="960" height="540" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>`
      : `<img ${clase} src="${raiz}fotos/${foto}.jpg" width="1440" height="960" alt="" loading="lazy">`;
  }).join('\n')}
<canvas class="nieve" width="96" height="54" aria-hidden="true"></canvas>
<span class="mosca" aria-hidden="true">${simbolo('coralia')}</span>
${botonPausa(t.mando)}
</div>
</div>
</div>
<div class="movil">
<div class="arriba"><p><span>${esc(t.mando.en)}</span><b aria-live="polite">Coralia</b></p></div>
<p class="carpeta">${ESTRELLA} ${esc(t.mando.favoritos)}</p>
<ul aria-label="${esc(t.mando.canales)}">
${Object.keys(EMITE).map((id, i) => `<li><button type="button" class="canal" data-canal="${id}" aria-pressed="${!i}">${simbolo(id)}<span class="cual"><b>${NOMBRES[id]}</b><span>${esc(t.programas[id][0])}</span><i class="avance" style="--va:${[0.22, 0.67, 0.77, 0.41][i]}"></i></span>${ESTRELLA}</button></li>`).join('\n')}
</ul>
</div>
</div>
</div>
<div class="ancho"><div class="balda"></div>
<p class="menor bajo-la-balda">${esc(t.mando.ayuda)}</p></div>
</div>

<section class="pase" aria-labelledby="pase">
<div class="ancho">
<div class="pase-texto">
<h2 id="pase">${esc(t.pase.titulo)}</h2>
<p>${esc(t.pase.texto)}</p>
</div>
<div class="pantalla">
<div class="lienzo"><img src="${raiz}fotos/${FOTOS[PASE_DE[PLANTILLA]][0]}.jpg" width="1440" height="960" alt="" loading="lazy"><canvas role="img" aria-label="${esc(t.pase.lienzo)}"></canvas>${botonPausa(t.pase)}<p class="sin-webgl" hidden>${esc(t.pase.sinWebgl)}</p></div>
</div>
<fieldset class="plantillas">
<legend>${esc(t.pase.plantilla)}</legend>
${Object.entries(t.plantillas).map(([id, nombre]) => `<label><input type="radio" name="plantilla" value="${id}"${id === PLANTILLA ? ' checked' : ''}><img src="${raiz}plantillas/${id}.jpg" width="384" height="216" alt="" loading="lazy"><span>${esc(nombre)}</span></label>`).join('\n')}
</fieldset>
<div class="ajustes">
<label class="rotulo"><span>${esc(t.pase.rotulo)}</span><input type="text" maxlength="60" value="${esc(t.pases[PASE_DE[PLANTILLA]].titulo)}" autocomplete="off" enterkeyhint="done"></label>
<fieldset class="canciones">
<legend>${esc(t.pase.cancion)}</legend>
<label><input type="radio" name="cancion" value="" checked><span>${esc(t.pase.silencio)}</span></label>
${Object.entries(t.canciones).map(([id, nombre]) => `<label><input type="radio" name="cancion" value="${id}"><span>${esc(nombre)}</span></label>`).join('\n')}
</fieldset>
</div>
<ul class="detalles">
${Object.values(t.detalles).map((d) => `<li><h3>${esc(d.titulo)}</h3><p>${esc(d.texto)}</p></li>`).join('\n')}
</ul>
</div>
<script type="application/json" id="pases">${JSON.stringify({ pases, de: PASE_DE }).replaceAll('<', '\\u003c')}</script>
</section>

<section class="ancho dos" aria-labelledby="dos">
<h2 id="dos">${esc(t.tele.titulo)}</h2>
<div class="maneras">
<div>
<div class="escena" aria-hidden="true"><div class="hoja"><b>${esc(t.tele.ver)}</b><span class="elegida">${TELE}${esc(t.tele.salon)}</span><span>${TELE}${esc(t.tele.cuarto)}</span></div></div>
<h3>${esc(t.tele.desdeMovil.titulo)}</h3>
<p>${esc(t.tele.desdeMovil.texto)}</p>
</div>
<div>
<div class="escena" aria-hidden="true"><div class="menu-tele"><b>${esc(t.tele.dispositivos)}</b><p><img src="${raiz}icono.svg" width="40" height="40" alt="" loading="lazy">TVesday</p><div>
${['mar2', 'lago1', 'nieve1'].map((f, i) => `<span${i ? '' : ' class="elegida"'}><img src="${raiz}fotos/${f}.jpg" width="1440" height="960" alt="" loading="lazy">${esc(Object.values(t.pases)[i].titulo)}</span>`).join('')}
</div></div></div>
<h3>${esc(t.tele.desdeTele.titulo)}</h3>
<p>${esc(t.tele.desdeTele.texto)}</p>
</div>
</div>
<p class="menor nota">${esc(t.tele.nota)}</p>
</section>

<section class="ancho canales" aria-labelledby="canales">
<h2 id="canales">${esc(t.canales.titulo)}</h2>
<ul class="rejilla">
<li>
<div class="escena" aria-hidden="true"><div class="guia">
<p><span class="ahora">${esc(t.canales.ahora)}</span><span>${hora(0)} – ${hora(1)}</span><span class="quedan" data-texto="${esc(t.canales.quedan)}">${esc(t.canales.quedan.replace('{n}', '39'))}</span></p>
<b>${esc(t.programas.coralia[0])}</b>
<i class="avance" style="--va:0.22"></i>
<p>${hora(1)}<span>${esc(t.programas.coralia[1])}</span></p>
<p>${hora(2)}<span>${esc(t.programas.coralia[2])}</span></p>
</div></div>
<h3>${esc(t.canales.guia.titulo)}</h3>
<p>${esc(t.canales.guia.texto)}</p>
</li>
<li>
<div class="escena"><div class="etiquetas">
<div class="filtros" role="group" aria-label="${esc(t.canales.etiquetas.titulo)}">
<button type="button" data-etiqueta="favoritos" aria-pressed="true">${ESTRELLA} ${esc(t.mando.favoritos)}</button>
<button type="button" data-etiqueta="dormir" aria-pressed="false">${esc(t.canales.dormir)}</button>
<button type="button" data-etiqueta="domingos" aria-pressed="false">${esc(t.canales.domingos)}</button>
</div>
<ul>
${ETIQUETADOS.favoritos.map((id) => `<li data-lleva="${Object.keys(ETIQUETADOS).filter((e) => ETIQUETADOS[e].includes(id)).join(' ')}">${simbolo(id)}<span>${NOMBRES[id]}</span></li>`).join('\n')}
</ul>
</div></div>
<h3>${esc(t.canales.etiquetas.titulo)}</h3>
<p>${esc(t.canales.etiquetas.texto)}</p>
</li>
<li>
<div class="escena" aria-hidden="true"><div class="caida"><div class="imagen"><img src="${raiz}fotos/sierra2.jpg" width="1440" height="960" alt="" loading="lazy"><span class="mosca">${simbolo('cumbrea')}</span><p>${esc(cae)}</p></div></div></div>
<h3>${esc(t.canales.caida.titulo)}</h3>
<p>${esc(t.canales.caida.texto)}</p>
</li>
<li>
<div class="escena" aria-hidden="true"><div class="otra-app"><b>${esc(t.canales.compra)}</b>${t.canales.cosas.map((c, i) => `<p${i < 2 ? ' class="hecho"' : ''}><i></i>${esc(c)}</p>`).join('')}<img src="${raiz}video/chimenea.jpg" width="960" height="540" alt="" loading="lazy"></div></div>
<h3>${esc(t.canales.ventana.titulo)}</h3>
<p>${esc(t.canales.ventana.texto)}</p>
</li>
</ul>
</section>

<div class="claro-y-llano">
<div class="ancho">
<section aria-labelledby="sin-canales">
<h2 id="sin-canales">${esc(t.sinCanales.titulo)}</h2>
<p>${esc(t.sinCanales.texto)}</p>
<p>${esc(t.sinCanales.ejemplos)}</p>
</section>
<section aria-labelledby="privacidad">
<h2 id="privacidad">${esc(t.privacidad.titulo)}</h2>
<p>${esc(t.privacidad.texto)}</p>
<p><a href="${politica}">${esc(t.privacidad.enlace)}</a></p>
</section>
</div>
</div>
</main>

<footer class="ancho pie">
<div>
${logo('pie')}
<p><strong class="pronto">${esc(t.pronto)}</strong></p>
</div>
<nav><a href="${politica}">${esc(t.pie.politica)}</a> <a href="mailto:${CORREO}">${esc(t.pie.contacto)}</a></nav>
<p class="menor">${esc(t.pie.listas)}</p>
<p class="menor">${esc(t.pie.marcas)}</p>
</footer>
</body>
</html>
`;
}

/** La de «no está». No se sabe el idioma, así que no dice nada que haya que traducir. */
export const noEsta = (sitio) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>404 · TVesday</title>
<link rel="icon" href="${sitio}/icono.svg" type="image/svg+xml">
<link rel="stylesheet" href="${sitio}/estilo.css">
</head>
<body class="no-esta">
<a href="${sitio}/">${logo()}</a>
<h1>404</h1>
</body>
</html>
`;
