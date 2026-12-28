# Reels de Matemática 3 · Ediciones del Aula Taller

Microvideos verticales que acompañan el libro *Matemática 3*. Cada reel tiene una
página propia, y los códigos QR del libro apuntan a esas páginas:

    https://aperisse.com.ar/matematica-3/r/<slug>/

| Reel | Libro | Dirección |
|---|---|---|

## Estructura

- `videos/<slug>.mp4`: el video (9:16).
- `reels.json`: catálogo (título, capítulo, sección, tema, segundo del cuadro de portada).
- `r/<slug>/index.html`: página que abre el QR (generada).
- `qr/<slug>.svg` y `.png`: QR en una sola tinta, para la maquetación (generados).
- `posters/<slug>.jpg`: cuadro de portada (generado).
- `tools/generar.py`: arma páginas, QR, portadas e índice desde `reels.json`.

## Agregar o reemplazar un reel

1. Copiar el MP4 a `videos/<slug>.mp4` (slug corto, en minúsculas, por tema y no por
   número de capítulo, para que no cambie si el libro se renumera).
2. Agregar o editar su entrada en `reels.json`.
3. Correr `python3 tools/generar.py` (necesita `pip install "qrcode[pil]"` y `ffmpeg`).
4. Subir los cambios a `main`. GitHub Pages publica en uno o dos minutos.

Para reemplazar un video ya impreso en el libro se sobrescribe el MP4 con el mismo
slug: el QR sigue funcionando. Nunca cambiar ni borrar un slug que ya está en un QR impreso.

## Actividades para mover figuras

Páginas propias que acompañan los recuadros del libro con programas de geometría o graficadores. Se abren desde Intensificá.

| Actividad | Libro | Dirección |
|---|---|---|
| Mover cualquier gráfico | C4 §4 | `/g/transformar/` |
| Pintar una región | C5 §4 | `/g/region/` |
| Tres números y una parábola | C6 §3 | `/g/parabola/` |
| Dos espejos en la pantalla | C8 §4.1 | `/g/espejos/` |
| Un centro que se escapa | C9 §4 | `/g/circuncentro/` |
| Tres curvas que se repiten | C11 §6.1 | `/g/ondas/` |

`g/g.js` y `g/g.css` son comunes a todas, e iguales en Matemática 2 y 3; cada carpeta tiene su `actividad.js`. No usan programas ni servicios externos, salvo las letras de Google Fonts.

## Ejercicios

`ejercicios/N/` tiene los ejercicios con gráficos del capítulo N: la página, la hoja para imprimir y las respuestas.
El QR de la primera página de cada capítulo del libro abre `https://aperisse.com.ar/matematica-3/ejercicios/N/`:
esas direcciones van impresas y no se cambian.

## Actualizaciones

- 28/12/2026: "Intensificá", capítulos 1 y 12: tres frases con la misma condición que el libro.
