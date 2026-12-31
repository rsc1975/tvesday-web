// Saca de la app el motor de los pases y lo deja en public/motor.js, para que la web enseñe el de verdad.
//
//   bun herramientas/motor.mjs /ruta/a/tvesday
//
// Hace falta Bun, que es con lo que se junta en un fichero. Se vuelve a hacer si en la app cambian las plantillas,
// las transiciones o los títulos (app/src/nucleo/shared/slideshow/), y después, herramientas/imagenes.mjs.
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const app = resolve(process.argv[2] ?? '../tvesday', 'app/src');
const pase = `${app}/nucleo/shared/slideshow`;
const ENTRADA = 'entrada-del-motor';

const hecho = await Bun.build({
  entrypoints: [ENTRADA],
  target: 'browser',
  format: 'esm',
  minify: true,
  plugins: [{
    name: 'de-la-app',
    setup(b) {
      b.onResolve({ filter: /^entrada-del-motor$/ }, () => ({ path: ENTRADA, namespace: 'web' }));
      // Los nombres de las plantillas están en los textos de la web: aquí no hacen falta los de toda la app.
      b.onResolve({ filter: /^@\/base\/idioma$/ }, () => ({ path: 'idioma', namespace: 'web' }));
      b.onResolve({ filter: /^@\// }, ({ path }) => { throw new Error(`El motor ha empezado a usar ${path}: mira si cabe en la web`); });
      b.onLoad({ filter: /.*/, namespace: 'web' }, ({ path }) => ({
        loader: 'ts',
        resolveDir: pase,
        contents: path === 'idioma'
          ? 'export const tx = (t) => t; export const mayusculas = (t) => t.toLocaleUpperCase(document.documentElement.lang);'
          : `export { SlideshowEngine } from '${pase}/engine';
             export { SlideshowRenderer } from '${pase}/renderer';
             export { renderSwatches } from '${pase}/swatches';
             export { TEMPLATES } from '${pase}/templates';
             export { STOCK_SONGS } from '${pase}/stock-songs';`,
      }));
    },
  }],
});
if (!hecho.success) throw new AggregateError(hecho.logs, 'No se ha podido juntar el motor');
const aviso = '// El motor de los pases de TVesday, tal cual va en la app. Lo hace herramientas/motor.mjs: no se edita a mano.\n';
const texto = aviso + (await hecho.outputs[0].text());
await Bun.write(fileURLToPath(new URL('../public/motor.js', import.meta.url)), texto);
console.log(`motor.js: ${Math.round(texto.length / 1024)} KB`);
