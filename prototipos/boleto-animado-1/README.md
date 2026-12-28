# Boleto Animado 1 · experimento aislado

Prueba de la tarjeta de **Audiences** con la estructura y el hover 3D de
**Boleto Animado 1** (Uiverse.io, `zeeshan_2112`), adaptada a Enrutados.

El retrato va **dentro del cuerpo del boleto** y se inclina con él. No hay capa
estática: esta prueba acepta el movimiento conjunto para evaluar el efecto.

## Qué se probó

- Tres boletos verticales: pasajero, chofer y asociación.
- Retrato dentro de `.ticket`, debajo del copy, fundido con el fondo.
- Hover 3D con los valores del modelo: `rotateX(5deg) rotateY(-10deg) scale(1.02)`
  y barrido de luz.
- Estado táctil suavizado (`rotateX(3deg) rotateY(-5deg) scale(0.995)`) para no
  pelear con el scroll.
- `prefers-reduced-motion`: sin inclinación ni barrido.
- Colores, tipografías, iconos, copys e imágenes de Enrutados.
- Sin JavaScript, sin WebGL y sin dependencias.

## Diferencias con el modelo original

- **No es un boleto de 220 px:** se llevó a 27em (~378 px) y 640 px de alto para
  que quepa el copy de Audiences y el retrato.
- Se quitaron el **grid animado** y el **pulso del logo**; el grid del boleto es
  estático. Se conserva el hover y el brillo.
- Se sustituyeron el logo, la tipografía, la paleta, los textos y el contenido
  por los de Enrutados.
- Se añadieron las imágenes de los actores; el modelo original no tenía retrato.
- Se eliminó el `:active` original de 15° y el movimiento del talón.

## Capturas

| Escritorio · reposo | Escritorio · hover |
|---|---|
| ![Escritorio en reposo](capturas/escritorio-reposo.png) | ![Escritorio con el primer boleto inclinado](capturas/escritorio-hover.png) |
| ![Móvil](capturas/movil.png) | |

La captura de hover se tomó con el estado forzado en Chrome headless, porque
ese entorno reporta `hover: none`; en un escritorio con puntero el efecto se
activa al pasar el ratón.

## Cómo verlo

Desde la raíz del repo:

```sh
python3 -m http.server 8786 --directory prototipos/boleto-animado-1
```

Abre `http://localhost:8786/`.

## Qué evaluar

1. ¿El 3D se siente como un boleto físico o resulta demasiado fuerte?
2. ¿El retrato integrado al cuerpo se lee bien o compite con el texto?
3. ¿La altura de 640 px y el ancho de 378 px funcionan para las tres tarjetas?
4. ¿El barrido de luz distrae o aporta?
5. ¿Vale la pena llevarlo a Audiences o el efecto actual sin 3D es suficiente?
6. Si se integra, ¿se mantiene el carrusel pineado o esta prueba justifica
   repensar la escena como tres boletos estáticos?

## Archivos

- `index.html`: estructura y contenido de los tres boletos.
- `estilo.css`: adaptación de Boleto Animado 1, paleta de Enrutados, retrato y
  hover.
- `assets/`: marca, fuentes e imágenes tomadas de la landing.
- `capturas/`: reposo, hover y móvil.

## Créditos

- Boleto Animado 1: [Uiverse.io](https://uiverse.io/) por `zeeshan_2112`.
  Se conserva la atribución; verificar la licencia antes de integrarlo a la
  landing.
- Marca, tipografías e imágenes: Enrutados.

No está integrado a la landing, no toca `Audiences` y no tiene deploy.
