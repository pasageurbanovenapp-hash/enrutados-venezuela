# Stack: por qué no se copia el boilerplate

El paquete original de `web-text-motion` propone:

```text
gsap@3.12.5
ScrollTrigger@3.12.5
SplitText@3.12.5
lenis@1.1.14
```

## Comprobación real de los CDN

| Recurso | Estado |
|---|---|
| `gsap@3.12.5/dist/gsap.min.js` | 200 |
| `gsap@3.12.5/dist/ScrollTrigger.min.js` | 200 |
| `gsap@3.12.5/dist/SplitText.min.js` | **404** |
| `lenis@1.1.14/dist/lenis.min.js` | 200 |

`SplitText@3.12.5` no está publicado en ese CDN. El boilerplate no arranca tal
cual.

## Si se necesita GSAP

- Instalar por npm, no cargar scripts globales en la landing.
- Usar una versión con `SplitText` público (**3.13+** verificado; 3.14 también).
- Verificar la licencia aplicable antes de distribuir.
- Registrar plugins una sola vez.
- Montar en `useLayoutEffect`/`useGSAP` y revertir al desmontar.

## Lenis

No se añade por defecto. Enrutados ya tiene:

- una sección sticky con la escena bus → ciudad;
- scroll por secciones;
- navegación por anclas;
- un iframe con su propio canvas.

Un scroll suave global compite con ese sistema y puede introducir desfases en
móvil. Solo considerarlo si se pide explícitamente y después de probar la escena
con él.

## Decisión para Enrutados

Preferir CSS + React + `IntersectionObserver`. GSAP solo para un efecto que no
pueda resolverse con el sistema actual y con una razón narrativa concreta.
