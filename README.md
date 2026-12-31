# TVesday, la web

<img src="public/icono.svg" width="96" alt="El icono: una tele roja con antenas">

La web de TVesday, una app para Android con la que ver los canales de tus listas M3U y tus fotos en pases con música, en el
móvil o en la tele. La app está en otro repo. Esta web está hecha como la de [n00n](https://github.com/rsc1975/n00n-web).

Está en español, inglés, francés y portugués. El pase de fotos no es un vídeo: es el motor de la app, funcionando en la
página, con sus doce plantillas y sus cuatro canciones.

## Verla mientras se cambia

Hace falta Node.js 24. No hay dependencias que instalar.

```bash
npm run dev
```

Se abre en `http://localhost:4174` y se vuelve a montar en cada visita. Las pruebas:

```bash
npm test
```

## Dónde está cada cosa

| | Qué hay |
|---|---|
| `src/textos/` | Los textos, un fichero por idioma. Un texto nuevo va en todos |
| `src/pagina.mjs` | La página, con los canales inventados y qué fotos lleva cada pase |
| `src/logo.svg` | El logotipo. Es `branding/logo-claro.svg` de la app, con la tinta en `currentColor` |
| `public/estilo.css` | El estilo. Los colores son los de `app/src/base/colores.ts` de la app |
| `public/pagina.js` | La tele de la portada, la guía en hora y las etiquetas |
| `public/pase.js` | Le da al motor las fotos, la plantilla, el título y la canción |
| `public/motor.js` | El motor de los pases, sacado de la app. **No se edita a mano** |
| `construir.mjs` | Monta todo en `dist/` |
| `herramientas/` | Lo que hace el motor y las imágenes. Solo se usa si cambian |

### De dónde sale lo que se ve

Todo es nuestro, y está contado en el repo de la app: los vídeos del mar y la chimenea en `docs/ejemplos.md`, las fotos y los
canales en `store/README.md`, y las canciones en `app/scripts/soundtracks/`. Aquí van más pequeños: los vídeos, a 960 × 540 y
sin sonido, y las fotos, a 1440 × 960.

### Si en la app cambian las plantillas o las transiciones

Con [Bun](https://bun.sh) y Chrome instalados:

```bash
bun herramientas/motor.mjs /ruta/a/tvesday
```

```bash
node herramientas/imagenes.mjs
```

La segunda rehace también `compartir.png`, la imagen que sale al mandar el enlace.

## Publicar

Lo que llega a `main` se publica solo en GitHub Pages, si pasa las pruebas
([`publicar.yml`](.github/workflows/publicar.yml)).

### La dirección

Está en **https://dvlpr.tech/tvesday-web/** desde el 31 de diciembre de 2026. La definitiva será https://tvesday.dvlpr.tech, y
faltan dos pasos, en este orden:

1. En el DNS de `dvlpr.tech`, un registro `CNAME` con nombre `tvesday` y destino `rsc1975.github.io`. En Cloudflare, **solo
   DNS**, con la nube en gris: si no, GitHub no puede sacar ni renovar el certificado.
2. En Settings → Pages, poner `tvesday.dvlpr.tech` como dominio y volver a lanzar `publicar.yml`, que saca de ahí la dirección de
   los enlaces completos. La de ahora llevará a la nueva.

La política de privacidad no está aquí, sino en https://dvlpr.tech/tvesday/privacy/, que es la que enlaza la app. Sale de
`web/tvesday/privacy/` del repo de la app, y se copia al de `rsc1975.github.io`.

## Cuando la app esté en Google Play

Cambiar «Próximamente en Google Play» (`pronto`, en todos los idiomas) por el enlace a la ficha, en los dos sitios de
`src/pagina.mjs` donde sale.

Si para entonces no ha pasado la verificación de Google Fotos, quitarlo de `detalles.origen` y de `pie.marcas`.

## La letra

Roboto, recortada a lo que usa la web, con [licencia OFL](public/fuentes/OFL.txt). Es la misma de la web de n00n, y se recorta
con su `herramientas/fuente.mjs`.
