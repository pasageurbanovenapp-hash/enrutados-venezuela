# Desintegración controlada de la buseta

Prototipo aislado para demostrar una separación reversible de facetas reales del
modelo. No se integra con la landing y no modifica ni regenera los activos de
entrada.

## Ejecución

Desde la raíz del repositorio:

```bash
python3 -m http.server 5199
```

Abre `http://127.0.0.1:5199/prototipos/desintegracion-controlada/`. El parámetro
opcional `?p=0.5` inicia en un progreso concreto; el rango y los botones permiten
recorrerlo en ambos sentidos.

Pruebas automáticas de navegador: abre
`http://127.0.0.1:5199/prototipos/desintegracion-controlada/pruebas.html`. El
resultado debe terminar con `data-estado="aprobado"` y nueve comprobaciones OK.

## Activo y procedencia

- Entrada efectivamente cargada: `../facetas-retexture/facetas.bin`, 81.470
  bytes.
- El README de `facetas-retexture` atribuye ese horneado al modelo
  `../entradas/retexture-buseta.glb` (7.477.624 bytes, 35.099 triángulos), que
  describe como geometría conservada respecto a la entrada preparada con UV y
  textura. La ruta exacta de la tarea que produjo ese GLB no queda demostrada
  por los binarios; esta atribución depende de la documentación del prototipo.
- `facetas.bin` usa firma `ENF1`: dos niveles indexados, con posiciones
  cuantizadas, índices, grupos y RGB por faceta. El decodificador comprueba
  firma, límites, índices y ausencia de bytes sobrantes antes de dibujar.
- El nivel amplio contiene 4.003 triángulos; el compacto, 2.282. El prototipo
  elige el compacto en viewports de hasta 600 px. Nunca solicita el GLB ni la
  textura original durante la ejecución.
- La página usa los grupos para aplicar una paleta procedural petróleo/cian con
  acentos ámbar. El RGB muestreado del atlas se decodifica pero no se usa como
  color final, para evitar que el atlas determine el acabado experimental.
- No se consume `facetas-retexture/facetas-web.bin` ni el binario WebGL con
  formato `ENW1`; tampoco se usan los buffers de `facetas-buseta`.

## Implementación de `p`

`motor.js` exporta `progresoFaceta`, `transformarVertice` y
`decodificarFacetas`. Para cada faceta se derivan una demora, un eje y un vector
de dispersión a partir de su índice y una función hash fija. Esos valores no
dependen del reloj ni de aleatoriedad nueva durante el render.

La posición de cada vértice se calcula desde la posición original, el centroide,
el progreso local de la faceta, el giro y el desplazamiento. No se acumulan
transformaciones. `app.js` vuelve a pintar solo cuando cambia `p`, el tamaño del
canvas o la preferencia de movimiento. No mantiene `requestAnimationFrame`.

El render es Canvas 2D con proyección y ordenamiento de profundidad en CPU; no es
una simulación WebGL ni un modelo 3D interactivo con cámara. El dibujo aprovecha
las facetas triangulares horneadas para que la separación se origine en la
superficie del bus.

## Movimiento reducido

Cuando `prefers-reduced-motion: reduce` está activo, el prototipo presenta
`p=0`, desactiva el rango y los botones, y no ejecuta un ciclo de fotogramas.
Cambiar el tamaño de viewport cruza entre los niveles compacto y amplio; cambiar
la preferencia mientras la página está abierta devuelve el estado al bus íntegro.

## Evidencia y límites

Verificado en navegador local: `p=0`, `0.25`, `0.50`, `0.75`, `1`; retorno
`1 → 0.50 → 0`; mismo resultado de Canvas en `p=0.50` al avanzar y retroceder;
estado `p=0` restablecido; viewports de escritorio y 390 px; movimiento reducido
emulado durante la carga. La página de pruebas comprueba nueve invariantes del
motor y decodifica el binario real.

En el navegador local, la transferencia/lectura del binario se observó entre 3 y
35 ms en cargas puntuales; no es una medición de red real ni un benchmark. El
tiempo no es estable ni representa hardware móvil. No se dispone de mediciones
en teléfonos físicos, FPS, memoria de GPU, temperatura o consumo energético.

La dispersión es determinista y reversible, pero la escena es una proyección 2D
de triángulos: no hay profundidad de pantalla real, transparencia física,
iluminación PBR ni validación de rendimiento móvil. El cambio de vista/cámara
no está expuesto como control. No se conecta al scroll y no propone una escena
posterior.


---

## Iteración 02 — refinamiento visual

Se conserva una copia de la versión anterior en `.respaldo-desintegracion-02/`
(raíz del repositorio, fuera de git). Capturas comparables en `capturas/antes/`
y `capturas/despues/`, a 1440 × 900 y a 390 px.

