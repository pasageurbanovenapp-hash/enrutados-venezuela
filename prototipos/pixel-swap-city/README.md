# Entrada de la ciudad nocturna — prototipo aislado

Prueba visual de una sola cosa: la banda de ciudad nocturna **no aparece
rendida de golpe**. Nace vacía, y cuando entra en el viewport la foto se revela
en píxeles desde el centro una sola vez. Después queda fija.

No hay ruta, no hay trazo, no hay botones, no hay comparador y no hay hover.
Este prototipo no modifica la landing, no entra en su build y no agrega
dependencias.

## Cómo abrirlo

```bash
cd prototipos/pixel-swap-city
python3 -m http.server 5182
```

Abre <http://127.0.0.1:5182/> y desliza. La banda está debajo del primer
viewport para que puedas ver la entrada completa.

Para verla otra vez, recarga la página.

## Qué mirar

- Al abrir la página, la banda todavía no está en pantalla.
- Al bajar, la banda aparece oscura y la ciudad se construye en cuadros de
  píxeles desde el centro hacia afuera.
- La animación dura menos de un segundo y termina en la foto completa, sin
  loop ni repetición al seguir bajando.
- Con `prefers-reduced-motion: reduce` o sin JavaScript, la foto está visible
  directamente. Esa es la versión estática de referencia.

## Capturas

| Estado | Escritorio | Móvil |
|---|---|---|
| Armada (25 % visible, aún oscura) | ![armada](capturas/1440-armed.webp) | |
| Revelado a mitad | ![mitad](capturas/1440-mid.webp) | ![mitad móvil](capturas/390-mid.webp) |
| Revelada completa | ![final](capturas/1440-final.webp) | ![final móvil](capturas/390-final.webp) |
| 320 px final | | ![320](capturas/320-final.webp) |
| Movimiento reducido / sin JS | ![reducido](capturas/reduced.webp) | ![sin js](capturas/nojs.webp) |

Verificaciones sobre el código actual: la banda está armada al 25 % de
visibilidad, revela al 50 %, termina en foto completa en menos de 1,5 s,
sin desborde horizontal a 320–390 px y sin errores de consola.

## Decisiones

- **Una sola capa.** El intento anterior usaba dos capas con la misma foto; el
  pixelado no se veía porque no había nada visualmente distinto que revelar.
  Aquí se revela la propia foto sobre el fondo oscuro de la banda; el contraste
  del pixelado sí se percibe.
- **Sin ruta.** La línea y la comparación “foto / ruta trazada” se descartaron.
  La entrada no compite con la línea de ruta de Journey.
- **Disparo por scroll, una vez.** El observer se activa cuando la banda está
  al 50 % visible, no al cargar la página. No hay interacción ni estado
  reversible.
- **Reduced motion y sin JS.** El prototipo no oculta la imagen si el usuario
  pidió movimiento reducido o si el script no corrió.
- **La imagen se carga por adelantado.** Lo que se controla es cuándo se
  revela, no el momento en que empieza a descargarse. Así la entrada no se
  queda esperando y no aparece una banda vacía de más.

## Archivos

| Archivo | Qué hace |
|---|---|
| `index.html` | Página y banda. |
| `estilo.css` | Composición, tipografía y banda. |
| `entrada.js` | Motor de píxeles, observer, carga y fallback. |
| `city-night.webp` | Foto de escritorio (1672 px). |
| `city-night-movil.webp` | Foto móvil (900 px). |
| `fuentes/` | DM Sans y Space Mono, copiadas para no depender de red. |
| `_intento-anterior/` | Archivo del intento React anterior. No se ejecuta ni se importa. |

## Parámetros del motor

En `entrada.js`:

| Parámetro | Valor |
|---|---|
| `pixelSize` | `48` |
| `duration` | `600 ms` (recorrido de la ola) |
| `pixelDuration` | `360 ms` (respiro de cada píxel) |
| `randomness` | `0.1` |
| `bounce` | `0.04` |
| `maxPixels` | `600` |

La mecánica de píxeles está inspirada en el componente PixelSwap de React Bits,
adaptada aquí a una sola capa y a una entrada automática. El prototipo es una
prueba visual: si se integra a la landing, se porta a React con los tokens y
las reglas de movimiento del proyecto.

## Límites

- No incluye el parallax de `ChapterBreak`; se dejó fuera para aislar la entrada.
- No hace replay. Recarga la página si quieres volver a verla.
- No se ha probado en dispositivos físicos; la verificación es local con
  Chromium y con viewports emulados.
