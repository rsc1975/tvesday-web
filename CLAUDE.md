# TVesday, la web

La web de TVesday. Sin dependencias ni compilador: Node monta el HTML y lo demás se sirve tal cual. Lee el
[`README.md`](README.md) antes de tocar nada.

- Este repo es **público**. Aquí no va nada de la app que no esté pensado para publicarse, ni datos de nadie. Los commits, con
  `r@dvlpr.tech`.
- Comentarios y documentación, en español. **Un texto nuevo va en todos los idiomas** de `src/textos/`, con las palabras que usa
  la app en cada uno (`app/src/textos/`). El portugués es el de Brasil.
- Se escribe **TVesday**. En español se dice «dispositivo», no «aparato», y «la tele».
- **Nada delicado**: ni un canal, una lista, una guía o un buscador de verdad, y sin prometer canales. Las reglas son las de
  `docs/fuentes-m3u.md` de la app, y una prueba busca algunos nombres. Lo que se ve es inventado.
- **Solo se cuenta lo que lleva el paquete que se publica.** Por eso no salen ni películas y series, ni la app en
  Android TV. Desde la tele, por DLNA, se ven los pases pero no los canales de una lista.
- La página no carga nada de fuera, ni cookies ni analítica: lo dice ella misma, y la política de seguridad de su cabecera lo
  impide.
- `public/motor.js` sale de la app con `herramientas/motor.mjs`. Si algo del pase está mal, se arregla allí.
- El rojo, `#e50914`, lleva siempre blanco encima, y nunca va de texto sobre fondo oscuro, salvo en el logotipo.
- Tras cambiar algo que se ve, míralo en claro y en oscuro, en un móvil de 320 de ancho y en francés, que es el que más ocupa.
- Lo que se mueve solo tiene su botón de pausa, y con «reducir movimiento» empieza parado.