### Cambios

| # | Cambio | Por qué |
|---|---|---|
| 1 | El encuadre se calcula solo con el autobús íntegro, con 22% de margen | Antes incluía el estado disperso y el bus ocupaba un tercio del lienzo |
| 2 | Demora con onda espacial: `0.62·√azar + 0.38·posición longitudinal` | El desprendimiento arranca en un extremo y avanza, en vez de explotar por igual |
| 3 | Ventana de inicio `0.14 + 0.78·demora` | Reparte la dispersión: antes el 42% ya se movía en `p=0.5` y a `p=0.75` estaba todo en marcha |
| 4 | Desplazamiento con componente normal a la cara | Se lee como pelado de la superficie; el radial solo inflaba |
| 5 | Distancia reducida de `0.20–0.42` a `0.10–0.24` de la diagonal | Los fragmentos viajaban demasiado y rompían la silueta |
| 6 | Giro reducido de ±0,55 a ±0,40 rad | Menos ruido en la fase media |
| 7 | La cara trasera de una faceta aparece a partir de `p` local 0,45 | Antes aparecía a 0,16 y duplicaba el ruido |
| 8 | Desvanecido de los fragmentos que ya viajaron (hasta 30% de opacidad final) | Limpia el estado final sin ocultar fragmentos |

### Validación

- **Reversibilidad:** secuencia `0 → .25 → .5 → .75 → 1 → .5 → 0` con comparación
  exacta de las imágenes PNG serializadas desde Canvas. `p=0.5` y `p=0` coinciden
  byte por byte al repetirlos tras la dispersión. Captura en
  `capturas/validacion/reversibilidad.png`.
- **Pruebas existentes:** nueve comprobaciones OK, sin cambios en `pruebas.js`.
  Captura en `capturas/validacion/pruebas.png`.
- **Móvil:** 390 × 844; en `p=0.5` el bus sigue leyéndose y en `p=1` la nube queda
  dentro del lienzo. `capturas/movil/`.
- **Movimiento reducido:** con la preferencia activa se fuerza `p=0`, se
  deshabilitan rango y botones y no hay bucle. `capturas/validacion/reducido.png`.

### Límites que quedan

- En `p=0.25` el desprendimiento es visible pero discreto: arranca en el extremo
  trasero con pocos fragmentos. Si se quiere más presencia ahí, hay que aceptar
  más movimiento antes de `p=0.5`, que es justo lo que se quería proteger.
- En escritorio, la nube de `p=1` todavía se corta en los bordes del canvas. El
  desvanecido lo disimula, no lo elimina.
- No hay medición de FPS ni de memoria: sigue siendo Canvas 2D sin bucle.
- El estado `p=0.75` es denso; la composición es coherente pero no «limpia» en el
  sentido de una escena final de reposo.


---

## Iteración 03 — medición

El banco de pruebas vive detrás de `?bench=1` y no se ejecuta en uso normal. Los
resultados, el método y los límites están en `MEDICION.md`. Resumen: 3,2–4,5 ms
dentro de `dibujar()` por fotograma en los dos entornos medidos, con intervalo de
16,7 ms sostenido; el ordenamiento es despreciable y el pintado Canvas es la
mayor parte del coste.

---

## Iteración 04 — adaptador de scroll

Página de prueba: `scroll.html` (no se enlaza desde la landing). El progreso sale
de la posición del scroll dentro de `#recorrido`, que mide 360vh con un lienzo
fijo de 100vh.

```
p = clamp((scrollY - inicioSeccion) / (altoSeccion - altoViewport), 0, 1)
```

- Una sola actualización pendiente: los eventos marcan `pendiente` y solo se
  agenda `requestAnimationFrame` si no hay uno en vuelo.
- Umbral de 0,001 de progreso (≈2 px de scroll) para no repintar por ruido.
- `IntersectionObserver` con margen 0 para saber si la sección está en pantalla;
  fuera de ella no se agenda nada y se cancela lo pendiente.
- `resize` y `orientationchange` invalidan los límites y fuerzan un recálculo.
- Movimiento reducido: el adaptador no pinta y el motor fuerza `p=0`.
- `pagehide` y `window.__scroll.destruir()` retiran listeners y observador.
- No hay bucle propio: sin eventos no hay `requestAnimationFrame`.

### Validación (`validar-scroll-cdp.mjs`, Chrome por CDP)

