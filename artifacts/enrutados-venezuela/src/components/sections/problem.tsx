/*
  Problem — sección "El desafío"

  Escena pineada de tarjetas. En escritorio, el scroll recorre las tres
  tarjetas mientras el titular queda fijo a la izquierda; en móvil la escena
  se apila y se lee de forma estática.
  Modo calma (prefers-reduced-motion: reduce): sin pin ni coreografía; las
  tarjetas se apilan y se revelan con fundido al entrar en pantalla, como en
  móvil. El titular usa el revelado cinético global (`useKineticText`).
*/

import { useLayoutEffect, useRef } from 'react';

type ActorVariant = 'passenger' | 'unit' | 'association';

interface Actor {
  variant: ActorVariant;
  name: string;
  route?: string;
  questions?: string[];
  data?: string[];
  note?: string;
}

const ACTORS: Actor[] = [
  {
    variant: 'passenger',
    name: 'Pasajero',
    questions: [
      '¿Dónde consigo efectivo?',
      '¿Cuánto pierdo en el cambio?',
      '¿Quedó registrado mi pago?',
    ],
  },
  {
    variant: 'unit',
    name: 'Unidad 018',
    route: 'Ruta 05',
    data: ['sin registro', 'sin respaldo', 'sin evidencia'],
    note: 'Datos ilustrativos',
  },
  {
    variant: 'association',
    name: 'Asociación',
    questions: [
      '¿Cuántas unidades salieron?',
      '¿Cuántos viajes hicieron?',
      '¿Dónde están los datos?',
    ],
  },
];

/* Retrato de fondo por actor: la persona que vive el problema.
   La de asociación conserva su entorno de oficina (original 3:2). */
const PORTRAITS: Record<
  ActorVariant,
  { file: string; width: number; height: number }
> = {
  passenger: { file: 'pasajero.webp', width: 895, height: 1120 },
  unit: { file: 'chofer.webp', width: 895, height: 1120 },
  association: { file: 'asociacion.webp', width: 600, height: 400 },
};

