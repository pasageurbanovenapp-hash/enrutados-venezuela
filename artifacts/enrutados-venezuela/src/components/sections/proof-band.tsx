import { useEffect, useRef, useState } from 'react';

export function ProofBand() {
  const bandRef = useRef<HTMLElement>(null);
  const [isLit, setIsLit] = useState(false);

  useEffect(() => {
    const band = bandRef.current;
    if (!band) return;

    /* Modo calma: con prefers-reduced-motion la banda se muestra de una vez,
       sin esperar al scroll ni al pulso. */
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      setIsLit(true);
      return;
    }

    let observer: IntersectionObserver | null = null;

    const observe = () => {
      if (observer) return;
      observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          setIsLit(true);
          observer?.disconnect();
          observer = null;
        },
        { threshold: 0.25 },
      );
      observer.observe(band);
    };

    /* La banda entra después de la escena del bus y se enciende al llegar a
       ella con el scroll, una sola vez. Si al cargar ya está en pantalla (pasa
       en pantallas altas), espera al primer desplazamiento: no debe encenderse
       junto con el hero. */
    const onScroll = () => {
      if (window.scrollY <= 0) return;
      observe();
      window.removeEventListener('scroll', onScroll);
    };

    if (window.scrollY > 0) observe();
    else window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer?.disconnect();
    };
  }, []);

  return (
    <section
      ref={bandRef}
      className={`proof-band${isLit ? ' is-lit' : ''}`}
      aria-label="Enrutados en pocas palabras"
    >
      <div className="wrap proof-inner">
        <span className="proof-lead">Prototipo funcional</span>
        <div className="proof-stat">
          <strong>3 apps</strong>
          <span>pasajero, chofer y asociación</span>
        </div>
        <div className="proof-stat">
          <strong>QR</strong>
          <span>validación sin detener la ruta</span>
        </div>
        <div className="proof-stat">
          <strong>+1.100</strong>
          <span>pruebas automáticas con base de datos real</span>
        </div>
      </div>
    </section>
  );
}
