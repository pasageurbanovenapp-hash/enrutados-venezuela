import { useEffect, useRef, useState } from 'react';

export function ProofBand() {
  const bandRef = useRef<HTMLElement>(null);
  const [isLit, setIsLit] = useState(false);

  useEffect(() => {
    const band = bandRef.current;
    if (!band) return;

    if (!('IntersectionObserver' in window)) {
      setIsLit(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setIsLit(true);
        observer.disconnect();
      },
      { threshold: 0.25 },
    );

    observer.observe(band);
    return () => observer.disconnect();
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
