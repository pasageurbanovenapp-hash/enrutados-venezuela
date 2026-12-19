/*
  Problem — sección "El desafío"

  Arquitectura interna (no exportada):

    Problem            — entrada calmada al entrar en viewport
    ├── ActorNode      — tarjeta por actor (Pasajero, Unidad, Asociación)
    └── línea rota     — conexión rota entre actores, se dibuja después

  Un solo gesto, una sola vez: las tarjetas se asientan en cascada y la
  línea rota se traza. Sin scroll ligado. Con movimiento reducido: la fila
  completa en reposo.
*/

import { useEffect, useRef, useState } from 'react';

type Tone = 'cyan' | 'orange' | 'gris';

export function Problem() {
  const escenaRef = useRef<HTMLDivElement>(null);
  const [isIn, setIsIn] = useState(false);

  useEffect(() => {
    const escena = escenaRef.current;
    if (!escena) return;

    if (!('IntersectionObserver' in window)) {
      setIsIn(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setIsIn(true);
        observer.disconnect();
      },
      { threshold: 0.25 },
    );

    observer.observe(escena);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section problem-section" aria-labelledby="problem-title">
      <div
        ref={escenaRef}
        className={`escena-problem${isIn ? ' is-in' : ''}`}
      >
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
            {/* La línea atraviesa la fila por detrás; sus tramos se dibujan
                después de las tarjetas. Los rombos marcan las rupturas. */}
            <div className="linea-rota" aria-hidden="true">
              <div className="linea-rota__seg linea-rota__seg--l" />
              <span className="linea-rota__marca linea-rota__marca--a" />
              <div className="linea-rota__seg linea-rota__seg--m" />
              <span className="linea-rota__marca linea-rota__marca--b" />
              <div className="linea-rota__seg linea-rota__seg--r" />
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
    <article className={`escena-problem__tarjeta escena-problem__tarjeta--${tone}`}>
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
