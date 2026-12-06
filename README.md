# Lector de Hadices

Lector local (sin servidor ni internet) de los 6 libros: Sahih al-Bujari, Sahih Muslim, Sunan Abu Dawud, Jami at-Tirmidhi, Sunan an-Nasa'i y Sunan Ibn Maja.

Abre `index.html` en el navegador.

- Búsqueda en árabe (sin harakat ni puntuación) e inglés.
- Solo entre comillas (palabras del Profeta ﷺ), con casilla para desactivarlo.
- Avisa si a tu hadiz le falta, le sobra o le cambia una palabra, y marca en rojo el sitio.
- Detecta hadices muy parecidos aunque cambien varias palabras (porcentaje de parecido).
- Capítulos, ir a hadiz por número, tamaño de letra, modo oscuro.

## Datos
`data/*.js` son los JSON de hadith-json (campos `id`, `chapterId`, `arabic`, `english`) envueltos en `window.H.<libro>=...` para que funcionen con `file://`. No traen grado (sahih/daif) ni la numeración estándar de cada libro.