| Prueba | Resultado |
|---|---|
| Recorrido 0 → 1 | p real = 0, 0,25, 0,50, 0,75, 1 |
| Recorrido 1 → 0 | mismos valores, huellas idénticas |
| Detención 700 ms en p=0,50 | métricas sin cambios |
| 500 eventos de scroll sintéticos | +1 solicitud de rAF, 0 dibujos nuevos |
| 6 cambios rápidos de dirección | termina en p=0,6001, sin residuo |
| Salida de la sección | `visible=false`; 200 eventos → 0 solicitudes, 0 dibujos |
| Viewport 390 × 844 DPR 2 | p=0,5001; lienzo 780 × 1688 reales |
| Movimiento reducido | p=0, control deshabilitado, sin bucle |
| Errores de consola | ninguno |

Huellas: p=0 `c2fc138e`, 0,25 `a1b0259a`, 0,50 `52faae31`, 0,75 `fafb658f`,
1 `82909aca`. Coinciden en ida y vuelta.

Durante la validación, `establecerProgreso` promedió 5,7 ms y máximo 10,2 ms.
Es una cifra de recorrido real, no un benchmark controlado; la medición
controlada de la iteración 03 dio 3,2–4,5 ms por fotograma.

### Límites

- La cadencia de `requestAnimationFrame` no se midió aquí como prueba de
  presentación; sigue vigente lo dicho en `MEDICION.md`.
- En móvil el bus queda pequeño: el encuadre ajusta por ancho y el lienzo es
  muy vertical. Es consecuencia del encuadre actual, no del adaptador.
- El desplazamiento se redondea a píxeles, por eso algunos objetivos dan
  0,5001 en lugar de 0,5000.

---

## Cierre técnico — iteración 04

### Umbral de progreso

Prueba reproducible (`cerrar-scroll-cdp.mjs`): barrido de **78 pasos de 1 px** entre
`p=0.48` y `p=0.52`, con 22 ms entre pasos.

| Dato | Valor |
|---|---|
| Retraso máximo entre `p` real y `p` renderizado | **0,000508** |
| Mayor salto entre dos estados renderizados | **0,001016** (≈2,3 px de scroll) |
| Solicitudes de rAF | 79 |
| Renderizados efectivos | 40 |
| Aproximación lenta a 0,25 / 0,50 / 0,75 | diferencia **0** en los tres |

El umbral de 0,001 no provoca saltos perceptibles y no impide alcanzar los estados
intermedios: al detenerse, el motor coincide exactamente con la posición. **No se
modificó el umbral.**

### Movimiento reducido

| Comprobación | Resultado |
|---|---|
| Estado al cargar | «Movimiento reducido · estado estático» |
| `p` inicial | 0 |
| Tras desplazar a mitad del recorrido | `p=0`, `marco=0`, `pendiente=false` |
| Solicitudes de rAF | 0 antes y después |
| Renderizados | 0 antes y después |
| Tras 900 ms quieto | `p=0` |
| Errores de consola | ninguno |

No hay movimiento automático, no hay ciclo de renderizado y el control queda
deshabilitado. Coherente con la política accesible del prototipo.

### Pruebas

- Nueve pruebas originales: **9 OK**, `data-estado="aprobado"`.
- Suite del adaptador: recorrido 0→1 y 1→0 exactos, huellas idénticas, detención
  sin cambios, ráfaga de 500 eventos con 1 solicitud y 0 dibujos, salida con 0
  solicitudes, resize a 390 × 844 DPR 2 en `p=0,5001`, movimiento reducido en 0.
- Sin errores de consola.

Dos correcciones aplicadas al propio test, no al producto: el «mayor salto»
incluía el salto inicial desde `p=0` (se descartó colocándose primero en el
origen de la muestra), y `validar-scroll-cdp.mjs` ahora restablece el medio
emulado antes de empezar, porque una ejecución anterior podía dejarlo en
`reduce`.

### Integridad

- Rama `prototipo/ciudad-trazada`, HEAD `15d7851`.
- `git status --short artifacts/` devuelve **cero líneas**.
- Instrumentación identificada: `?bench=1`, `medirFases`, `resumen`,
  `medirFotogramas`, `ejecutarBanco`, contador `dibujosRealizados` y las
  exportaciones para el adaptador. Documentada en `MEDICION.md` y aquí.
- Sin commit.

### Límites de la validación

- Todo es **emulación de navegador**: no hay dispositivos físicos, ni GPU real,
  ni medición de tiempo de presentación. El rasterizado es por software.
- La comprobación móvil usa viewport de 390 × 844 y DPR 2 (lienzo 780 × 1688),
  por debajo de un teléfono actual.
- El umbral se midió en una sola máquina y con un recorrido de 260vh; otro
  recorrido cambia la equivalencia entre píxeles y progreso.

---

## Iteración 05 — prueba controlada de márgenes

Hipótesis autorizada: margen de encuadre **22% → 10%** por lado y margen de dibujo
**9% → 5%**. Solo se modificaron esos tres valores en `app.js`.

