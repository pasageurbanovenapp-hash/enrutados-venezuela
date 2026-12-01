---
name: web-text-motion
description: Diseñar y revisar animaciones de texto para la landing de Enrutados (kinetic typography, split-text, máscaras, stagger, scrub y reveals). Usar cuando se pida dinamismo tipográfico, entrada de titulares o énfasis por scroll. Prioriza los hooks existentes del proyecto antes de añadir GSAP u otra librería.
---

# Web Text Motion

## Propósito

Añadir movimiento tipográfico con el **gesto mínimo suficiente**: una entrada,
una cascada o un énfasis por scroll. El texto sigue siendo el protagonista; la
animación no debe convertirse en un número de feria.

## Regla cero: no duplicar el sistema

Enrutados ya tiene:

- `artifacts/enrutados-venezuela/src/hooks/use-kinetic-text.ts`
- `artifacts/enrutados-venezuela/src/hooks/use-scroll-words.ts`
- `artifacts/enrutados-venezuela/src/lib/kinetic-text.ts`
- `.kt-*`, `.wipe` y `--ease-out-expo` en `src/styles/motion.css` y `tokens.css`

Antes de escribir una animación nueva:

1. Lee esos archivos.
2. Comprueba si una sección ya hereda `.reveal` o `.kt-host`.
3. Extiende la coreografía existente; no montes un segundo motor de animación.

## Stack

### Preferido

CSS + React + `IntersectionObserver`, con:

- máscaras por palabra o línea;
- `transform`, `opacity` y `clip-path`;
- una sola curva (`--ease-out-expo`);
- stagger corto y determinista;
- `prefers-reduced-motion: reduce` desde el primer render.

### GSAP: solo si hay una razón concreta

Si se necesita scrub, pin o una coreografía que el sistemaactual no cubre:

- instalar `gsap` por **npm**, no por CDN suelto;
- usar una versión con `SplitText` público (**3.13+**; el CDN de `3.12.5` devuelve 404);
- ejecutar dentro de `useLayoutEffect`/`useGSAP`;
- revertir `SplitText` y matar `ScrollTrigger` al desmontar;
- no añadir **Lenis** por defecto: compite con el scroll sticky de `BusCityStory`.

### Prohibido por defecto

- El boilerplate con `gsap@3.12.5` + `SplitText@3.12.5`: **no arranca**.
- Lenis global sobre una landing con escena sticky.
- Un `<script>` global que haga `querySelectorAll` sobre React.
- Animar `height`, `width`, `margin`, `top` o `font-size`.
- `scrub` en elementos above the fold.
- Pinning adicional dentro de `BusCityStory`.

## Catálogo de efectos

| ID | Efecto | Decisión en Enrutados |
|---|---|---|
| R1 | Word reveal con máscara | **Sí**. Ya existe en `useKineticText`. |
| R2 | Char stagger dramático | **No** para titulares largos; demasiado ruido. |
| R3 | Scrub heading | **Sí, con moderación** en un titular aislado. |
| R4 | Word-by-word scrub | **Sí**. Ya existe como `useScrollWords` en Problem. |
| R5 | Marquee cinético | **No** para el tono B2B. |
| R6 | Parallax de titular | **No** por ahora; compite con la escena. |
| R7 | Sección pinned | **No**; ya hay un sticky con el bus. |
| R8 | Footer reveal con `clip-path` | **Sí**, si se quiere un cierre. |

Detalle y código: `references/effects.md`.

## Reglas de composición

- Un gesto principal por sección.
- Máximo tres familias: máscara, eje y ascenso.
- Stagger: palabras `0.05–0.07`; líneas `0.08–0.12`.
- Duración: `0.8–1.1 s`; easing `power4.out` o equivalente.
- Recorrido: `8–16 px`; en móvil, menos.
- No animar el texto esencial detrás de hover.
- No hacer que el usuario espere a que el texto aparezca para poder leer.
- Con `prefers-reduced-motion`, el contenido debe estar visible de inmediato.

## Integración con React

- `useLayoutEffect`, no `useEffect`, si se mide o divide texto.
- Guardar referencias y revertir cualquier mutación del DOM.
- Respetar StrictMode: la limpieza debe dejar el DOM como estaba.
- No usar `innerHTML` para dividir texto: rompe `em`, `span`, enlaces y atributos.
- `aria-label` o estructura semántica cuando el split altere la lectura.
- Si se usa GSAP, `gsap.context()` + `ctx.revert()`.

## Verificación

- [ ] `pnpm --filter @workspace/enrutados-venezuela typecheck`
- [ ] `BASE_PATH=/enrutados-venezuela/ pnpm --filter @workspace/enrutados-venezuela build`
- [ ] Sin excepciones en consola.
- [ ] Con `prefers-reduced-motion`, todo visible y estático.
- [ ] Con teclado y lector de pantalla, el texto no se duplica ni desaparece.
- [ ] En móvil, sin overflow y sin animaciones dependientes de hover.

## Referencias

- `references/effects.md` — recetas R1–R8 con decisiones.
- `references/qa-checklist.md` — checklist final.
- `references/stack.md` — por qué el boilerplate original no se usa tal cual.
