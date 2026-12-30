/*
  Audiences — "La ruta mejora cuando todos tienen claridad."

  Escena pineada (mismo patrón que El desafío):

    halo LightRays (esquina superior derecha)
      → el título entra desde la izquierda
      → luego el argumento, también desde la izquierda
      → carrusel de los tres boletos, uno a la vez, con tecleo por letra

  El boleto es el diseño final de 750 × 342: retrato a la derecha, talón con
  código de barras y muescas. En móvil (≤760 px) el carrusel se oculta y se
  muestran los tres boletos verticales apilados.

  El scroll es el único control: el progreso se mide sobre toda la escena
  (entrada + pin). En móvil, poca altura o movimiento reducido (modo calma)
  queda la pila estática: halo fijo, sin pin ni tecleo.
*/

import { Fragment, useLayoutEffect, useRef } from 'react';

import LightRays from '@/components/ui/light-rays';
import { audienceCards, type AudienceCard } from '@/data/audience-cards';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const suave = (t: number) => t * t * (3 - 2 * t);
const tramo = (p: number, a: number, b: number) =>
  suave(clamp01((p - a) / (b - a)));

/* Ventanas de la escena, en progreso total (0 = la escena empieza a entrar).
   El halo ya no tiene ventana: está encendido siempre. Las quietudes entre
   relevos se midieron en px de scroll (tools/mide-escenas2): cada boleto
   necesita ~230 px quietos para que su tecleo termine antes de rotar; es el
   punto dulce entre ritmo y lectura. */
const TITULO = [0.06, 0.2] as const;
const ARGUMENTO = [0.16, 0.3] as const;
const TARJETAS = [0.34, 0.42] as const;
const RELEVO_1 = [0.52, 0.6] as const;
const RELEVO_2 = [0.72, 0.8] as const;
const CARTAS_DESDE = 0.42;

/* Tecleo: una letra cada 14 ms (~1,7-2 s por boleto): visible pero siempre
   completo antes de que arranque el relevo siguiente. */
const MS_POR_LETRA = 14;

/* Iconos del boleto final, tomados del prototipo aprobado. */
function RoleIcon({ role }: { role: AudienceCard['role'] }) {
  if (role === 'pasajero') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <rect x="7" y="2.5" width="10" height="19" rx="2" />
        <path d="M11 18.5h2" />
      </svg>
    );
  }

  if (role === 'conductor') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <rect x="5.5" y="4" width="13" height="17" rx="2" />
        <path d="M9 4.5h6v3H9z" />
        <path d="M9 11h6M9 15h4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </svg>
  );
}

