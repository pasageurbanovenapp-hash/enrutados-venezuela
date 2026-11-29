import { useLayoutEffect, type RefObject } from 'react';

import { splitIntoMaskedWords } from '@/lib/kinetic-text';

/**
 * Revelado cinético de titulares y paneles.
 *
 * - Divide cada `.section-title` y `#hero-title` en palabras enmascaradas
 *   (ver `kinetic-text.ts`) y marca su contenedor `.reveal` como `kt-host`
 *   para que el bloque deje de aparecer de golpe y la coreografía pase a
 *   los hijos: eyebrow → líneas del título → copia (ver motion.css).
 * - Observa los `.wipe` y les añade `is-in` al entrar en viewport.
 *
 * Con `prefers-reduced-motion` no se divide ni se observa nada: el texto
 * queda tal cual, visible y estático.
 */
export function useKineticText(rootRef: RefObject<HTMLElement | null>): void {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const titles = Array.from(
      root.querySelectorAll<HTMLElement>('.section-title, #hero-title'),
    );
    const wipes = Array.from(root.querySelectorAll<HTMLElement>('.wipe'));

    root.classList.add('kt-on');

    for (const title of titles) {
      splitIntoMaskedWords(title);
      title.classList.add('kt-cascade');
      title.closest('.reveal')?.classList.add('kt-host');
    }

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.add('is-in');
          el.closest('.reveal.kt-host')?.classList.add('is-in');
          observer.unobserve(el);
        }),
      { threshold: 0.3 },
    );

    /* El clip-path que oculta un .wipe reduce su área visible a cero y el
       IntersectionObserver nunca lo daría por intersectado. Por eso el wipe
       se dispara observando a su padre (caja sin recortar). */
    const wipeObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const host = entry.target as HTMLElement;
          host.querySelectorAll(':scope > .wipe').forEach((wipe) => {
            wipe.classList.add('is-in');
            wipeObserver.unobserve(host);
          });
        }),
      { threshold: 0.2 },
    );

    titles.forEach((title) => observer.observe(title));
    wipes.forEach((wipe) => {
      if (wipe.parentElement) wipeObserver.observe(wipe.parentElement);
    });

    return () => {
      observer.disconnect();
      wipeObserver.disconnect();
    };
  }, [rootRef]);
}
