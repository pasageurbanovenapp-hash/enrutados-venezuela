import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

import { RouteLine } from '@/components/ui/route-line';
import { useTypewriter } from '@/hooks/use-typewriter';

/* ═══════════════════════════════════════════════════════════════════════════
   HowItWorks — El uso del pasajero
   Hermana visual de Journey. Mismo lenguaje, distinto propósito.
   ═══════════════════════════════════════════════════════════════════════════ */

interface Step {
  index: string;
  label: string;
  title: string;
  text: string;
}

const STEPS: Step[] = [
  {
    index: '01',
    label: 'CON SALDO',
    title: 'Recarga y presenta su QR',
    text: 'Carga saldo por Pago Móvil a la asociación o en taquilla; también puede comprar un paquete de viajes por adelantado. Al abordar, el chofer escanea su QR; sin señal también funciona.',
  },
  {
    index: '02',
    label: 'EN EFECTIVO',
    title: 'Paga en efectivo, como siempre',
    text: 'Quien no tiene la app paga de mano a mano. El chofer declara lo que cobró; la entrega a la asociación se firma entre ambos.',
  },
  {
    index: '03',
    label: 'PAGO MÓVIL DIRECTO',
    title: 'Declara su referencia',
    text: 'El pasajero indica banco, monto y referencia en su app. El chofer lo confirma al cerrar su día.',
  },
];

type StepState = 'idle' | 'active' | 'done';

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

export function HowItWorks() {
  const [highest, setHighest] = useState(-1);

  const notify = useCallback((index: number) => {
    setHighest((prev) => Math.max(prev, index));
  }, []);

  const stateFor = (index: number): StepState => {
    if (highest < 0) return 'idle';
    if (index < highest) return 'done';
    if (index === highest) return 'active';
    return 'idle';
  };

  return (
    <section
      className="how-it-works section"
      id="como-funciona"
      aria-labelledby="how-title"
    >
      <div className="wrap">
        <div className="section-intro reveal">
          <div>
            <span className="eyebrow">Sin vueltas</span>
            <h2 className="section-title" id="how-title">
              Una experiencia más ordenada.
            </h2>
          </div>
          <p className="section-copy">
            El pasajero no necesita aprender el sistema. Paga como prefiera:
            con saldo, en efectivo o por Pago Móvil directo. Tres formas de
            pagar, un mismo viaje que queda registrado.
          </p>
        </div>

        <div className="journey-stage reveal">
          <div className="journey-stage__line" aria-hidden="true">
            <RouteLine variant="brand" thickness="strong" />
          </div>

          <div className="journey-moments">
            {STEPS.map((step, index) => (
              <StepMoment
                key={step.index}
                index={step.index}
                label={step.label}
                title={step.title}
                text={step.text}
                state={stateFor(index)}
                onEnter={() => notify(index)}
              />
            ))}
          </div>
        </div>

        <div className="how-it-works__note reveal">
          <p>
            Si se paga con saldo y no hay señal, el teléfono lo envía al volver
            la cobertura. El piloto se adapta a cada asociación.
          </p>
        </div>
      </div>
    </section>
  );
}

interface StepMomentProps {
  index: string;
  label: string;
  title: string;
  text: string;
  state: StepState;
  onEnter: () => void;
}

function StepMoment({
  index,
  label,
  title,
  text,
  state,
  onEnter,
}: StepMomentProps) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>(0.5);
  const { split, play, fill, clear } = useTypewriter();

  useLayoutEffect(() => {
    split(ref.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Tecleo por riel: al activarse, el título y el texto se escriben letra
     a letra; al quedar detrás, todo encendido; ocioso, apagado. */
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
        <span className="journey-moment__time">
          {index} <span aria-hidden="true">/</span> {label}
        </span>
        <h3 className="journey-moment__title" data-type>{title}</h3>
        <p className="journey-moment__text" data-type>{text}</p>
      </div>
    </div>
  );
}