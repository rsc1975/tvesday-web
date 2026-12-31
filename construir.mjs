// Monta la web en dist/: una página por idioma, con lo de public/ tal cual.
//
//   node construir.mjs
//
// SITIO es la dirección en la que se va a ver, para los enlaces que tienen que ir completos. Al publicar la da
// GitHub (.github/workflows/publicar.yml), así que al cambiar de dominio no hay que tocar nada.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { noEsta, pagina } from './src/pagina.mjs';
import { LENGUAS } from './src/textos/index.mjs';

export function construir(sitio = process.env.SITIO || 'https://tvesday.dvlpr.tech') {
  // GitHub la da con http aunque se vea por https, y con http la 404 se queda sin estilo.
  sitio = sitio.replace(/\/+$/, '').replace(/^http:(?!\/\/localhost)/, 'https:');
  const dist = new URL('./dist/', import.meta.url);
  rmSync(dist, { recursive: true, force: true });
  cpSync(new URL('./public/', import.meta.url), dist, { recursive: true });
  const escribir = (donde, texto) => {
    const url = new URL(donde, dist);
    mkdirSync(new URL('.', url), { recursive: true });
    writeFileSync(url, texto);
  };
  for (const l of Object.keys(LENGUAS)) escribir(`${l}/index.html`, pagina(l, { sitio, raiz: '../' }));
  escribir('index.html', pagina('en', { sitio, raiz: './', entrada: true }));
  // GitHub la enseña desde cualquier dirección que no exista, así que sus enlaces van completos.
  escribir('404.html', noEsta(sitio));
  escribir('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${sitio}/sitemap.xml\n`);
  escribir(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
      Object.keys(LENGUAS).map((l) => `<url><loc>${sitio}/${l}/</loc></url>\n`).join('') + '</urlset>\n',
  );
  return sitio;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) console.log(`dist/ lista para ${construir()}`);
