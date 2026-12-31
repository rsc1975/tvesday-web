// En la raíz: manda a la página en el idioma del navegador o, si no lo tenemos, a la inglesa. Sin JavaScript se
// queda la inglesa, que es la que hay aquí.
const lenguas = ['es', 'en', 'fr', 'pt'];
// Quien lo tiene en otra lengua de España también sabe español, igual que en la app.
const como = { ca: 'es', eu: 'es', gl: 'es', ast: 'es' };
const suya = navigator.languages
  .map((l) => l.split('-')[0].toLowerCase())
  .map((l) => como[l] ?? l)
  .find((l) => lenguas.includes(l));
location.replace(`${suya ?? 'en'}/${location.hash}`);
