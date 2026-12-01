---
name: card-motion-patterns
description: Revisar y adaptar patrones de tarjetas con hover, foco, abanico o glassmorphism para la landing de Enrutados. Usar cuando se propongan tarjetas de Uiverse/CodePen o se quiera dar movimiento a Audiences, Ecosystem o actores. Prioriza claridad, teclado, móvil y movimiento reducido; no copiar hover-only ni animar layout.
---

# Card Motion Patterns

## Propósito

Evaluar si una tarjeta ajena se puede reutilizar **sin importar su estética tal
cual**. La pregunta no es “¿se ve bien?”, sino:

1. ¿Qué información queda oculta?
2. ¿Se puede usar con teclado y en móvil?
3. ¿La animación ayuda a leer o solo llama la atención?
4. ¿Respeta el sistema visual de Enrutados?

## Regla de decisión

- **Copiar el concepto**, no el HTML/CSS literal.
- No usar hover como única vía para acceder a contenido esencial.
- No animar `height`, `width`, `margin`, `top` ni `font-size`; usar `transform`
  y `opacity`.
- No añadir glassmorphism, blur o glow si tapa texto o compite con la escena 3D.
- En móvil, todo debe funcionar sin hover.
- Respetar `prefers-reduced-motion`.

## Patrones revisados

### 1. Flip card

**Fuente:** [Uiverse — cold-chipmunk-47](https://uiverse.io/HamzaWac19393/cold-chipmunk-47)

Dos caras; al hover, la primera colapsa y la segunda gira y aparece.

**Problema:** anima `height` y `font-size`, el contenido esencial queda oculto,
no hay foco ni móvil.

**Reutilizable como:** revelado de **detalle opcional** en una tarjeta, con
`rotateY`, `opacity` y un botón/`focus-within`; nunca para el copy principal.

**En Enrutados:** no para Audiences; el copy debe estar visible sin hover.

### 2. Group focus con glass

**Fuente:** [Uiverse — dull-octopus-41](https://uiverse.io/mohamedkhire/dull-octopus-41)

Tres tarjetas; al hover una crece y las demás se difuminan.

**Problema:** `filter: blur()` destruye legibilidad, el estado solo existe en
hover y el glass no aporta jerarquía.

**Reutilizable como:** foco de grupo muy leve en dispositivos con puntero;
preferir `opacity` y `transform` antes que blur.

**En Enrutados:** no para las tarjetas de texto. Las tabs de Ecosystem ya
comunican mejor la selección.

### 3. Stack-to-fan

**Fuente:** [Uiverse — ugly-lion-23](https://uiverse.io/codebykay101/ugly-lion-23)

Tres tarjetas de vidrio superpuestas y rotadas; al hover se abren en abanico.

**Problema:** anima `margin`, depende de hover y usa iconos decorativos.

**Reutilizable como:** selector de **tres actores** con imágenes, una tarjeta
activa y dos detrás; al hover/foco/tap se abre el abanico. Es el patrón más
cercano a la idea de las tres imágenes para Ecosystem.

**En Enrutados:** candidato, pero solo con:

- imágenes aprobadas;
- nombre del rol visible;
- botones reales;
- estado activo claro;
- apertura también en foco y tap;
- sin glass ni blur excesivos.

## Mapa con las secciones actuales

| Sección | Patrón actual | Decisión |
|---|---|---|
| Audiences | Tres tarjetas editoriales con icono, título y copy | Conservar. El flip y el blur no mejoran la lectura. |
| Ecosystem | Tabs + teléfono | El stack-to-fan puede probarse **solo si se sustituyen las tabs por imágenes aprobadas**. |
| Operations | Cabina + capacidades | No aplicar patrones de tarjeta; es un panel operativo. |
| Honesty | Lista de principios | No convertir en tarjetas hover; la lectura es el valor. |

## Animación segura

- `transform: translate3d(...) rotate(...) scale(...)`.
- `opacity`.
- `transition` de `300–600 ms` con `--ease-out-expo`.
- Estado activo con borde, etiqueta y `aria-pressed`/`aria-selected`.
- `group-focus-within` o interacción explícita, no solo `:hover`.
- `@media (prefers-reduced-motion: reduce)`: sin rotaciones ni desplazamientos.

## Créditos

Las referencias originales son de Uiverse.io, licencia MIT:

- HamzaWac19393 / Suleyman Laarabi — `cold-chipmunk-47`.
- mohamedkhire — `dull-octopus-41`.
- codebykay101 — `ugly-lion-23`.

Los créditos completos viven en `references/uiverse-review.md`.
