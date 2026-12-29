# Boleto Animado 1 · experimento aislado

> **Estado (29-dic-2026):** el diseño final del boleto ya está integrado en
> `Audiences`, en la landing (`main`, commit `1510a78`), y desplegado en GitHub
> Pages. Este directorio se conserva como prototipo de referencia.

Prueba de la tarjeta de **Audiences** con la estructura y el hover 3D de
**Boleto Animado 1** (Uiverse.io, `zeeshan_2112`), adaptada a Enrutados.

El retrato va **dentro del cuerpo del boleto** y se inclina con él. No hay capa
estática: la prueba acepta el movimiento conjunto para evaluar el efecto.

## Variantes

- **Vertical (`/`):** tres boletos de 378 × 640 px, lado a lado. Es la primera
  prueba del modelo.
- **Horizontal (`/horizontal.html`):** boletos de 780 × 330 px en un carrusel
  pineado que presenta **uno a la vez** al scrollear. Retrato dentro del cuerpo
  y talón con barcode a la derecha. Es la variante que compara el encaje real
  con Audiences.
- **Carrusel 750 (`/carrusel.html`):** prueba de los tres boletos finales
  (460 → 750 px) con su tratamiento completo, dentro del carrusel pineado.
  Conserva la escena, el pin, los puntos y el hover del prototipo; la
  integración a la landing se hizo en `main`.

La cabecera de las tres páginas tiene un selector
**Vertical / Horizontal / Carrusel**. El servidor local sirve las tres.

## Qué se probó

### Vertical

- Tres boletos verticales: pasajero, chofer y asociación.
- Retrato dentro de `.ticket`, debajo del copy, fundido con el fondo.
- Hover 3D con los valores del modelo:
  `rotateX(5deg) rotateY(-10deg) scale(1.02)` y barrido de luz.
- Estado táctil suavizado (`rotateX(3deg) rotateY(-5deg) scale(0.995)`) para no
  pelear con el scroll.
- `prefers-reduced-motion`: sin inclinación ni barrido.
- Colores, tipografías, iconos, copys e imágenes de Enrutados.
- Sin JavaScript, sin WebGL y sin dependencias.

### Horizontal

- Un boleto de 780 × 330 px por paso; el track dura `260svh` y avanza de 0 a 2
  con las mismas ventanas de scroll de Audiences.
- Silueta del boleto calculada con el mismo `ticketShape` de la landing
  (muescas, perforaciones, talón y contorno SVG).
- Retrato fundido a la derecha del cuerpo, con máscara; el talón queda a la
  derecha, sin fondo propio, para que el boleto se lea como una sola pieza.
- Carrusel pineado en escritorio con **un boleto a la vez** y puntos de
  progreso. En móvil no se pinea: los tres boletos se apilan y el retrato se
  oculta por debajo de 760 px.
- Hover 3D exacto de Boleto Animado 1: `rotateX(5deg) rotateY(-10deg) scale(1.02)`
  y su sombra. El estado táctil queda suavizado en
  `rotateX(2deg) rotateY(-3deg) scale(0.995)`.
- Sin tipeo; el texto aparece completo. El JavaScript solo calcula la silueta y
  el track.
- `prefers-reduced-motion`: sin tilt, sin barrido y sin carrusel pineado.

### Carrusel 750

- Tres boletos del diseño final escalados a **750 × 342 px** (base tipográfica
  de 16,3 px y relación 46:21).
- Mismo tratamiento del boleto final: retrato a altura completa fundido a la
  izquierda, talón con código de barras girado, `BOLETO` y número centrados,
  y muescas / línea segmentada del boleto final.
- La línea de perforación combina segmentos claros y oscuros para seguir
  visible sobre ropa clara y sobre el fondo oscuro; el retrato además se funde
  en su borde derecho para que la foto no tape la línea. El mismo patrón se
  aplicó a los boletos verticales.
- Un boleto por paso del pin; escena, puntos y hover 3D tomados del prototipo.
  La silueta ya no la calcula el JS: la resuelve el CSS del boleto final.
- Los tres actores con sus copys, retratos, iconos, acentos y números propios.
- Retratos actualizados con las imágenes nuevas; se recortó el rótulo de actor
  integrado y se conservaron los PNG originales.
- Tipografías locales de la landing (DM Sans / Space Mono) y grid estático,
  para integrarlo sin fuentes externas.
- Móvil (≤760 px): el carrusel horizontal se oculta; se muestran los tres
  boletos verticales apilados, sin pin ni pista horizontal, reutilizando la
  variante vertical con los retratos y la línea actualizados.
- Halo de luz de Audiences: la escena del carrusel usa el mismo canvas
  LightRays de la landing; en `prefers-reduced-motion` queda el resplandor
  estático, sin animación.
- El chófer usa la familia esmeralda de la app EnrutadosConductor en los tres
  prototipos; pasajero sigue en cyan y asociación en violeta.

## Diferencias con el modelo original

- **No es un boleto de 220 px:** la vertical se llevó a 27em (~378 px) y 640 px
  de alto; la horizontal se acortó a 780 px de ancho y 330 px de alto. El cuerpo
  de texto queda en 24em, el retrato en 34% (máx. 270 px) y el talón en 100 px.
- Se quitaron el **grid animado** y el **pulso del logo**; el grid del boleto es
  estático. Se conserva el hover y el brillo.
- Se sustituyeron el logo, la tipografía, la paleta, los textos y el contenido
  por los de Enrutados.
