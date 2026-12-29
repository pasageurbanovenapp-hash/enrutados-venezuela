# Boleto Animado 1 · experimento aislado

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

La cabecera de ambas páginas tiene un selector **Vertical / Horizontal**. El
servidor local sirve las dos.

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

## Qué evaluar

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

## Archivos

- `index.html`: vertical, tres boletos estáticos.
- `horizontal.html`: horizontal, carrusel de una tarjeta a la vez.
- `estilo.css`: base compartida, vertical, marca y paleta.
- `horizontal.css`: boleto horizontal, carrusel y responsive.
- `horizontal.js`: silueta del boleto, track y tarjeta activa.
- `assets/`: marca, fuentes e imágenes tomadas de la landing.
- `capturas/`: vertical, horizontal, hover y móvil.

## Créditos

- Boleto Animado 1: [Uiverse.io](https://uiverse.io/) por `zeeshan_2112`.
  Se conserva la atribución; verificar la licencia antes de integrarlo a la
  landing.
- Marca, tipografías e imágenes: Enrutados.

No está integrado a la landing, no toca `Audiences` y no tiene deploy.
