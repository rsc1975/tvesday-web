import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { STOCK_SONGS, TEMPLATES } from '../public/motor.js';
import { FOTOS, PASE_DE } from '../src/pagina.mjs';
import { LENGUAS } from '../src/textos/index.mjs';

/** Todas las claves, con su camino: «canales.guia.titulo». */
const claves = (o, antes = '') =>
  Object.entries(o).flatMap(([k, v]) => (typeof v === 'object' ? claves(v, `${antes}${k}.`) : [`${antes}${k}`]));
const valores = (o) => Object.values(o).flatMap((v) => (typeof v === 'object' ? valores(v) : [v]));
const de = (o, camino) => camino.split('.').reduce((v, k) => v[k], o);

/** Como en la app y en su ficha (docs/fuentes-m3u.md): ni una lista, ni un buscador, ni un panel de verdad. */
const DELICADO = /iptv|torrent|github|netflix|movistar|\bdazn\b|gratis.{0,20}canal|free.{0,20}channel/i;

test('la portada manda a todos los idiomas que hay', () => {
  const entrada = readFileSync(new URL('../public/entrada.js', import.meta.url), 'utf8');
  const lenguas = entrada.match(/const lenguas = \[(.*)\]/)[1].match(/\w+/g);
  assert.deepEqual(lenguas.sort(), Object.keys(LENGUAS).sort());
});
test('cada plantilla de la app tiene su pase y su miniatura', () => {
  assert.deepEqual(Object.keys(PASE_DE), TEMPLATES.map((t) => t.id));
  for (const { id } of TEMPLATES) {
    assert.ok(FOTOS[PASE_DE[id]], id);
    assert.ok(existsSync(new URL(`../public/plantillas/${id}.jpg`, import.meta.url)), id);
  }
});

for (const [lengua, textos] of Object.entries(LENGUAS)) {
  test(`${lengua}: tiene los mismos textos que el español, y ninguno vacío`, () => {
    assert.deepEqual(claves(textos).sort(), claves(LENGUAS.es).sort());
    // Una foto puede ir sin pie.
    for (const c of claves(textos)) assert.ok(de(textos, c).trim() || c.includes('.pies.'), c);
  });
  test(`${lengua}: los huecos son los mismos`, () => {
    for (const c of claves(LENGUAS.es)) assert.deepEqual(de(textos, c).match(/\{\w+\}/g), de(LENGUAS.es, c).match(/\{\w+\}/g), c);
  });
  test(`${lengua}: hay nombre para cada plantilla y cada canción, y un pie por foto`, () => {
    assert.deepEqual(Object.keys(textos.plantillas), TEMPLATES.map((t) => t.id));
    assert.deepEqual(Object.keys(textos.canciones), STOCK_SONGS.map((s) => s.id));
    for (const [id, fotos] of Object.entries(FOTOS)) assert.equal(textos.pases[id].pies.length, fotos.length, id);
  });
  test(`${lengua}: TVesday va siempre escrito igual`, () => {
    for (const v of valores(textos)) assert.doesNotMatch(v, /Tvesday|tvesday|TVESDAY|TVEsday|Tuesday/);
  });
  test(`${lengua}: no nombra listas ni servicios de verdad, ni promete canales`, () => {
    for (const v of valores(textos)) assert.doesNotMatch(v, DELICADO);
  });
}
test('es: se dice «dispositivo», no «aparato»', () => {
  for (const v of valores(LENGUAS.es)) assert.doesNotMatch(v, /aparato/i);
});
