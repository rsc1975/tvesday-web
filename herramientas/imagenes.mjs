// Hace public/plantillas/*.jpg, las miniaturas de cada plantilla; public/compartir.png, la imagen que sale al mandar
// el enlace; e icono-180.png, la del iPhone.
//
//   node herramientas/imagenes.mjs
//
// Hace falta Chrome. Las miniaturas las pinta el motor de la app (public/motor.js), así que lo que se ve al elegir una
// es lo que sale. Hay que volver a hacerlas si cambia.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { logo } from '../src/pagina.mjs';

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const publico = fileURLToPath(new URL('../public/', import.meta.url));

/** Una foto del pase que enseña cada una, sin repetir la de al lado. */
const FOTO = {
  clasica: 'lago1', cine: 'sierra1', recuerdos: 'dunas1', dinamica: 'mar1', byn: 'lago2', sorpresa: 'noche1',
  navidad: 'nieve1', fiesta: 'mar2', boda: 'lavanda', super8: 'mar4', polaroid: 'mar2', galeria: 'sierra2',
};

const plantillas = `<!doctype html><script type="module">
  import { TEMPLATES, renderSwatches } from '/motor.js';
  const foto = ${JSON.stringify(FOTO)};
  try {
    for (const t of TEMPLATES) {
      let url;
      await renderSwatches('/fotos/' + foto[t.id] + '.jpg', [t], (_, u) => { url = u; }, new AbortController().signal);
      await fetch('/guarda/' + t.id, { method: 'POST', body: await (await fetch(url)).blob() });
    }
    await fetch('/fin', { method: 'POST' });
  } catch (e) { await fetch('/error', { method: 'POST', body: String(e.stack ?? e) }); }
</script>`;

const compartir = `<!doctype html><html lang="en"><meta charset="utf-8"><link rel="stylesheet" href="/estilo.css">
<style>
  body { --tinta: #fff; width: 1200px; height: 630px; overflow: hidden; background: #1e1f25; }
  .logo { position: absolute; left: 64px; top: 262px; width: 500px; }
  .salon { position: absolute; left: 616px; top: 82px; width: 520px; padding: 0; display: block; }
  .tele { width: 520px; }
</style>
${logo()}
<div class="salon"><div class="tele"><svg class="antenas" viewBox="0 0 100 46"><g><path d="M22 8 50 44"/><circle cx="22" cy="8" r="7"/></g><g><path d="M78 8 50 44"/><circle cx="78" cy="8" r="7"/></g></svg>
<div class="caja"><div class="cristal"><img class="emision puesta" src="/video/mar.jpg" style="animation:none"></div></div></div></div>`;
const icono = '<!doctype html><style>body{margin:0}img{display:block;width:180px}</style><img src="/icono.svg">';

const PAGINAS = { '/plantillas': plantillas, '/compartir': compartir, '/icono': icono };
const TIPOS = { css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml', woff2: 'font/woff2', jpg: 'image/jpeg' };
let acaba;
const servidor = createServer(async (req, res) => {
  if (req.method === 'POST') {
    const trozos = [];
    for await (const t of req) trozos.push(t);
    res.end();
    if (req.url === '/fin') return acaba.ok();
    if (req.url === '/error') return acaba.mal(new Error(Buffer.concat(trozos).toString()));
    const id = req.url.split('/').pop();
    return writeFileSync(join(publico, 'plantillas', `${id}.jpg`), Buffer.concat(trozos));
  }
  if (PAGINAS[req.url]) return res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(PAGINAS[req.url]);
  try {
    const cuerpo = await readFile(join(publico, req.url));
    res.writeHead(200, { 'content-type': TIPOS[req.url.split('.').pop()] ?? 'application/octet-stream' }).end(cuerpo);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((listo) => servidor.listen(0, '127.0.0.1', listo));

/** Abre una página en un Chrome sin ventana. Acaba cuando lo dice la página o, si hace una captura, al salir. */
function abre(ruta, opciones, hasta) {
  const perfil = mkdtempSync(join(tmpdir(), 'tvesday-web-'));
  const chrome = spawn(CHROME, [
    '--headless=new', '--hide-scrollbars', '--no-first-run', '--ignore-gpu-blocklist', '--force-device-scale-factor=1',
    `--user-data-dir=${perfil}`, ...opciones, `http://127.0.0.1:${servidor.address().port}/${ruta}`,
  ], { stdio: 'ignore' });
  const salida = new Promise((ok) => chrome.once('close', ok));
  const plazo = new Promise((_, mal) => setTimeout(() => mal(new Error(`${ruta}: Chrome no ha terminado`)), 45_000).unref());
  return Promise.race([hasta ?? salida, plazo]).finally(async () => {
    chrome.kill();
    await salida;
    rmSync(perfil, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    console.log(ruta);
  });
}
const captura = (ruta, ancho, alto, fichero) =>
  abre(ruta, ['--force-prefers-reduced-motion', `--window-size=${ancho},${alto}`, '--virtual-time-budget=4000', `--screenshot=${join(publico, fichero)}`]);
try {
  await Promise.all([
    abre('plantillas', [], new Promise((ok, mal) => { acaba = { ok, mal }; })),
    captura('compartir', 1200, 630, 'compartir.png'),
    captura('icono', 180, 180, 'icono-180.png'),
  ]);
} finally {
  servidor.close();
}
