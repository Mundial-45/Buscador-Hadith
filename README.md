# Lector de Hadices

Lector local (sin servidor ni internet) de los 6 libros: Sahih al-Bujari, Sahih Muslim, Sunan Abu Dawud, Jami at-Tirmidhi, Sunan an-Nasa'i y Sunan Ibn Maja.

Abre `index.html`: pantalla de inicio con tarjetas (como la app Zad al-Qulub): primero el buscador y luego los 10 libros. Al entrar en un libro salen sus capítulos y después los hadices. Interfaz (inicio, buscador y lector) en árabe, francés e inglés; hadices en árabe, inglés y francés (el español no está disponible todavía). Títulos de capítulo en árabe en los 6 libros principales (Muwatta y los 40 solo en inglés).

`buscar.html` = buscador, `leer.html` = lector por libro y capítulo.

Libros: Bujari, Muslim, Abu Dawud, At-Tirmidhi, An-Nasa'i, Ibn Maja, Muwatta Malik, 40 de an-Nawawi, 40 Qudsi y 40 de Shah Waliullah Dehlawi.

- Búsqueda en árabe (sin harakat ni puntuación) e inglés.
- Solo entre comillas (palabras del Profeta ﷺ), con casilla para desactivarlo.
- Avisa si a tu hadiz le falta, le sobra o le cambia una palabra, y marca en rojo el sitio.
- Detecta hadices muy parecidos aunque cambien varias palabras (porcentaje de parecido).
- Grado de cada hadiz (Sahih / Hasan / Daif) por calificador, con filtro.
- `leer.html`: lector por libro y capítulo, con barra lateral, paginación, traducción en/fr, grados, resalte de las palabras del Profeta ﷺ y recuerda dónde te quedaste.
- Capítulos, ir a hadiz por número estándar, tamaño de letra, modo oscuro.

## Datos
`data/*.js` se generan a partir de [fawazahmed0/hadith-api](https://github.com/fawazahmed0/hadith-api) (Unlicense): texto árabe (`ara-*`), traducción inglesa (`eng-*`), traducción francesa (`fra-*`, no existe para At-Tirmidhi), secciones, **numeración estándar** y **grados por calificador** (Al-Albani, Zubair Ali Zai, Darussalam…) en Abu Dawud, At-Tirmidhi, An-Nasa'i e Ibn Maja. Bujari y Muslim no traen grado en esa fuente. Se envuelven en `window.H.<libro>=...` para que funcionen con `file://`.

Las traducciones inglesas pueden tener derechos de sus traductores.

## Tipografía
El texto árabe usa Amiri Quran / Amiri (licencia OFL, en `fonts/`), la misma que ZAD.
