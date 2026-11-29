# Ciudad de masa — prueba aislada (fase 13)

Ciudad esquemática de **volúmenes planos**, sin props, pensada como destino de la
transición de facetas. Nace de la lectura del 2026-10-26: menos aristas, más masa;
sin farolas, árboles, balcones ni cornisas; calle central y dos filas de edificios.

## Estado

- La versión **A** (7 edificios, calle 5,2) está en el commit `f9534e5`.
- En el árbol de trabajo está **B2** (9 edificios, calle 4,6, bandas de piso, fondo
  lejano y red conectada). No hay commit de B2.
- B2 se conserva como valor predeterminado. La variante candidata se abre con
  `?variante=candidata`; no usa V2Fun ni toca la landing o el motor compartido.

## Variante candidata

La candidata parte de B2 y cambia solo su presentación local:

- Diferencia ligeramente las alturas de las dos filas y evita algunos
  retranqueos especulares.
- Reduce el contraste de la rejilla y de las bandas para que prime la lectura
  de masa facetada.
- Ajusta el encuadre de calle en retrato para comparar una composición menos
  abierta y amplía los conectores de la ruta hasta el borde de los edificios.
- Mantiene los modos de facetas y puntos. Los puntos siguen siendo los centros
  proyectados de las facetas visibles; no son todavía partículas animadas ni
  posiciones de destino para una transición.

La candidata y B2 son comparables con los controles de presupuesto, vista y
modo. El número de facetas es aproximado y puede diferir entre variantes; la
escena sigue siendo un render Canvas 2D, no una malla exportable.

## Geometría (B2)

- Dos filas de 9 edificios, 4,2 de fondo, anchos 3,4–4,4, alturas 4,4–10,6.
- Retranqueos en 4 de los 18 edificios (escalón al 68% de la altura).
- Calle de 4,6, aceras de 0,55, huecos de 0,55.
- Fondo lejano: 3 bloques bajos que cierran la fuga (no son rascacielos).
- Sin ventanas, puertas, cornisas, farolas ni vegetación: caras planas.
- Bandas horizontales sutiles por color cada 2,8 unidades: escala sin geometría.

## Presupuesto de facetas

| Versión | Objetivo | Facetas | Celdas/ud |
|---|---|---|---|
| A | 4.003 | 3.780 (94%) | 1,065 |
| A | 2.282 | 2.088 (92%) | 0,810 |
| B2 | 4.003 | **3.844** (96%) | 0,82 |
| B2 | 2.282 | **2.308** (101%) | 0,60 |

El conteo es cuantizado: un paso de rejilla cruza muchas caras a la vez. Para la
transición conviene **muestrear la ciudad al número exacto de facetas del autobús**
(4.003 / 2.282) en vez de exigir que el modelo coincida al píxel.

## Vistas y modos

- **Calle:** cámara a nivel de calle con fuga; en retrato se retrasa y se eleva.
- **3/4:** vista de bloque para leer masa y retranqueos.
- **Facetas:** triángulos planos sombreados; es la vista de masa.
- **Puntos:** un punto por faceta; sirve como estado intermedio de la transición,
  no como acabado (a ~3.800 puntos la ciudad se lee peor que en facetas).

Red de movilidad: eje cian sobre la calle con conectores a las bases de seis
edificios y nodos ámbar. Va superpuesta y no consume facetas.

## Capturas

`capturas/base-A-*` (referencia), `capturas/base-B-*` (9 edificios),
`capturas/base-B2-*` (fondo + red), `capturas/escritorio-*`/`movil-*` (estado
actual) y `capturas/comparacion-A-B.png`.

## Límites

- Falta la prueba con el autobús: la ciudad aún no es destino de la transición.
- Queda cielo y suelo vacíos, sobre todo en retrato; se ajusta con cámara.
- La fachada es una rejilla regular: la escala la dan las bandas, no ventanas.
- No hay LOD ni exportación de la lista de facetas; es el siguiente paso.
