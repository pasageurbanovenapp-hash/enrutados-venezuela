# QA de texto cinético

## Antes de implementar

- [ ] ¿Ya existe un `.reveal`, `.kt-host`, `.wipe` o `useKineticText` que cubre el caso?
- [ ] ¿La animación aporta jerarquía o solo decoración?
- [ ] ¿Hay un solo gesto principal en la sección?
- [ ] ¿El texto está en el HTML/React y se lee sin JS?

## Implementación

- [ ] Solo `transform`, `opacity` y `clip-path` (esta última solo para reveals).
- [ ] Sin `height`, `width`, `margin`, `top`, `left` ni `font-size` animados.
- [ ] Máscaras con `overflow: hidden` y margen para descendentes.
- [ ] Stagger por palabras `0.05–0.07`; por líneas `0.08–0.12`.
- [ ] Una sola curva de easing.
- [ ] `prefers-reduced-motion: reduce` deja todo visible y estático.
- [ ] Sin `hover` como única vía para leer contenido esencial.
- [ ] Sin `innerHTML` que destruya `em`, `span`, enlaces o atributos.

## React

- [ ] `useLayoutEffect` si se mide o divide texto.
- [ ] Cleanup que revierte el DOM y desconecta observadores.
- [ ] Compatible con StrictMode.
- [ ] Sin `querySelectorAll` global sobre toda la página.
- [ ] Si se usa GSAP: `gsap.context()` + `ctx.revert()` y `ScrollTrigger.kill()`.

## Verificación

- [ ] `pnpm --filter @workspace/enrutados-venezuela typecheck`.
- [ ] Build con `BASE_PATH=/enrutados-venezuela/`.
- [ ] Sin excepciones de consola.
- [ ] Teclado y lector de pantalla: texto completo, sin duplicados.
- [ ] Móvil: sin overflow y sin depender de hover.
- [ ] La animación no retrasa la lectura ni compite con `BusCityStory`.

## Señales de alarma

- El texto aparece con retraso perceptible.
- Hay que esperar a que termine una animación para leer.
- La página se siente como una demo de efectos.
- La animación se repite cada vez que se sube y baja sin intención narrativa.
