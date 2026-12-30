import { useCallback, useEffect, useRef } from 'react';

/* ═══════════════════════════════════════════════════════════════════════════
   use-typewriter — motor de tecleo de máquina de escribir, compartido.

   Uso:
     const { split, play, fill, clear, stop } = useTypewriter();
     useLayoutEffect(() => split(ref.current), []);
     useEffect(() => { if (activo) play(ref.current); }, [activo]);

   Reglas de la casa:
   - [data-type] marca qué elementos se reparten en letras.
   - prefers-reduced-motion: todo encendido de inmediato, sin tecleo.
   - La limpieza (stop/clear) es idempotente y segura al desmontar.
   ═══════════════════════════════════════════════════════════════════════════ */

const MS_POR_LETRA = 14;
const CLASE_LETRA = 'tw-ch';
const CLASE_ENCENDIDA = 'is-on';

export interface Typewriter {
  /** Reparte el texto de cada [data-type] del árbol en spans-letra. */
  split: (root: HTMLElement | null) => void;
  /** Teclea las letras del árbol, una a una. Idempotente. */
  play: (root: HTMLElement | null) => void;
  /** Enciende todas las letras del árbol de golpe. */
  fill: (root: HTMLElement | null) => void;
  /** Apaga todas las letras del árbol. */
  clear: (root: HTMLElement | null) => void;
  /** Detiene el tecleo en curso. */
  stop: () => void;
}

const letrasDe = (root: HTMLElement): HTMLElement[] => [
  ...root.querySelectorAll<HTMLElement>(`.${CLASE_LETRA}`),
];

export function useTypewriter(): Typewriter {
  const rafRef = useRef<number | null>(null);

  const stop = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const split = useCallback((root: HTMLElement | null) => {
    if (!root) return;
    root.querySelectorAll<HTMLElement>('[data-type]').forEach((el) => {
      if (el.dataset.twSplit === 'true') return;
      el.dataset.twSplit = 'true';
      const texto = el.textContent ?? '';
      el.textContent = '';
      const fragmento = document.createDocumentFragment();
      for (const ch of texto) {
        const span = document.createElement('span');
        span.className = CLASE_LETRA;
        span.textContent = ch;
        fragmento.appendChild(span);
      }
      el.appendChild(fragmento);
    });
  }, []);

  const fill = useCallback((root: HTMLElement | null) => {
    if (!root) return;
    letrasDe(root).forEach((span) => span.classList.add(CLASE_ENCENDIDA));
  }, []);

  const clear = useCallback((root: HTMLElement | null) => {
    if (!root) return;
    letrasDe(root).forEach((span) => span.classList.remove(CLASE_ENCENDIDA));
  }, []);

  const play = useCallback(
    (root: HTMLElement | null) => {
      if (!root) return;
      stop();
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        fill(root);
        return;
      }
      const spans = letrasDe(root);
      if (spans.length === 0) return;
      let typed = 0;
      const startedAt = performance.now();

      const tick = (now: number) => {
        const n = Math.min(spans.length, Math.floor((now - startedAt) / MS_POR_LETRA));
        if (n > typed) {
          for (let i = typed; i < n; i += 1) spans[i].classList.add(CLASE_ENCENDIDA);
          typed = n;
        }
        rafRef.current = n < spans.length ? window.requestAnimationFrame(tick) : null;
      };
      rafRef.current = window.requestAnimationFrame(tick);
    },
    [stop, fill],
  );

  useEffect(() => stop, [stop]);

  return { split, play, fill, clear, stop };
}
