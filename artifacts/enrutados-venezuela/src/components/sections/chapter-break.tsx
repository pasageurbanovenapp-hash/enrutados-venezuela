/* ═══════════════════════════════════════════════════════════════════════════
   ChapterBreak — Banda visual entre Problem y Audiences
   Imagen de la ciudad nocturna al natural: la banda es puramente visual.
   La imagen tiene un parallax sutil obediente al scroll (dial 4, D8): se
   asoma al pasar; queda fija en móvil y con movimiento reducido (modo calma).
   ═══════════════════════════════════════════════════════════════════════════ */

import { useEffect, useRef } from 'react';

import { usePixelReveal } from '@/hooks/use-pixel-reveal';

export function ChapterBreak() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  /* La ciudad nace oscura y se revela en píxeles al entrar (una sola
     pasada, prototipo validado en prototipos/pixel-swap-city). */
  usePixelReveal(mediaRef, imgRef);

  useEffect(() => {
    /* Modo calma: con prefers-reduced-motion la imagen queda fija (sin
       parallax), igual que en móvil. */
    if (window.matchMedia('(max-width: 680px)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const section = sectionRef.current;
    const img = imgRef.current;
    if (!section || !img) return;

    let raf = 0;

    const pintar = () => {
      raf = 0;
      const r = section.getBoundingClientRect();
      const vh = window.innerHeight;
      /* 0 cuando la banda asoma por abajo; 1 cuando sale por arriba. */
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      img.style.transform = `scale(1.14) translateY(${(p - 0.5) * 8}%)`;
    };

    const pedir = () => {
      if (!raf) raf = window.requestAnimationFrame(pintar);
    };

    pintar();
    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);

    return () => {
      window.removeEventListener('scroll', pedir);
      window.removeEventListener('resize', pedir);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="chapter-break" aria-label="Pausa visual" ref={sectionRef}>
      <div className="chapter-break__media" aria-hidden="true" ref={mediaRef}>
        {/* Banda decorativa: en movil no tiene sentido descargar 1672px.
            El WebP es el original sin recodificar; el AVIF pesa 22% menos. */}
        <picture>
          <source
            type="image/avif"
            srcSet={`${import.meta.env.BASE_URL}images/city-night-movil.avif 900w, ${import.meta.env.BASE_URL}images/city-night.avif 1672w`}
            sizes="100vw"
          />
          <source
            type="image/webp"
            srcSet={`${import.meta.env.BASE_URL}images/city-night-movil.webp 900w, ${import.meta.env.BASE_URL}images/city-night.webp 1672w`}
            sizes="100vw"
          />
          <img
            ref={imgRef}
            src={`${import.meta.env.BASE_URL}images/city-night-movil.webp`}
            alt=""
            loading="lazy"
            fetchPriority="low"
            decoding="async"
          />
        </picture>
      </div>
    </section>
  );
}
