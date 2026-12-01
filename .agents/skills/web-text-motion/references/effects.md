# Recetas de efectos

Estas recetas son **conceptos**, no código para pegar literalmente. Adapta cada
una al sistema de `useKineticText`/`useScrollWords` y a las convenciones de React
del proyecto.

## R1 · Word reveal con máscara

**Usar en:** Hero, titulares de sección.

**Idea:** cada palabra vive dentro de una máscara (`overflow: hidden`) y sube
desde abajo con opacidad.

**Enrutados:** ya está implementado en `use-kinetic-text.ts` y `.kt-w`/`.kt-wi`.
No crear otra implementación. Ajustar:

- duración: `0.85–1.1 s`;
- stagger: `0.05–0.07 s`;
- easing: `--ease-out-expo`;
- una sola vez por titular.

**Evitar:** dividir letras en titulares largos; el texto debe seguir siendo
seleccionable y legible por lectores de pantalla.

## R2 · Char stagger

**Usar en:** una sola palabra o un titular muy corto, nunca en párrafos.

**Idea:** las letras aparecen en cascada.

**Decisión en Enrutados:** no usarlo en la landing actual. Con titulares de dos
líneas y una narrativa seria, se siente decorativo. Si se prueba, limitarlo a una
palabra aislada.

## R3 · Scrub heading

**Usar en:** un titular de una sección que necesite acompañar la lectura.

**Idea:** el texto pasa de tenue a pleno según el progreso de scroll. Es una
función determinista de la posición, reversible, no un temporizador.

**Enrutados:** `useScrollWords` ya cubre una variante en Problem. No añadir un
segundo scrub sobre el mismo bloque. Si se usa, limitar a `opacity` y `transform`,
sin mover el layout.

## R4 · Word-by-word scrub

**Usar en:** una frase manifiesto o el párrafo de Problem.

**Idea:** cada palabra gana opacidad conforme el bloque sube por el viewport.

**Enrutados:** implementado en `use-scroll-words.ts`; conservar la estructura
semántica y no reemplazar el contenido con `innerHTML`.

**Evitar:** usarlo en párrafos largos de FAQ o contacto; la lectura debe ser
inmediata.

## R5 · Marquee cinético

**Usar en:** una banda decorativa muy puntual.

**Decisión en Enrutados:** **no**. El tono B2B y la honestidad del proyecto no
necesitan una marquesina; además compite con la escena bus → ciudad.

## R6 · Parallax de titular

**Usar en:** un hero visual con capas de imagen.

**Decisión en Enrutados:** **no por ahora**. Ya hay un canvas sticky con su propio
movimiento; sumar parallax de texto produce ruido y posibles problemas de
rendimiento.

## R7 · Sección pinned

**Usar en:** una sección cuyo contenido cambia mientras está fija.

**Decisión en Enrutados:** **no dentro de `BusCityStory`**. Esa sección ya tiene
un stage sticky y una línea de tiempo propia. Dos pins compiten y rompen el
scroll.

## R8 · Footer reveal con `clip-path`

**Usar en:** el cierre de la landing.

**Idea:** el titular del footer se descubre mediante `clip-path: inset(...)`
conforme entra en pantalla. Es la única excepción admitida a la regla de solo
`transform`/`opacity`, porque no provoca layout thrashing.

**Enrutados:** candidato seguro para una siguiente iteración. Debe respetar
`prefers-reduced-motion` y no ocultar contenido si JS falla.

## Regla de oro

Si una sección ya tiene un gesto fuerte —la escena 3D, una máscara de titular,
un wipe— **no le añadas otro**. El dinamismo viene de alternar gestos, no de
acumularlos.