export function Audiences() {
  const sceneRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const sticky = scene.querySelector<HTMLElement>('.aud-scene__sticky');
    const slides = Array.from(scene.querySelectorAll<HTMLElement>('.aud-slide'));
    const cards = Array.from(scene.querySelectorAll<HTMLElement>('.aud-card'));
    const dots = Array.from(scene.querySelectorAll<HTMLElement>('.aud-dot'));
    if (!sticky || slides.length === 0) return;

    /* Modo calma: con prefers-reduced-motion no hay pin ni relevo. */
    const pinQuery = window.matchMedia(
      '(min-width: 1000px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)',
    );

    let pinEnabled = false;
    let queued = false;
    let rafId: number | null = null;
    let activeIndex = -1;
    let typingRaf: number | null = null;
    let typed = 0;
    let typedAt = 0;
    let spansByCard: HTMLElement[][] = [];

    /* Reparte el texto de cada boleto (tipo, titular y copia) en letras. Los
       nodos de texto se reemplazan por spans en el mismo lugar; los saltos de
       línea del titular (<br>) se quedan intactos. */
    const prepararTecleo = () => {
      spansByCard = cards.map((card) => {
        const out: HTMLElement[] = [];
        card.querySelectorAll<HTMLElement>('[data-type]').forEach((el) => {
          const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
          const textNodes: Text[] = [];
          let node = walker.nextNode();
          while (node) {
            textNodes.push(node as Text);
            node = walker.nextNode();
          }
          textNodes.forEach((textNode) => {
            const text = textNode.textContent ?? '';
            if (!text) return;
            const fragment = document.createDocumentFragment();
            for (const ch of text) {
              const span = document.createElement('span');
              span.className = 'aud-ch';
              span.textContent = ch;
              fragment.appendChild(span);
              out.push(span);
            }
            textNode.replaceWith(fragment);
          });
        });
        return out;
      });
    };

    const clearTyping = (index: number) => {
      const spans = spansByCard[index];
      if (!spans) return;
      for (const span of spans) span.classList.remove('is-on');
    };

    const startTyping = (index: number) => {
      const spans = spansByCard[index];
      if (!spans) return;
      clearTyping(index);
      typed = 0;
      typedAt = performance.now();
      if (typingRaf) cancelAnimationFrame(typingRaf);

      const tick = (now: number) => {
        const n = Math.min(
          spans.length,
          Math.floor((now - typedAt) / MS_POR_LETRA),
        );
        if (n > typed) {
          for (let i = typed; i < n; i += 1) spans[i].classList.add('is-on');
          typed = n;
        }
        typingRaf = n < spans.length ? requestAnimationFrame(tick) : null;
      };
      typingRaf = requestAnimationFrame(tick);
    };

    const setActive = (next: number) => {
      if (next === activeIndex) return;
      if (activeIndex >= 0) clearTyping(activeIndex);
      activeIndex = next;
      slides.forEach((slide, i) =>
        slide.classList.toggle('is-active', i === next),
      );
      dots.forEach((dot, i) => dot.classList.toggle('is-on', i === next));
      if (next >= 0) startTyping(next);
      else if (typingRaf) {
        cancelAnimationFrame(typingRaf);
        typingRaf = null;
      }
    };

    const update = () => {
      if (!pinEnabled) return;
      const rect = scene.getBoundingClientRect();
      const total = Math.max(1, scene.offsetHeight);
      const p = clamp01((window.innerHeight - rect.top) / total);

      /* El halo ya no depende del scroll: está encendido siempre. */
      scene.style.setProperty('--aud-title', tramo(p, TITULO[0], TITULO[1]).toFixed(4));
      scene.style.setProperty(
        '--aud-copy',
        tramo(p, ARGUMENTO[0], ARGUMENTO[1]).toFixed(4),
      );
      scene.style.setProperty(
        '--aud-stage',
        tramo(p, TARJETAS[0], TARJETAS[1]).toFixed(4),
      );

      const track =
        tramo(p, RELEVO_1[0], RELEVO_1[1]) + tramo(p, RELEVO_2[0], RELEVO_2[1]);
      scene.style.setProperty('--aud-track', track.toFixed(4));

      setActive(
        p >= CARTAS_DESDE
          ? Math.min(slides.length - 1, Math.round(track))
          : -1,
      );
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

    const setPin = (enabled: boolean) => {
      if (enabled === pinEnabled) return;
      pinEnabled = enabled;
      if (enabled) {
        scene.setAttribute('data-pinned', 'true');
        update();
        return;
      }
      scene.removeAttribute('data-pinned');
      for (const name of [
        '--aud-title',
        '--aud-copy',
        '--aud-stage',
        '--aud-track',
      ]) {
        scene.style.removeProperty(name);
      }
      setActive(-1);
    };

    const handleResize = () => {
      setPin(pinQuery.matches);
      requestUpdate();
    };

    prepararTecleo();
    if (pinQuery.matches) setPin(true);

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', handleResize);
    pinQuery.addEventListener('change', handleResize);
    update();

    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', handleResize);
      pinQuery.removeEventListener('change', handleResize);
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (typingRaf) cancelAnimationFrame(typingRaf);
    };
  }, []);

  return (
    <section
      className="aud-scene"
      id="para-quien"
      aria-labelledby="audience-title"
      ref={sceneRef}
    >
      <div className="aud-scene__sticky">
        <div className="aud-scene__halo" aria-hidden="true">
          <LightRays
            raysOrigin="top-right"
            tilt={60}
            raysColor="#8fe8ff"
            raysSpeed={0.5}
            lightSpread={0.6}
            rayLength={2.6}
            rayDensity={1}
            raySharpness={0.35}
            glow={0.9}
            haze={0.3}
            atmosphere={0.8}
            intensity={0.9}
            fadeDistance={1}
            saturation={1}
            followMouse={false}
            cursorShadow={false}
            clickPulse={false}
            intro={false}
            maxDevicePixelRatio={1.5}
          />
        </div>

        <div className="wrap aud-scene__inner">
          <div className="aud-scene__copy">
            <div className="aud-scene__title">
              <span className="eyebrow">Un mismo recorrido</span>
              <h2 className="aud-scene__heading" id="audience-title">
                La ruta mejora cuando todos tienen claridad.
              </h2>
            </div>
            <p className="section-copy aud-scene__arg">
              Pasajero, chofer y asociación participan en una misma ruta, pero
              cada uno necesita algo distinto para que el recorrido funcione
              mejor.
            </p>
          </div>

          <div className="aud-stage">
            <div className="aud-track">
              {audienceCards.map((card, index) => {
                const number = String(index + 1).padStart(2, '0');
                const horizontalCode = card.code.split('-').join(' - ');
                const titleId = `aud-boleto-${card.role}`;

                return (
                  <div className="aud-slide" key={card.role}>
                    <article
                      className="aud-card"
                      data-role={card.role}
                      aria-labelledby={titleId}
                    >
                      <div className="aud-boleto">
                        <div className="aud-boleto__main">
                          <div className="aud-boleto__content">
                            <div className="aud-boleto__header">
                              <div
                                className="aud-boleto__logo"
                                aria-hidden="true"
                              >
                                <span className="aud-boleto__icon">
                                  <RoleIcon role={card.role} />
                                </span>
                                <span className="aud-boleto__wordmark">
                                  ENRUTADOS
                                </span>
                              </div>
                              <span className="aud-boleto__type" data-type>
                                {card.kicker}
                              </span>
                            </div>

                            <div className="aud-boleto__text">
                              <h3
                                className="aud-boleto__title"
                                id={titleId}
                                data-type
                              >
                                {card.titleLines.map((line, lineIndex) => (
                                  <Fragment key={line}>
                                    {lineIndex > 0 && <br />}
                                    {line}
                                  </Fragment>
                                ))}
                              </h3>
                              <p className="aud-boleto__subtitle" data-type>
                                {card.copy}
                              </p>
                            </div>
                          </div>

                          <div className="aud-boleto__photo">
                            <img
                              src={`${import.meta.env.BASE_URL}images/personas/${card.image}`}
                              alt=""
                              width={card.imageWidth}
                              height={card.imageHeight}
                              loading="eager"
                              decoding="async"
                              aria-hidden="true"
                            />
                          </div>

                          <div
                            className="aud-boleto__perforation"
                            aria-hidden="true"
                          >
                            <div className="aud-boleto__perf-line" />
                          </div>
                        </div>

                        <div
                          className="aud-boleto__stub"
                          aria-hidden="true"
                        >
                          <div className="aud-boleto__barcode-rot">
                            <div className="aud-boleto__barcode" />
                            <div className="aud-boleto__barcode-id">
                              {horizontalCode}
                            </div>
                          </div>
                          <div className="aud-boleto__admit">
                            <div className="aud-boleto__admit-text">
                              BOLETO
                            </div>
                            <div className="aud-boleto__admit-num">
                              {number}
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>

            <div className="aud-dots" aria-hidden="true">
              {audienceCards.map((card) => (
                <span className="aud-dot" key={card.kicker} />
              ))}
            </div>
          </div>

          <div className="aud-mobile">
            {audienceCards.map((card, index) => {
              const number = String(index + 1).padStart(2, '0');
              const titleId = `aud-boleto-vertical-${card.role}`;

              return (
                <div
                  className="aud-vertical"
                  data-role={card.role}
                  key={`vertical-${card.role}`}
                >
                  <article
                    className="aud-vertical__ticket"
                    aria-labelledby={titleId}
                  >
                    <div className="aud-vertical__main">
                      <div className="aud-vertical__content">
                        <div className="aud-vertical__header">
                          <div
                            className="aud-vertical__logo"
                            aria-hidden="true"
                          >
                            <span className="aud-vertical__icon">
                              <RoleIcon role={card.role} />
                            </span>
                            <span className="aud-vertical__wordmark">
                              Enrutados
                            </span>
                          </div>
                          <span className="aud-vertical__type">
                            {card.kicker}
                          </span>
                        </div>

                        <h3
                          className="aud-vertical__title"
                          id={titleId}
                        >
                          {card.titleLines.join(' ')}
                        </h3>
                        <p className="aud-vertical__copy">{card.copy}</p>

                        <div className="aud-vertical__portrait">
                          <img
                            src={`${import.meta.env.BASE_URL}images/personas/${card.image}`}
                            alt=""
                            width={card.imageWidth}
                            height={card.imageHeight}
                            loading="eager"
                            decoding="async"
                            aria-hidden="true"
                          />
                        </div>
                      </div>

                      <div
                        className="aud-vertical__perforation"
                        aria-hidden="true"
                      >
                        <div className="aud-vertical__perf-line" />
                      </div>
                    </div>

                    <div className="aud-vertical__stub" aria-hidden="true">
                      <div className="aud-vertical__barcode-container">
                        <div className="aud-vertical__barcode" />
                        <div className="aud-vertical__barcode-id">
                          {card.code}
                        </div>
                      </div>
                      <div className="aud-vertical__admit">
                        <div className="aud-vertical__admit-text">
                          Boleto
                        </div>
                        <div className="aud-vertical__admit-num">
                          {number}
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
