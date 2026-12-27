import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';

export function Hero() {
  const [sceneState, setSceneState] = useState<'initial' | 'entering' | 'ready' | 'transitioning'>(
    'entering',
  );

  /* Secuencia de apertura retimada (24-dic): algo más corta que los 3 s
     anteriores → bus .75 s → haz a 1,2 s → texto 1,3-1,78 s → listo a 2,3 s.
     Modo calma: con prefers-reduced-motion el hero se muestra ya, sin
     secuencia de apertura (el contenido no espera). */
  useEffect(() => {
    if (sceneState !== 'entering') return;

    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduceQuery.matches) {
      setSceneState('ready');
      return;
    }

    const timer = window.setTimeout(() => setSceneState('ready'), 2300);
    const onPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) setSceneState('ready');
    };
    reduceQuery.addEventListener('change', onPreferenceChange);

    return () => {
      window.clearTimeout(timer);
      reduceQuery.removeEventListener('change', onPreferenceChange);
    };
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
          {/* Arquitectura de la promesa (brújula comunicacional): propósito
              en el h1, mecanismo aquí, explicación en el lede. Tres niveles,
              ninguno explica lo que el otro ya dijo. */}
          <p className="hero-sub">
            Cada viaje deja un registro. Cada registro aporta claridad.
          </p>
          <p className="hero-lede">
            Enrutados digitaliza y organiza la información del transporte
            público para facilitar el seguimiento de los viajes y aportar
            mayor claridad a la operación.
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
              <span>gestiona con información</span>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-transition-overlay" aria-hidden="true" />
    </section>
  );
}
