/*
  Audiences — "La ruta mejora cuando todos tienen claridad."

  Escena pineada (mismo patrón que El desafío):

    halo LightRays (esquina superior derecha)
      → el título entra desde la izquierda
      → luego el argumento, también desde la izquierda
      → carrusel de las tres tarjetas, una a la vez, con tecleo por letra

  El scroll es el único control: el progreso se mide sobre toda la escena
  (entrada + pin). En móvil, poca altura o movimiento reducido (modo calma)
  queda la pila estática: halo fijo, sin tecleo.
*/

import { useLayoutEffect, useRef } from 'react';

import LightRays from '@/components/ui/light-rays';
import { audienceCards } from '@/data/audience-cards';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const suave = (t: number) => t * t * (3 - 2 * t);
const tramo = (p: number, a: number, b: number) =>
  suave(clamp01((p - a) / (b - a)));

/* Ventanas de la escena, en progreso total (0 = la escena empieza a entrar).
   El halo ya no tiene ventana: está encendido siempre. Las quietudes entre
   relevos se midieron en px de scroll (tools/mide-escenas2): cada tarjeta
   necesita ~230 px quietos para que su tecleo (~1,7 s) termine antes de
   rotar; es el punto dulce entre ritmo y lectura. */
const TITULO = [0.06, 0.2] as const;
const ARGUMENTO = [0.16, 0.3] as const;
const TARJETAS = [0.34, 0.42] as const;
const RELEVO_1 = [0.52, 0.6] as const;
const RELEVO_2 = [0.72, 0.8] as const;
const CARTAS_DESDE = 0.42;

/* Tecleo: una letra cada 14 ms (~1,7-2 s por tarjeta): visible pero siempre
   completo antes de que arranque el relevo siguiente. */
const MS_POR_LETRA = 14;

/* ── Forma de boleto ──────────────────────────────────────────────────────
   Solo la silueta del TearTicket de React Bits (sin rasgado ni tilt): rectángulo
   redondeado, muescas arriba y abajo en la línea de corte y una fila de
   perforaciones que separa el cuerpo del talón. Se calcula en px con el tamaño
   real de la tarjeta (los arcos no se pueden estirar de forma no uniforme). */
const f2 = (v: number) => (Math.round(v * 100) / 100).toString();
const arcTo = (r: number, sweep: 0 | 1, u: number, v: number) =>
  `A${f2(r)} ${f2(r)} 0 0 ${sweep} ${f2(u)} ${f2(v)}`;

const ticketShape = (
  w: number,
  h: number,
  s: number,
  holes = 10,
  hole = 8,
  notch = 6,
  radius = 24,
) => {
  const x = w - s;
  const hr = hole / 2;
  const span = h - 2 * notch;
  const bridge = Math.max(2, (span - holes * hole) / (holes + 1));
  const y0 = (i: number) => notch + i * (bridge + hole);

  let body = `M${f2(radius)} 0L${f2(x - notch)} 0${arcTo(notch, 0, x, notch)}`;
  for (let i = 0; i <= holes; i += 1) {
    const y1 = y0(i) + bridge;
    body += `L${f2(x)} ${f2(y1)}`;
    if (i < holes) body += arcTo(hr, 0, x, y1 + hole);
  }
  body += arcTo(notch, 0, x - notch, h);
  body += `L${f2(radius)} ${f2(h)}${arcTo(radius, 1, 0, h - radius)}L0 ${f2(radius)}${arcTo(radius, 1, radius, 0)}Z`;

  let stub = `M${f2(x + notch)} 0L${f2(w - radius)} 0${arcTo(radius, 1, w, radius)}L${f2(w)} ${f2(h - radius)}${arcTo(radius, 1, w - radius, h)}L${f2(x + notch)} ${f2(h)}${arcTo(notch, 0, x, h - notch)}`;
  for (let i = holes; i >= 0; i -= 1) {
    const top = y0(i);
    stub += `L${f2(x)} ${f2(top)}`;
    if (i > 0) stub += arcTo(hr, 0, x, top - hole);
  }
  stub += `${arcTo(notch, 0, x + notch, 0)}Z`;

  return `${body} ${stub}`;
};

