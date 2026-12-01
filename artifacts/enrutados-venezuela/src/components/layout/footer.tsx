import { useEffect, useRef } from 'react';

import { Brand } from '@/components/layout/brand';

export function Footer() {
  const revealWrapRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const host = revealWrapRef.current;
    const el = revealRef.current;
    if (!host || !el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.clipPath = 'none';
      return;
    }

    let raf = 0;

    const paint = () => {
      raf = 0;
      const rect = host.getBoundingClientRect();
      const vh = window.innerHeight;
      /* 0 cuando el bloque asoma por abajo; 1 cuando su parte superior
         alcanza el 55% del viewport. Es reversible y no usa temporizador. */
      const progress = Math.min(
        1,
        Math.max(0, (vh * 0.95 - rect.top) / (vh * 0.26)),
      );
      el.style.clipPath = `inset(${((1 - progress) * 100).toFixed(2)}% 0 0 0)`;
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

  return (
    <footer className="footer">
      <div className="wrap footer-reveal-wrap" ref={revealWrapRef}>
        <p className="footer-reveal" ref={revealRef}>
          Que moverse sea más claro.
        </p>
      </div>

      <div className="wrap footer-row">
        <Brand />
        <span>Prototipo venezolano para movernos mejor.</span>
        <div className="footer-links">
          <a href="#inicio" data-testid="link-footer-home">
            Inicio
          </a>
          <a href="#preguntas" data-testid="link-footer-faq">
            Preguntas frecuentes
          </a>
          <a href="mailto:pilotos@enrutados.ve" data-testid="link-footer-contact">
            Contacto
          </a>
        </div>
      </div>
    </footer>
  );
}
