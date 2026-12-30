import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

import { RouteLine } from '@/components/ui/route-line';
import { useScrollWords } from '@/hooks/use-scroll-words';
import { useTypewriter } from '@/hooks/use-typewriter';

/* ═══════════════════════════════════════════════════════════════════════════
   Journey — "Cada viaje deja registro"
   Muestra la evidencia que queda después del viaje, no el procedimiento de uso.
   ═══════════════════════════════════════════════════════════════════════════ */

interface JourneyEvent {
  time: string;
  label: string;
  text: string;
}

const MOMENTS: JourneyEvent[] = [
  {
    time: '01',
    label: 'VIAJE DIGITAL',
    text: 'Unidad, ruta, hora y tarifa quedan unidas a una validación: el viaje queda completo o no ocurrió.',
  },
  {
    time: '02',
    label: 'EFECTIVO DECLARADO',
    text: 'Quien entrega y quien recibe firman. Si algo no cuadra, la diferencia queda a la vista.',
  },
  {
    time: '03',
    label: 'PAGO MÓVIL DIRECTO',
    text: 'El pasajero declara la referencia y el chofer la revisa al cerrar su día. El registro conserva lo que declaró cada parte.',
  },
  {
    time: '04',
    label: 'CIERRE Y RECIBO',
    text: 'El chofer recibe su recibo del día. Si no le cuadra, reclama con motivo y el recibo se reabre.',
  },
];

type MomentState = 'idle' | 'active' | 'done';

/* ── Hook: detecta cuándo un elemento entra en viewport (one-shot) ────── */
function useInViewOnce<T extends HTMLElement>(threshold = 0.5) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

/* ── Componente raíz ───────────────────────────────────────────────────── */
export function Journey() {
  const [highest, setHighest] = useState(-1);
  const closeRef = useScrollWords<HTMLParagraphElement>();

  const notify = useCallback((index: number) => {
    setHighest((prev) => Math.max(prev, index));
  }, []);

  const stateFor = (index: number): MomentState => {
    if (highest < 0) return 'idle';
    if (index < highest) return 'done';
    if (index === highest) return 'active';
    return 'idle';
  };

  return (
    <section
      className="journey section"
      id="journey"
      aria-labelledby="journey-title"
    >
      <div className="wrap">
        <div className="section-intro reveal">
          <div>
            <span className="eyebrow">Lo que queda</span>
            <h2 className="section-title" id="journey-title">
              Cada viaje deja registro.
            </h2>
          </div>
          <p className="section-copy">
            El sistema no mueve el efectivo. Deja constancia de los viajes
            digitales y de lo que cada persona declara y confirma.
          </p>
        </div>

        <div className="journey-stage reveal">
          <div className="journey-stage__line" aria-hidden="true">
            <RouteLine variant="brand" thickness="strong" />
          </div>

          <div className="journey-moments">
            {MOMENTS.map((moment, index) => (
              <JourneyMoment
                key={moment.time}
                time={moment.time}
                label={moment.label}
                text={moment.text}
                state={stateFor(index)}
                onEnter={() => notify(index)}
              />
            ))}
          </div>
        </div>

        <div className="journey-close reveal">
          <span className="journey-close__badge">
            <span className="journey-close__dot" aria-hidden="true" />
            Registrado
          </span>
          <p className="journey-close__text" ref={closeRef}>El registro no es para ganar: es para entenderse.</p>
        </div>

        <div className="how-it-works__note reveal">
          <p>
            No es conciliación automática ni certificación física del dinero.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ── Momento individual ────────────────────────────────────────────────── */
interface JourneyMomentProps {
  time: string;
  label: string;
  text: string;
  state: MomentState;
  onEnter: () => void;
}

function JourneyMoment({
  time,
  label,
  text,
  state,
  onEnter,
}: JourneyMomentProps) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>(0.5);
  const { split, play, fill, clear } = useTypewriter();

  useLayoutEffect(() => {
    split(ref.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Tecleo por riel: al activarse, el texto se escribe letra a letra;
     al quedar detrás, todo encendido; ocioso, apagado. */
  useEffect(() => {
    if (state === 'active') play(ref.current);
    else if (state === 'done') fill(ref.current);
    else clear(ref.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  useEffect(() => {
    if (inView) onEnter();
  }, [inView, onEnter]);

  return (
    <div ref={ref} className="journey-moment" data-state={state}>
      <span className="journey-moment__dot" aria-hidden="true" />
      <div className="journey-moment__body">
        <span className="journey-moment__time">{time}</span>
        <span className="journey-moment__label" data-type>{label}</span>
        <p className="journey-moment__text" data-type>{text}</p>
      </div>
    </div>
  );
}