export function Audiences() {
  const sceneRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const sticky = scene.querySelector<HTMLElement>('.aud-scene__sticky');
    const cards = Array.from(scene.querySelectorAll<HTMLElement>('.aud-card'));
    const dots = Array.from(scene.querySelectorAll<HTMLElement>('.aud-dot'));
    if (!sticky || cards.length === 0) return;

    /* Modo calma: con prefers-reduced-motion no hay pin ni tecleo. */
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

    /* Reparte el texto de cada tarjeta (kicker, título, copia) en letras. */
    const prepararTecleo = () => {
      spansByCard = cards.map((card) => {
        const out: HTMLElement[] = [];
        card.querySelectorAll<HTMLElement>('[data-type]').forEach((el) => {
          const texto = el.textContent ?? '';
          el.textContent = '';
          for (const ch of texto) {
            const span = document.createElement('span');
            span.className = 'aud-ch';
            span.textContent = ch;
            el.appendChild(span);
            out.push(span);
          }
        });
        return out;
      });
    };

    /* Recorta cada tarjeta con la silueta de boleto y dibuja su contorno. */
    const rebuildShapes = () => {
      cards.forEach((card) => {
        const stub = card.querySelector<HTMLElement>('.aud-card__stub');
        const svg = card.querySelector<SVGSVGElement>('.aud-card__outline');
        const path = svg?.querySelector('path');
        if (!stub || !svg || !path) return;

        const w = card.offsetWidth;
        const h = card.offsetHeight;
        const s = stub.offsetWidth;
        if (w < 240 || h < 120 || s < 40) return;

        const d = ticketShape(w, h, s);
        card.style.clipPath = `path('${d}')`;
        svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
        path.setAttribute('d', d);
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
          for (let i = typed; i < n; i++) spans[i].classList.add('is-on');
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
      cards.forEach((card, i) => card.classList.toggle('is-active', i === next));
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
          ? Math.min(cards.length - 1, Math.round(track))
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
      rebuildShapes();
      requestUpdate();
    };

    prepararTecleo();
    rebuildShapes();
    const shapeObserver = new ResizeObserver(() => rebuildShapes());
    cards.forEach((card) => shapeObserver.observe(card));

    if (pinQuery.matches) setPin(true);

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', handleResize);
    pinQuery.addEventListener('change', handleResize);
    update();

    return () => {
      shapeObserver.disconnect();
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
                const Icon = card.icon;
                return (
                  <div className="aud-slide" key={card.kicker}>
                    <article className="aud-card" data-role={card.role}>
                      <div className="aud-card__body">
                        <header className="aud-card__head">
                          <div className="aud-card__icon">
                            <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                          </div>
                        </header>

                        <span className="aud-card__kicker" data-type>
                          {card.kicker}
                        </span>
                        <h3 data-type>{card.title}</h3>
                        <p data-type>{card.copy}</p>
                      </div>

                      <div className="aud-card__stub" aria-hidden="true">
                        <span className="aud-card__num mono">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>

                      {/* Retrato del actor (recorte del grupo, fondo
                          transparente). Ilustrativo: el kicker ya nombra al
                          rol, así que queda fuera del árbol accesible. */}
                      <img
                        className="aud-card__persona"
                        src={`${import.meta.env.BASE_URL}images/personas/${card.image}`}
                        alt=""
                        aria-hidden="true"
                        width="700"
                        height="941"
                        loading="lazy"
                        decoding="async"
                      />

                      <svg
                        className="aud-card__outline"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path d="" />
                      </svg>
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
        </div>
      </div>
    </section>
  );
}
