# Revisión de las tres tarjetas de Uiverse

## 1. cold-chipmunk-47

- **Autor:** HamzaWac19393 (Hamza Wac) / Suleyman Laarabi
- **Fuente:** https://uiverse.io/HamzaWac19393/cold-chipmunk-47
- **Licencia indicada:** MIT
- **Comportamiento:** dos caras; al hover, la primera se colapsa y la segunda gira
  y aparece.
- **Problemas:** anima `height` y `font-size`, no tiene foco ni móvil, y el
  contenido de la segunda cara solo existe en hover.
- **Concepto reutilizable:** revelado de detalle opcional con `rotateY` y
  `opacity`.
- **Veredicto:** no para copy esencial. Posible para una ficha secundaria.

## 2. dull-octopus-41

- **Autor:** mohamedkhire (Mohamed Khire)
- **Fuente:** https://uiverse.io/mohamedkhire/dull-octopus-41
- **Licencia indicada:** MIT
- **Comportamiento:** grupo de tres tarjetas; al hover una crece y las demás se
  difuminan.
- **Problemas:** `filter: blur(5px)` reduce legibilidad, hover-only y estética
  glass genérica.
- **Concepto reutilizable:** foco de grupo muy leve con `opacity`/`scale`.
- **Veredicto:** no para Enrutados en su forma actual.

## 3. ugly-lion-23

- **Autor:** codebykay101 (CodeByKay)
- **Fuente:** https://uiverse.io/codebykay101/ugly-lion-23
- **Licencia indicada:** MIT
- **Comportamiento:** tres tarjetas de vidrio superpuestas y rotadas; al hover se
  abren en abanico.
- **Problemas:** anima `margin`, es hover-only y usa iconos decorativos sin
  etiqueta visible.
- **Concepto reutilizable:** **stack-to-fan** para tres actores con imagen.
- **Veredicto:** el único patrón que valdría la pena prototipar, con botones,
  foco, tap, etiquetas y sin glass excesivo.

## Uso en Enrutados

- **Audiences:** conservar las tarjetas actuales; el copy es el contenido, no un
  detalle que deba esconderse.
- **Ecosystem:** el stack-to-fan puede sustituir las tabs **solo** si se usan las
  tres imágenes de actor que se estaban considerando. Mantener el teléfono y una
  etiqueta de rol visible.
- **Honesty/Operations:** no aplicar estos patrones; son secciones de lectura o
  de datos.

## Reglas de adaptación

1. No hover-only.
2. No contenido esencial oculto.
3. No `height`/`margin`/`font-size` animados.
4. `focus-visible`, `aria-pressed` o `aria-selected`.
5. Tap en móvil.
6. `prefers-reduced-motion`.
7. Sin blur que tape texto.
8. Crédito MIT en el archivo si se reutiliza código.