- Se añadieron las imágenes de los actores; el modelo original no tenía retrato.
- Se eliminó el `:active` original de 15° y el movimiento del talón.
- La horizontal necesita JS para la silueta y el track; el resto sigue siendo
  CSS.

## Capturas

### Vertical

| Escritorio · reposo | Escritorio · hover |
|---|---|
| ![Escritorio en reposo](capturas/escritorio-reposo.png) | ![Escritorio con el primer boleto inclinado](capturas/escritorio-hover.png) |
| ![Móvil vertical](capturas/movil.png) | |

### Horizontal

| Pasajero | Chofer | Asociación |
|---|---|---|
| ![Horizontal pasajero](capturas/horizontal-pasajero.png) | ![Horizontal chofer](capturas/horizontal-chofer.png) | ![Horizontal asociación](capturas/horizontal-asociacion.png) |

| Hover | Móvil |
|---|---|
| ![Horizontal hover](capturas/horizontal-hover.png) | ![Horizontal móvil](capturas/horizontal-movil.png) |

### Carrusel 750

| Pasajero | Chofer | Asociación |
|---|---|---|
| ![Carrusel 750 pasajero](capturas/carrusel-750-pasajero.png) | ![Carrusel 750 chofer](capturas/carrusel-750-chofer.png) | ![Carrusel 750 asociación](capturas/carrusel-750-asociacion.png) |

![Carrusel 750 móvil](capturas/carrusel-750-movil.png)

Las capturas de hover se tomaron con el estado forzado en Chrome headless,
porque ese entorno reporta `hover: none`; en un escritorio con puntero el efecto
se activa al pasar el ratón.

## Cómo verlo

Desde la raíz del repo:

```sh
python3 -m http.server 8786 --directory prototipos/boleto-animado-1
```

- Vertical: `http://localhost:8786/`
- Horizontal: `http://localhost:8786/horizontal.html`
- Carrusel 750: `http://localhost:8786/carrusel.html`

## Qué se evaluó

La lista conserva las preguntas que guiaron la prueba; la decisión final fue
adoptar el boleto de 750 en `Audiences` y retirar el tipeo.

1. ¿La variante horizontal encaja mejor en Audiences que la vertical?
2. ¿El carrusel de una tarjeta a la vez se siente natural al scrollear?
3. ¿La altura de 330 px y el ancho de 780 px dejan aire suficiente para el
   titular y el argumento?
4. ¿El retrato integrado al cuerpo compite con el texto o se lee bien?
5. ¿El tilt horizontal exacto (`5° / −10° / 1.02`) se siente bien o demasiado
   fuerte?
6. ¿En móvil se extraña el retrato al ocultarlo por debajo de 760 px?
7. ¿Vale la pena integrar esta variante a Audiences y retirar el tipeo de las
   tarjetas?
8. ¿El boleto a 750 px se siente bien en el carrusel y los tres copys caben?
9. ¿El retrato y el talón mantienen el equilibrio del boleto final?
10. ¿Migrar Audiences a este tratamiento y dejar atrás el horizontal de 780?
11. ¿La vertical apilada en móvil convence con su altura actual de 640 px o la
    compactamos?

## Archivos

- `index.html`: vertical, tres boletos estáticos.
- `horizontal.html`: horizontal, carrusel de una tarjeta a la vez.
- `carrusel.html`: prueba de los tres boletos finales a 750 en carrusel.
- `estilo.css`: base compartida, vertical, marca y paleta.
- `horizontal.css`: boleto horizontal, carrusel y responsive.
- `carrusel.css`: boleto final adaptado a 750 y su caída móvil vertical.
- `light-rays.js`: adaptación vanilla del LightRays de Audiences (WebGL2).
- `light-rays-shaders.js`: shaders del LightRays tomados de la landing.
- `light-rays.css`: contenedor y canvas del halo.
- `horizontal.js`: silueta del horizontal, track y tarjeta activa; el carrusel
  750 lo reutiliza solo para el track y el pin.
- `assets/`: marca, fuentes e imágenes tomadas de la landing.
- `capturas/`: vertical, horizontal, carrusel 750, hover y móvil.
- `assets/personas/`: retratos de los actores; los `.webp` son los recortes
  limpios que usan las tarjetas y los PNG con rótulo originales se conservan.

## Ajustes recientes

- **Halo de luz:** la escena del carrusel incorpora LightRays de Audiences; en
  `prefers-reduced-motion` se queda en el resplandor estático.
- **Chófer verde:** los prototipos usan la familia esmeralda de la app
  EnrutadosConductor. El cambio de la landing se fusionó en `main`
  (`3caea24`) y está desplegado.
- **Integración:** el boleto final pasó a `Audiences` en `main` (`1510a78`),
  con el retiro del tecleo letra por letra y de la silueta calculada por JS de
  la tarjeta anterior. El prototipo se conserva como referencia.

## Créditos

- Boleto Animado 1: [Uiverse.io](https://uiverse.io/) por `zeeshan_2112`.
  Se conserva la atribución; la licencia del modelo original conviene
  verificarla.
- LightRays para el halo de Audiences: [React Bits](https://reactbits.dev/).
  Se conserva la atribución del componente original.
- Marca, tipografías e imágenes: Enrutados.

El diseño final ya está integrado en `main` (`1510a78`) y desplegado. Este
directorio se conserva como prototipo de referencia y no forma parte del build
de la landing.