Capturas completas en `capturas/encuadre/antes/` y `despues/`, con las mediciones
en `medicion.json`. Medido sobre píxeles del canvas, no a ojo.

### Escritorio 1440 × 757

| `p` | Antes (ancho × alto) | Después | Alto | Recorte antes → después |
|---|---|---|---|---|
| 0 | 51,0% × 57,1% | **67,2% × 75,0%** | 432 → **568 px** | 0 → 0 |
| 0,25 | 51,0% × 57,1% | 67,2% × 75,0% | 432 → 568 px | 0 → 0 |
| 0,50 | 53,8% × 58,9% | 70,8% × 77,9% | 446 → 590 px | 0 → 0 |
| 0,75 | 63,7% × 88,2% | 84,2% × 99,9% | 668 → 756 px | 0 → 30/69 |
| 1 | 78,5% × 99,9% | 99,9% × 99,9% | 756 → 756 px | 141/91/0/0 → **437/223/4/24** |

### Móvil 390 × 844, DPR 2

| `p` | Antes | Después | Alto | Recorte antes → después |
|---|---|---|---|---|
| 0 | 56,9% × 15,2% | **74,6% × 19,9%** | 128 → **168 px** | 0 → 0 |
| 0,25 | 56,9% × 15,2% | 74,6% × 19,9% | 128 → 168 px | 0 → 0 |
| 0,50 | 60,8% × 15,5% | 79,7% × 20,5% | 131 → 173 px | 0 → 0 |
| 0,75 | 73,6% × 23,6% | 96,2% × 31,0% | 199 → 262 px | 0 → 0/0/0/13 |
| 1 | 88,5% × 30,9% | 99,7% × 40,6% | 261 → 343 px | 0 → 0/0/43/56 |

La ganancia lineal es del **+31%** en los dos entornos. Centrado en `p=0`:
50,1 / 49,9 en escritorio y 50,1 / 50,0 en móvil.

### Criterios

| Criterio | Resultado |
|---|---|
| 1. Más tamaño en móvil | **Cumple**: 128 → 168 px; ancho 57% → 75% |
| 2. Silueta completa en `p=0` y fase temprana | **Cumple**: sin tocar bordes en 0 y 0,25 |
| 3. Morro y cola sin recorte involuntario | **Cumple** en 0 y 0,25 |
| 4. Centrado correcto | **Cumple** |
| 5. Dispersión legible | **Cumple**: más grande y presente; en móvil toca los bordes laterales en `p=1` |
| 6. Sin regresión importante en escritorio | Mejora clara en 0 y 0,50; el recorte de 0,75 y 1 aumenta |
| 7. Pruebas | 9 OK; adaptador OK; umbral OK; movimiento reducido OK |

### Recorte final, documentado aparte

El recorte de escritorio en `p≥0,75` **ya existía** y aumenta al reducir márgenes:
de 141/91 muestras de borde a 437/223. En móvil aparece contacto lateral en `p=1`
(43/56). No se corrige en esta prueba, según la regla de parada. Queda como
propuesta separada: encuadre propio para la fase de dispersión o desvanecido por
distancia.

### Recomendación

**Conservar los márgenes 10/5** y abrir una propuesta artística separada para el
recorte de la fase final. La prueba cumple el objetivo (presencia móvil) sin tocar
la silueta en la fase que debe leerse y sin cambiar cámara, motor ni adaptador.

### Límites

Emulación de navegador, sin dispositivos físicos ni GPU real; rasterizado por
software. Sin medición de tiempo de presentación. El viewport móvil es 390 × 844
con DPR 2 (lienzo 780 × 1688), por debajo de un teléfono actual.

### Registro de decisión — cierre de la iteración 05 (2026-10-26)

| # | Decisión | Estado |
|---|---|---|
| E1 | Márgenes de encuadre **10%** por lado y de dibujo **5%** | **Aceptados como referencia experimental del prototipo.** No es una decisión de producción |
| E2 | Ganancia de escala: **+31%** lineal; móvil de 128 a 168 px de alto | Documentada y medida |
| E3 | Recorte adicional en `p≥0,75`: escritorio de 141/91 a 437/223 muestras de borde; móvil con contacto lateral en `p=1` | Documentado, **sin corregir** en esta iteración |
| E4 | Motor, adaptador, cámara, geometría y activos | **Sin cambios** |

Los márgenes 10/5 quedan como referencia del prototipo para futuras comparaciones.
Cualquier paso a producción debe revisarse aparte, junto con el recorte de la fase
final. Las capturas `capturas/encuadre/antes/` y `despues/` se conservan como
evidencia de la comparación.