export function Problem() {
  const sceneRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const sticky = scene.querySelector<HTMLElement>('.problem-scene__sticky');
    const cards = Array.from(
      scene.querySelectorAll<HTMLElement>('.actor-card'),
    );
    const cardProgress = scene.querySelector<HTMLElement>(
      '[data-card-progress]',
    );
    if (!sticky || cards.length === 0) return;

    /* Con prefers-reduced-motion no hay pin: queda la pila estática. */
    const pinQuery = window.matchMedia(
      '(min-width: 1000px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)',
    );
    const canObserve = 'IntersectionObserver' in window;
    // La primera tarjeta entra al 15 % del pin, por decisión de diseño.
    // Los relevos (0,36→0,52 y 0,68→0,82) dejan cada tarjeta quieta
    // ~230-260 px de scroll: tiempo de leer sin frenar la escena
    // (medido con tools/mide-escenas2).
    const firstCardEntryProgress = 0.15;

    let pinEnabled = false;
    let revealed = false;
    let queued = false;
    let rafId: number | null = null;
    let revealObserver: IntersectionObserver | null = null;
    let cardObserver: IntersectionObserver | null = null;

    const clamp = (value: number, min: number, max: number) =>
      Math.min(Math.max(value, min), max);

    const smoothstep = (start: number, end: number, value: number) => {
      const progress = clamp((value - start) / (end - start), 0, 1);
      return progress * progress * (3 - 2 * progress);
    };

    const showCardsFrom = (index: number) => {
      cards.slice(index).forEach((card) => card.classList.add('is-visible'));
    };

    const setActiveCard = (index: number) => {
      cards.forEach((card, cardIndex) => {
        const isActive = cardIndex === index;
        card.classList.toggle('is-active', isActive);
        if (isActive && card.classList.contains('is-visible')) {
          card.classList.add('is-text-revealed');
        }
      });
      /* La foto de fondo sigue a la tarjeta activa (una por actor). */
      scene.dataset.actor = ACTORS[index].variant;
    };

    const revealNow = () => {
      if (revealed) return;
      revealed = true;
      scene.classList.add('is-revealed');
      if (pinEnabled) {
        showCardsFrom(1);
        requestUpdate();
      }
    };

    const observeReveal = () => {
      if (!canObserve) {
        revealNow();
        return;
      }

      revealObserver = new IntersectionObserver(
        (entries, observer) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          revealNow();
          observer.disconnect();
          revealObserver = null;
        },
        { threshold: 0.2 },
      );
      revealObserver.observe(sticky);
    };

    const stopObservingCards = () => {
      if (!cardObserver) return;
      cardObserver.disconnect();
      cardObserver = null;
    };

    const observeCards = () => {
      if (pinEnabled || cardObserver) return;
      if (!canObserve) {
        cards.forEach((card) =>
          card.classList.add('is-visible', 'is-text-revealed'),
        );
        return;
      }

      cardObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible', 'is-text-revealed');
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
      );

      cards.forEach((card) => cardObserver?.observe(card));
    };

    const setPin = (enabled: boolean) => {
      if (enabled === pinEnabled) return;
      pinEnabled = enabled;

      if (enabled) {
        stopObservingCards();
        scene.setAttribute('data-pinned', 'true');
        showCardsFrom(1);
        update();
        return;
      }

      scene.removeAttribute('data-pinned');
      scene.removeAttribute('data-actor');
      scene.style.removeProperty('--track');
      scene.style.removeProperty('--parallax');
      cards.forEach((card) => card.classList.remove('is-active'));
      observeCards();
    };

    const update = () => {
      if (!pinEnabled) return;

      const rect = scene.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const stickyHeight = sticky.offsetHeight;
      const outerHeight = scene.offsetHeight;
      const topDocument = rect.top + window.scrollY;

      const parallaxSpan = outerHeight + viewportHeight;
      const parallaxProgress = clamp(
        (window.scrollY - (topDocument - viewportHeight)) / parallaxSpan,
        0,
        1,
      );

      scene.style.setProperty(
        '--parallax',
        (parallaxProgress * 2 - 1).toFixed(4),
      );

      const pinSpan = outerHeight - stickyHeight;
      const pinProgress = pinSpan > 0 ? clamp(-rect.top / pinSpan, 0, 1) : 0;

      if (revealed && pinProgress >= firstCardEntryProgress) {
        cards[0].classList.add('is-visible');
        scene.classList.add('is-card-stage-entered');
      }

      // Ventanas más tardías y más cortas que antes: la tarjeta quieta gana
      // tiempo (sobre todo la primera, que revela sus preguntas) y el relevo
      // ocurre en el último tramo de cada ventana.
      const trackIndex =
        smoothstep(0.36, 0.52, pinProgress) +
        smoothstep(0.68, 0.82, pinProgress);
      const activeIndex = clamp(
        Math.round(trackIndex),
        0,
        cards.length - 1,
      );

      scene.style.setProperty('--track', trackIndex.toFixed(4));
      setActiveCard(activeIndex);
      if (cardProgress) {
        cardProgress.dataset.step = String(activeIndex);
      }
    };

    function requestUpdate() {
      if (!pinEnabled || queued) return;
      queued = true;
      rafId = requestAnimationFrame(() => {
        queued = false;
        rafId = null;
        update();
      });
    }

    const handleResize = () => {
      setPin(pinQuery.matches);
      requestUpdate();
    };

    const handlePinChange = () => {
      handleResize();
    };

    scene.classList.add('reveal-ready');
    observeReveal();

    if (pinQuery.matches) {
      setPin(true);
    } else {
      observeCards();
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', handleResize);
    pinQuery.addEventListener('change', handlePinChange);
    update();

    return () => {
      revealObserver?.disconnect();
      stopObservingCards();
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', handleResize);
      pinQuery.removeEventListener('change', handlePinChange);
      if (rafId !== null) cancelAnimationFrame(rafId);

      scene.classList.remove(
        'reveal-ready',
        'is-revealed',
        'is-card-stage-entered',
      );
      scene.removeAttribute('data-pinned');
      scene.removeAttribute('data-actor');
      scene.style.removeProperty('--track');
      scene.style.removeProperty('--parallax');
      cards.forEach((card) =>
        card.classList.remove('is-active', 'is-visible', 'is-text-revealed'),
      );
      if (cardProgress) cardProgress.dataset.step = '0';
    };
  }, []);

  return (
    <section
      ref={sceneRef}
      className="problem-scene"
      aria-labelledby="problem-title"
    >
      <div className="problem-scene__sticky">
        <div className="problem-scene__bg" aria-hidden="true">
          <div className="problem-scene__photos">
            {ACTORS.map((actor) => {
              const portrait = PORTRAITS[actor.variant];
              return (
                <img
                  key={actor.variant}
                  className="problem-scene__photo"
                  data-actor={actor.variant}
                  src={`${import.meta.env.BASE_URL}images/desafio/${portrait.file}`}
                  alt=""
                  aria-hidden="true"
                  width={portrait.width}
                  height={portrait.height}
                  loading="lazy"
                  decoding="async"
                />
              );
            })}
          </div>
          <div className="problem-scene__grid" />
          <div className="problem-scene__glow problem-scene__glow--cyan" />
          <div className="problem-scene__glow problem-scene__glow--orange" />
        </div>

        <div className="wrap problem-grid">
          <div className="problem-copy">
            <p className="eyebrow" data-problem-reveal>
              El desafío
            </p>
            <h2 className="section-title" id="problem-title">
              Hoy, el transporte público urbano opera sin trazabilidad.
            </h2>
            <p
              className="problem-body"
              data-problem-reveal
            >
              Hay movimiento todos los días, pero poca información para
              entenderlo. Sin registros consistentes, la operación pierde
              transparencia, trazabilidad y capacidad de mejora.
            </p>
          </div>

          <div className="problem-card-stage">
            <div className="problem-card-track">
              {ACTORS.map((actor) => (
                <article
                  key={actor.variant}
                  className={`actor-card actor-card--${actor.variant}`}
                  aria-labelledby={`problem-card-${actor.variant}`}
                >
                  <div className="actor-card__inner">
                    <h3
                      className="actor-card__title"
                      id={`problem-card-${actor.variant}`}
                    >
                      {actor.name}
                      {actor.route && (
                        <span className="actor-card__route">
                          {' '}· {actor.route}
                        </span>
                      )}
                    </h3>

                    {actor.questions && (
                      <ul
                        className="actor-card__questions"
                        aria-label={`Preguntas representativas de ${actor.name}`}
                      >
                        {actor.questions.map((question) => (
                          <li key={question}>{question}</li>
                        ))}
                      </ul>
                    )}

                    {actor.data && (
                      <ul
                        className="actor-card__data"
                        aria-label="Estado ilustrativo de la unidad"
                      >
                        {actor.data.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    )}

                    {actor.note && (
                      <p className="actor-card__note">{actor.note}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div
              className="problem-card-progress"
              aria-hidden="true"
              data-card-progress
              data-step="0"
            >
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
