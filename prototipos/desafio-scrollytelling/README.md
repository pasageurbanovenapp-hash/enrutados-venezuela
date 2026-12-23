# El desafío · prototipo aislado de scrollytelling

Prototipo de la sección **El desafío** con:

- Parallax de fondo durante la entrada y el pin.
- Reveal del texto al entrar en la sección.
- Animación pequeña en la columna izquierda.
- Comparación **situación actual / con la plataforma** en esa animación.
- Tipografía alineada a los tokens `--fs-*` de la landing.
- Sección pineada que releva las tarjetas **Pasajero → Unidad 018 · Ruta 05 → Asociación**.
- Tarjetas que suben y salen por arriba mientras la siguiente entra desde abajo.
- Pista de tres segmentos para las tarjetas; sin flechas.
- Paleta y escala tipográfica de la landing.

No está integrado a la landing, no toca la landing y no tiene deploy.

## Capturas

| | |
|---|---|
| ![Situación actual](capturas/escritorio-situacion-actual.webp) | ![Con la plataforma](capturas/escritorio-con-plataforma.webp) |
| ![Escritorio · tarjeta Unidad](capturas/escritorio-tarjeta-2.webp) | ![Escritorio · tarjeta Asociación](capturas/escritorio-tarjeta-3.webp) |
| ![Móvil · entrada](capturas/movil-entrada.webp) | |

Las capturas muestran estados fijos del recorrido; el movimiento se ve al abrir el prototipo.

## Cómo verlo

Desde la raíz del repo:

```sh
python3 -m http.server 8785 --directory prototipos/desafio-scrollytelling
```

Abre `http://localhost:8785/`.

## Comportamiento

- **Escritorio (>= 1000 px y alto >= 700 px):** el contenedor exterior mide `280svh`; la escena interior queda `position: sticky`. El track de tarjetas se mueve según el scroll: 0 → 1 → 2. Los tramos de transición están en 18–38% y 58–78% del recorrido del pin.
- **Móvil / tablet:** no se pinea; el texto entra al hacerse visible y las tarjetas aparecen apiladas, una a una.
- El texto de cada tarjeta se revela **1 s después** de que la tarjeta queda activa; el escalonado de 100 ms se mantiene (1,0 s · 1,1 s · 1,2 s) y la nota de datos entra a 1,3 s.
- **`prefers-reduced-motion: reduce`:** sin parallax, sin pin, sin animaciones; todo el contenido queda visible.
- **Sin JavaScript:** todo el contenido queda visible y estático.
- El mini flujo tiene un selector de dos vistas: **Hoy: sin trazabilidad** y **Con la plataforma**, con botones que usan `aria-pressed`. El estado conectado es ilustrativo: une la línea, retira la X y enciende los nodos.
- El selector está oculto sin JavaScript para no dejar controles muertos; con movimiento reducido sigue funcionando y el cambio es instantáneo.
- **El diagrama se explica solo:** rotula **Pasajero**, **Unidad 018 · Ruta 05** y **Asociación**; debajo muestra **conexión incompleta · registros huérfanos** en la vista actual y **registro verificable** con un check en la vista con la plataforma.
- **Los datos que se pierden ahora se ven:** en la vista actual, cinco paquetes viajan por la línea desde ambos lados y **caen al llegar al hueco** del bus, desvaneciéndose; en cada alternancia del selector la secuencia se repite (una sola pasada, sin bucles). Con la plataforma, los paquetes **atraviesan el bus** de punta a punta.
- **Color con oficio:** los paquetes son **naranjas mientras se pierden** (señal de calle) y pasan a **cian cuando el registro fluye** (marca).
- **El bus llega con oficio:** entra desde la izquierda con las ruedas girando, se asienta con un pequeño rebote de suspensión y enciende el faro con un parpadeo; su haz apunta a la derecha y se intensifica en cian al conectar.
- La X de "conexión incompleta" pulsa al revelarse y **vuelve a latir en cada alternancia** a situación actual.
- El mini flujo no tiene bucles decorativos (D8): paquetes, línea, nodos y bus entran una vez por activación; el selector anima el cambio de estado.
- La pista de progreso de las tarjetas es `aria-hidden`; las tres tarjetas siguen completas en el DOM.
- Los guiones de la unidad son marcadores CSS cortos, no rayas largas en el texto.

La animación inferior es una propuesta mientras se define el detalle final. La **X** y la leyenda “conexión incompleta” viven dentro del mini flujo; no hay un beat de cierre adicional como fase de scroll.

## Decisiones técnicas

- Sin dependencias nuevas ni GSAP. Un solo `requestAnimationFrame` actualiza `--track` y `--parallax`; `IntersectionObserver` maneja el reveal y las entradas móviles.
- El selector del mini flujo es una adaptación vanilla del boceto; si se integra a la landing se puede portar a un componente React sin cambiar el comportamiento ni la etiqueta accesible actualizada.
- Solo `transform` y `opacity` para el movimiento. El pin es `position: sticky`; no se intercepta la rueda ni se secuestra el scroll.
- Nada de bucles decorativos: las animaciones del mini flujo son de una pasada. El parallax y el track siguen atados al progreso del scroll.
- El selector usa dos botones con área mínima de 44 px, DM Sans 700 de 14 px y hover limitado a punteros capaces.
- El core es JavaScript con fallback estático. Las CSS scroll-driven animations estaban en estado *Baseline newly available* al momento de armar esto; no las usé como única vía porque el track pineado necesita control fino y fallback.
- El CTA de la landing no se incorpora; el único control es el selector de comparación del mini flujo.

## Pendiente de decidir

- Detalle final de la animación inferior izquierda (la línea, el bus, la X y el estado conectado son propuestas).
- Si se incluye o no el beat final de cierre.
- Integración futura a la landing: validar altura total, convivencia con el `overflow` del shell y el rendimiento del build real.

## Archivos

- `index.html`: estructura y contenido.
- `estilo.css`: tokens, layout, pin, reveal, tarjetas y fallbacks.
- `app.js`: progreso de scroll, reveal, toggle del flujo y detección de pin.
- `assets/`: marca y fuentes tomadas de la landing.
