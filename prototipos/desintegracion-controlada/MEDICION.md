# Medición del coste de renderizado

**Fecha:** 2026-10-26. **Entorno:** Chrome 156 headless, rasterizado por software
(`--disable-gpu`), Debian, Node 22. Sin GPU real y sin dispositivo físico.

## Método

- `?bench=1` activa un banco aislado. Sin ese parámetro no se ejecuta nada de
  esto: comprobado por CDP, `window.__bench` queda `undefined`.
- Cada estado de progreso se mide con **80 muestras** de `dibujar()`, tras 25
  llamadas de calentamiento. Se informa mediana y percentil 95.
- Las fases se cronometran con `performance.now()` dentro de `dibujar()` y solo
  cuando el banco está activo: `preparar` (limpiar + transformar + descartar
  caras), `ordenar` y `pintar`.
- Además se ejecutan **40 fotogramas** con `requestAnimationFrame` por estado,
  midiendo el tiempo dentro de `dibujar()` y el intervalo entre fotogramas. Es un
  bucle acotado de medición, no una animación permanente.
- Lectura de resultados por el protocolo de depuración (`medir-cdp.mjs`), no por
  transcripción de capturas.

## Carga, decodificación y preparación

| | Escritorio DPR 1 | Móvil 390 px DPR 2 |
|---|---|---|
| Red + lectura del binario | 2,3 ms | 5,0 ms |
| `decodificarFacetas` (ENF1, 81.470 B) | 1,6 ms | 1,3 ms |
| `crearFacetas` · 4.003 | 8,2 ms | 10,4 ms |
| `calcularEncuadre` · 4.003 | 3,0 ms | 0,6 ms |
| `crearFacetas` · 2.282 | 3,9 ms | 2,5 ms |
| `calcularEncuadre` · 2.282 | 0,4 ms | 0,2 ms |

Todo esto ocurre una sola vez, al cargar.

## Llamadas seguidas de `dibujar()` (80 muestras)

Escritorio, lienzo 1006 × 515 CSS.

| `p` | 4.003 mediana / p95 | 2.282 mediana / p95 |
|---|---|---|
| 0 | 1,7 / 19,6 ms | 0,9 / 22,4 ms |
| 0,25 | 1,7 / 19,9 ms | 0,9 / 22,5 ms |
| 0,50 | 1,8 / 19,7 ms | 0,9 / 22,4 ms |
| 0,75 | 2,4 / 20,5 ms | 1,2 / 23,1 ms |
| 1 | 2,9 / 25,2 ms | 1,6 / 29,5 ms |

**El p95 de ~20 ms aquí es un artefacto, no el coste por fotograma.** Llamar a
`dibujar()` 80 veces seguidas sin ceder el hilo hace que Chrome acumule comandos y
descargue el rasterizado cada cierto número de llamadas. Esas descargas caen en
el percentil 95 y no son representativas de un fotograma real.

Móvil emulado, viewport 390 × 844, DPR 2, lienzo 360 × 490 CSS (720 × 980 reales).

| `p` | 4.003 mediana / p95 | 2.282 mediana / p95 |
|---|---|---|
| 0 | 1,6 / 2,1 ms | 1,0 / 1,1 ms |
| 0,25 | 1,6 / 1,7 ms | 0,9 / 1,1 ms |
| 0,50 | 1,7 / 2,1 ms | 0,9 / 1,1 ms |
| 0,75 | 2,3 / 2,5 ms | 1,3 / 1,4 ms |
| 1 | 2,8 / 3,0 ms | 1,5 / 1,6 ms |

## Fotogramas con `requestAnimationFrame` (40 por estado)

| | `dibujar()` mediana / p95 | Intervalo mediana / p95 |
|---|---|---|
| Escritorio 4.003, p=0 | 3,6 / 7,5 ms | 16,7 / 16,8 ms |
| Escritorio 4.003, p=1 | 4,5 / 5,3 ms | 16,7 / 16,8 ms |
| Escritorio 2.282, p=0 | 3,2 / 4,0 ms | 16,7 / 16,7 ms |
| Escritorio 2.282, p=1 | 3,8 / 5,1 ms | 16,7 / 16,7 ms |
| Móvil 4.003, p=0 | 3,6 / 5,1 ms | 16,7 / 16,8 ms |
| Móvil 4.003, p=1 | 4,2 / 5,4 ms | 16,7 / 16,8 ms |
| Móvil 2.282, p=0 | 3,3 / 3,6 ms | 16,7 / 16,8 ms |
| Móvil 2.282, p=1 | 3,4 / 4,1 ms | 16,7 / 16,8 ms |

El intervalo de 16,7 ms indica que el hilo principal sostuvo la cadencia de 60 Hz
en este entorno. **No demuestra que se presentaran los fotogramas:** en headless
no hay vsync ni pantalla, así que el intervalo mide el reloj de `requestAnimationFrame`,
no la presentación real.

## Reparto por fase (mediana, escritorio)

| `p` | preparar | ordenar | pintar |
|---|---|---|---|
| 0 | 0,5 ms | 0,0 ms | 1,0 ms |
| 0,5 | 0,6 ms | 0,1 ms | 1,1 ms |
| 1 | 0,9 ms | 0,1 ms | 1,9 ms |

El ordenamiento es despreciable. El pintado Canvas es la mayor parte (≈55–60%).
La transformación de vértices y el descarte de caras, ≈30–35%. **No hay evidencia
que justifique optimizar antes de probar el scroll.**

## Determinismo

Secuencia `0 → 0,25 → 0,5 → 0,75 → 1 → 0,5 → 0` con huella FNV de los píxeles:

| Entorno | p=0,5 ida / vuelta | p=0 inicio / final |
|---|---|---|
| Escritorio DPR 1 | `3b118e4c` / `3b118e4c` | `60bbd118` / `60bbd118` |
| Móvil 390 DPR 2 | `f7db108f` / `f7db108f` | `a2811741` / `a2811741` |

Las huellas difieren entre entornos porque el lienzo tiene otro tamaño; dentro de
cada entorno coinciden.

## Uso normal y movimiento reducido

- Sin `?bench=1`: `window.__bench` es `undefined`, estado «Malla lista · control
  manual», el control responde (`p=0.50` respetado) y está habilitado.
- Con `prefers-reduced-motion: reduce`: estado «Movimiento reducido · estado
  estático», `p=0.00` forzado y control deshabilitado.

## Límites

- **Rasterizado por software.** `--disable-gpu` es una cota conservadora, pero no
  representa una GPU integrada ni móvil real.
- **Sin dispositivo físico.** La medición móvil es emulación de viewport y DPR,
  no un teléfono.
- **Sin tiempo de presentación.** No se midió composición ni vsync; el intervalo
  de `requestAnimationFrame` no es una prueba de presentación.
- **DPR 2 a 390 px** implica un lienzo de 720 × 980 píxeles reales, por debajo de
  un teléfono de gama media actual.
- La medición no incluye el resto de la página ni el coste de un scroll real.
