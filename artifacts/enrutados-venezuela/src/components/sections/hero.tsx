import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';

export function Hero() {
  const [sceneState, setSceneState] = useState<'initial' | 'entering' | 'ready' | 'transitioning'>(
    'entering',
  );

  /* La secuencia de apertura vuelve a durar 3 s (antes 1,5 s):
     escena oscura → bus → haz de luz a los 1,6 s → texto escalonado 1,7-2,3 s.
     Corre igual con prefers-reduced-motion: el hero es el relato de apertura
     y el resto del sitio conserva su versión suave. */
  useEffect(() => {
    if (sceneState !== 'entering') return;

    const timer = window.setTimeout(() => setSceneState('ready'), 3000);
    return () => window.clearTimeout(timer);
  }, [sceneState]);

  const handlePilotClick = () => {
    setSceneState('transitioning');
  };

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title" data-hero-state={sceneState}>
      <div className="hero-visual reveal" aria-hidden="true">
        <div className="bus-scene">
          <picture>
            {/* AVIF y WebP en dos tamanos: 1344 px para escritorio y 900 px
                para movil. */}
            <source
              type="image/avif"
              srcSet={`${import.meta.env.BASE_URL}hero-movil.avif 900w, ${import.meta.env.BASE_URL}hero.avif 1344w`}
              sizes="100vw"
            />
            <source
              type="image/webp"
              srcSet={`${import.meta.env.BASE_URL}hero-movil.webp 900w, ${import.meta.env.BASE_URL}hero.webp 1344w`}
              sizes="100vw"
            />
            {/* El respaldo apunta a la variante pequena a proposito. WebKit
                descarga el src del img aunque el navegador elija una fuente
                del picture; asi la redundancia queda limitada a la variante
                movil (~26 kB). Chromium no lo hace. */}
            <img
              src={`${import.meta.env.BASE_URL}hero-movil.webp`}
              alt="Autobús urbano iluminado en una escena nocturna"
              className="bus-image"
              width="1344"
              height="756"
              loading="eager"
              fetchPriority="high"
            />
          </picture>
          <div className="bus-scene-overlay" />
        </div>
      </div>
      <div className="wrap hero-grid">
        <div className="hero-copy reveal">
          <span className="eyebrow">Movilidad hecha aquí</span>
          <h1 id="hero-title" tabIndex={-1}>
            Que moverse sea más <em>claro.</em>
          </h1>
          <p className="hero-lede">
            Enrutados deja registro de cada viaje en el transporte público:
            pasajero, chofer y asociación lo consultan y pueden reclamar.
            El dinero nunca pasa por nosotros.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#piloto" data-testid="button-hero-pilot" onClick={handlePilotClick}>
              Quiero iniciar un piloto <ArrowDownRight size={17} />
            </a>
            <a className="button button-quiet" href="#como-funciona" data-testid="link-hero-explanation">
              Conoce cómo funciona <ArrowRight size={16} />
            </a>
          </div>
          <div className="hero-proof">
            <div>
              <strong>PASAJERO</strong>
              <span>consulta y viaja</span>
            </div>
            <div>
              <strong>CHOFER</strong>
              <span>valida el viaje</span>
            </div>
            <div>
              <strong>ASOCIACIÓN</strong>
              <span>entiende la operación</span>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-transition-overlay" aria-hidden="true" />
    </section>
  );
}
