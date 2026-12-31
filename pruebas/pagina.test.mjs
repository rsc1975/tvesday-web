import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { before, test } from 'node:test';
import { construir } from '../construir.mjs';
import { LENGUAS } from '../src/textos/index.mjs';

const SITIO = 'https://ejemplo.test/tvesday';
const dist = new URL('../dist/', import.meta.url);
const leer = (f) => readFileSync(new URL(f, dist), 'utf8');
before(() => construir(`${SITIO}/`));

const paginas = ['index.html', ...Object.keys(LENGUAS).map((l) => `${l}/index.html`)];

test('los enlaces completos van por https, aunque GitHub dé la dirección con http', () => {
  assert.equal(construir('http://ejemplo.test/tvesday'), SITIO);
});
test('no queda ningún hueco sin rellenar', () => {
  // «{n}» sí: es lo que queda de programa, y lo pone pagina.js.
  for (const p of paginas) assert.doesNotMatch(leer(p), /undefined|\[object|\{(?!n\})\w+\}|\$\{/, p);
});
test('lo que enlaza cada página existe', () => {
  for (const p of paginas) {
    for (const [, ruta] of leer(p).matchAll(/(?:href|src|poster)="([^"#]+)"/g)) {
      if (ruta.startsWith('mailto:') || ruta.startsWith('https://dvlpr.tech/')) continue;
      const url = ruta.startsWith(SITIO) ? new URL(`.${ruta.slice(SITIO.length)}`, dist) : new URL(ruta, new URL(p, dist));
      assert.ok(url.href.startsWith(dist.href), `${p}: ${ruta} es de fuera`);
      assert.ok(existsSync(url.href.endsWith('/') ? new URL('index.html', url) : url), `${p}: ${ruta}`);
    }
  }
});
test('las fotos y las canciones que pide el pase existen', () => {
  const { pases } = JSON.parse(leer('es/index.html').match(/id="pases">(.*?)<\/script>/)[1]);
  for (const { fotos } of Object.values(pases)) for (const [f] of fotos) assert.ok(existsSync(new URL(`fotos/${f}.jpg`, dist)), f);
  for (const c of Object.keys(LENGUAS.es.canciones)) assert.ok(existsSync(new URL(`canciones/${c}.m4a`, dist)), c);
});
test('no carga nada de fuera: lo dice la propia página', () => {
  for (const f of ['estilo.css', 'pagina.js', 'pase.js', 'motor.js', 'entrada.js']) {
    assert.doesNotMatch(leer(f).replaceAll('http://www.w3.org/2000/svg', ''), /https?:\/\//, f);
  }
});
test('no se repite ningún id: los degradados del logotipo se quedarían sin color', () => {
  for (const p of paginas) {
    const ids = [...leer(p).matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id);
    assert.deepEqual(ids.filter((id, i) => ids.indexOf(id) !== i), [], p);
  }
});
test('cada idioma enlaza a los demás para los buscadores', () => {
  for (const l of Object.keys(LENGUAS)) {
    const html = leer(`${l}/index.html`);
    assert.match(html, new RegExp(`<html lang="${l}">`));
    assert.ok(html.includes(`<link rel="canonical" href="${SITIO}/${l}/">`));
    for (const otra of Object.keys(LENGUAS)) assert.ok(html.includes(`hreflang="${otra}" href="${SITIO}/${otra}/"`));
  }
});
test('los vídeos no pasan de 2,5 MB: van en la portada', () => {
  for (const v of ['mar', 'chimenea']) assert.ok(statSync(new URL(`video/${v}.mp4`, dist)).size < 2.5e6, v);
});
