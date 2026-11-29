import { useLayoutEffect, useRef, type RefObject } from 'react';

import { splitIntoMaskedWords } from '@/lib/kinetic-text';

/**
 * Énfasis palabra a palabra atado al scroll: las palabras del elemento pasan
 * de tenues a plenas a medida que el bloque sube por el viewport. Es una
 * función pura de la posición de scroll (reversible y determinista), no un
 * temporizador.
 *
 * Con `prefers-reduced-motion` no se toca nada: texto pleno y estático.
 */
export function useScrollWords<T extends HTMLElement>(): RefObject<T | null> {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    splitIntoMaskedWords(el);
    el.classList.add('kt-scroll-words');
    const words = Array.from(el.querySelectorAll<HTMLElement>('.kt-wi'));

    let raf = 0;

    const paint = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      /* 0 cuando el bloque asoma por abajo; 1 cuando su borde superior
         alcanza el 45% del viewport. */
      const progress = Math.min(
        1,
        Math.max(0, (vh * 0.88 - rect.top) / (vh * 0.43)),
      );
      const total = words.length;
      words.forEach((word, i) => {
        const local = Math.min(1, Math.max(0, progress * total - i));
        word.style.opacity = String(0.18 + 0.82 * local);
      });
    };

    const requestPaint = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener('scroll', requestPaint, { passive: true });
    window.addEventListener('resize', requestPaint);

    return () => {
      window.removeEventListener('scroll', requestPaint);
      window.removeEventListener('resize', requestPaint);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return ref;
}
