// Para verla mientras se cambia: node servir.mjs, y http://localhost:4174. Se vuelve a montar en cada visita.
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = fileURLToPath(new URL('.', import.meta.url));
const PUERTO = Number(process.env.PORT) || 4174;
const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.m4a': 'audio/mp4', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml',
};
createServer(async (req, res) => {
  try {
    let ruta = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (ruta.endsWith('/')) {
      // En otro proceso, para que coja los cambios de los textos y de la página.
      execFileSync(process.execPath, ['construir.mjs'], { cwd: AQUI, env: { ...process.env, SITIO: `http://localhost:${PUERTO}` } });
      ruta += 'index.html';
    }
    const cuerpo = await readFile(join(AQUI, 'dist', ruta));
    const cabeceras = { 'content-type': TIPOS[extname(ruta)] ?? 'application/octet-stream', 'cache-control': 'no-store', 'accept-ranges': 'bytes' };
    // Sin darlos por trozos, el navegador no puede volver al principio de un vídeo.
    const trozo = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? '');
    if (trozo) {
      const [de, a] = [Number(trozo[1]), Math.min(Number(trozo[2] || Infinity), cuerpo.length - 1)];
      res.writeHead(206, { ...cabeceras, 'content-range': `bytes ${de}-${a}/${cuerpo.length}` });
      return res.end(cuerpo.subarray(de, a + 1));
    }
    res.writeHead(200, cabeceras);
    res.end(cuerpo);
  } catch (e) {
    res.writeHead(e.code === 'ENOENT' ? 404 : 500, { 'content-type': 'text/plain; charset=utf-8' });
    res.end(e.code === 'ENOENT' ? 'No está' : String(e.stderr ?? e));
  }
}).listen(PUERTO, '127.0.0.1', () => console.log(`http://localhost:${PUERTO}`));
