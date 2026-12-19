/*
  Problem — sección "El desafío"

  Arquitectura interna (no exportada):

    Problem            — escena lateral (D8): una tarjeta enfocada a la vez
    ├── ActorNode      — tarjeta por actor (Pasajero, Unidad, Asociación)
    └── línea rota     — conexión rota entre actores, dibujada por el scroll

  El scroll jamás se secuestra: la escena traduce el progreso vertical.
  Con movimiento reducido, en móvil o sin JS: la fila completa en reposo.
*/

import { useLayoutEffect, useRef } from 'react';

type Tone = 'cyan' | 'orange' | 'gris';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const suave = (t: number) => t * t * (3 - 2 * t);

/* Ventana de cada tarjeta: entra al centro, se sostiene enfocada y sale
   por la izquierda. TURNO = ENT + SOST mantiene el relevo continuo. */
const TURNO = 0.20;
const ENT = 0.1;
const SOST = 0.1;
const PARK = 0.12;
const INI = 0.08;

export function Problem() {
  const escenaRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const escena = escenaRef.current;
    if (!escena) return;

    const reducirMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
    const movilMQ = window.matchMedia('(max-width: 760px)');
    const cabecera = escena.querySelector<HTMLElement>('.escena-problem__cabecera');
    const cierre = escena.querySelector<HTMLElement>('.escena-problem__cierre');
    const cards = Array.from(escena.querySelectorAll<HTMLElement>('[data-card]'));
    const segs = Array.from(escena.querySelectorAll<HTMLElement>('[data-seg]'));
    const marcas = Array.from(escena.querySelectorAll<HTMLElement>('[data-marca]'));
    if (!cabecera || !cierre) return;

    let activa = false;
    let raf = 0;
    let paso = 444;

    const medir = () => {
      if (cards.length > 1) paso = cards[1].offsetLeft - cards[0].offsetLeft;
    };
    const alCentro = (i: number) => ((cards.length - 1) / 2 - i) * paso;

    const pintar = () => {
      raf = 0;
      const r = escena.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp01(-r.top / Math.max(1, r.height - vh));

      // Cabecera: lee, cede el protagonismo y se retira suave.
      const deriva = suave(clamp01((p - 0.08) / 0.22));
      cabecera.style.transform = `translateX(${-8 * deriva}%)`;
      cabecera.style.opacity = String(1 - 0.85 * deriva);

      // Tarjetas: una sola enfocada a la vez; al final, las tres en fila.
      const fin = INI + 2 * TURNO + ENT + SOST + PARK;
      cards.forEach((c, i) => {
        const ini = INI + i * TURNO;
        const centro = alCentro(i);
        const vw = window.innerWidth;
        let x = 0;
        let op = 1;
        let z = 1;
        if (p < ini) {
          x = centro + 1.1 * vw;
          op = 0;
        } else if (p < ini + ENT) {
          const t = suave((p - ini) / ENT);
          x = centro + (1 - t) * 1.1 * vw;
          z = 2;
        } else if (p < ini + ENT + SOST) {
          x = centro;
          z = 2;
        } else if (p < ini + ENT + SOST + PARK) {
          const t = suave((p - ini - ENT - SOST) / PARK);
          x = centro * (1 - t) - t * 1.1 * vw;
          op = 1 - 0.7 * t;
        } else if (p < fin) {
          x = -1.1 * vw;
          op = 0;
        } else {
          const t = suave(clamp01((p - fin) / 0.14));
          x = -1.1 * vw * (1 - t);
          op = t;
        }
        c.style.transform = `translateX(${x}px)`;
        c.style.opacity = String(op);
        c.style.zIndex = String(z);
      });

      // Línea rota: se dibuja al ritmo del recorrido, en secuencia.
      segs.forEach((s, j) => {
        const ini = 0.15 + j * 0.2;
        s.style.transform = `scaleX(${suave(clamp01((p - ini) / 0.16))})`;
      });
      marcas.forEach((m, j) => {
        m.style.opacity = String(clamp01((p - (0.15 + j * 0.2 + 0.16)) / 0.04));
      });

      // Cierre: cuando la fila ya se está formando.
      const tc = suave(clamp01((p - (fin + 0.04)) / 0.12));
      cierre.style.opacity = String(tc);
      cierre.style.transform = `translateY(${(1 - tc) * 16}px)`;
    };

    const pedir = () => {
      if (!raf) raf = window.requestAnimationFrame(pintar);
    };

    const limpiar = () => {
      [...cards, ...segs, ...marcas, cabecera, cierre].forEach((el) => {
        el.style.transform = '';
        el.style.opacity = '';
        el.style.zIndex = '';
      });
    };

    const activar = () => {
      if (activa) return;
      activa = true;
      escena.classList.add('escena-on');
      medir();
      pintar();
      window.addEventListener('scroll', pedir, { passive: true });
      window.addEventListener('resize', pedir);
    };

    const desactivar = () => {
      if (!activa) return;
      activa = false;
      escena.classList.remove('escena-on');
      window.removeEventListener('scroll', pedir);
      window.removeEventListener('resize', pedir);
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
      limpiar();
    };

    const evaluar = () => {
      if (reducirMQ.matches || movilMQ.matches) desactivar();
      else activar();
    };

    evaluar();
    reducirMQ.addEventListener('change', evaluar);
    movilMQ.addEventListener('change', evaluar);

    return () => {
      desactivar();
      reducirMQ.removeEventListener('change', evaluar);
      movilMQ.removeEventListener('change', evaluar);
    };
  }, []);

  return (
    <section className="section problem-section" aria-labelledby="problem-title">
      <div className="escena-problem" ref={escenaRef}>
        <div className="escena-problem__stage">
          <div className="escena-problem__cabecera wrap">
            <span className="eyebrow">El desafío</span>
            <h2 className="section-title" id="problem-title">
              Hoy, el transporte público urbano opera sin trazabilidad.
            </h2>
            <p className="section-copy" style={{ margin: '28px 0 0' }}>
              Hay movimiento todos los días, pero poca información para
              entenderlo. Sin registros consistentes, la operación pierde
              transparencia, trazabilidad y capacidad de mejora.
            </p>
          </div>

          {/* ── Metáfora visual: nodos desconectados ─────────────────── */}
          <div className="escena-problem__fila">
            {/* La línea atraviesa la fila por detrás; cada segmento se
                dibuja con el scroll. Los rombos marcan las rupturas. */}
            <div className="linea-rota" aria-hidden="true">
              <div className="linea-rota__seg linea-rota__seg--l" data-seg="0" />
              <span className="linea-rota__marca linea-rota__marca--a" data-marca="0" />
              <div className="linea-rota__seg linea-rota__seg--m" data-seg="1" />
              <span className="linea-rota__marca linea-rota__marca--b" data-marca="1" />
              <div className="linea-rota__seg linea-rota__seg--r" data-seg="2" />
            </div>

            <div className="escena-problem__tarjetas">
              <ActorNode
                tone="cyan"
                kicker="Pasajero"
                questions={[
                  '¿Dónde consigo efectivo?',
                  '¿Cuánto pierdo en el cambio?',
                  '¿Quedó registrado mi pago?',
                ]}
              />
              <ActorNode
                tone="orange"
                kicker="Unidad 018 · Ruta 05"
                dataLines={['— sin registro', '— sin respaldo', '— sin evidencia']}
                note="Datos ilustrativos"
              />
              <ActorNode
                tone="gris"
                kicker="Asociación"
                questions={[
                  '¿Cuántas unidades salieron?',
                  '¿Cuántos viajes hicieron?',
                  '¿Dónde están los datos?',
                ]}
              />
            </div>
          </div>

          {/* Cierre narrativo */}
          <div className="escena-problem__cierre">
            <p className="escena-problem__cierre-label">conexión incompleta</p>
            <p className="escena-problem__cierre-texto">
              Los datos existen.{' '}
              <span>Pero no se conectan.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   ActorNode
   Tarjeta visual para cada actor del ecosistema de transporte.
   Soporta dos modos de contenido:
     - questions: preguntas retóricas (Pasajero, Asociación)
     - dataLines: líneas de estado en monospace (Unidad)
   Los textos son recursos narrativos de la interfaz, no datos reales.
───────────────────────────────────────────────────────────────────────────── */
interface ActorNodeProps {
  tone: Tone;
  kicker: string;
  questions?: string[];
  dataLines?: string[];
  note?: string;
}

function ActorNode({ tone, kicker, questions, dataLines, note }: ActorNodeProps) {
  return (
    <article className={`escena-problem__tarjeta escena-problem__tarjeta--${tone}`} data-card>
      <div className="escena-problem__tarjeta-kicker">
        <i aria-hidden="true" />
        {kicker}
      </div>

      {questions && (
        <ul aria-label={`Preguntas representativas de ${kicker} — recursos narrativos de la interfaz`}>
          {questions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
      )}

      {dataLines && (
        <ul aria-label="Estado ilustrativo de la unidad">
          {dataLines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      )}

      {note && <p className="escena-problem__tarjeta-nota">{note}</p>}
    </article>
  );
}
