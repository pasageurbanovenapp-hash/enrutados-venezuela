import { Handshake, Receipt, Route, TrendingUp, Wrench } from 'lucide-react';

import { useScrollWords } from '@/hooks/use-scroll-words';

interface HonestyPoint {
  icon: typeof Route;
  title: string;
  text: string;
}

const POINTS: HonestyPoint[] = [
  {
    icon: Route,
    title: 'El efectivo se queda',
    text: 'No lo eliminamos: lo sacamos del vehículo, no de la economía. Se declara al subir y se firma al entregar.',
  },
  {
    icon: Handshake,
    title: 'Pensado para la calle',
    text: 'Datos caros y señal inestable son la regla. Los cobros sin conexión se sincronizan solos, sin duplicar ni perder uno.',
  },
  {
    icon: TrendingUp,
    title: 'Sin custodia de dinero',
    text: 'Recargas y pasajes van directo a la cuenta de la asociación; el pago móvil directo, a la del chofer. En ningún caso pasa por nosotros: lo registramos; no tocamos un bolívar.',
  },
  {
    icon: Receipt,
    title: 'El pago directo también queda escrito',
    text: 'Cuando el pasajero paga por pago móvil directo al chofer, puede declararlo con la referencia de su comprobante. El chofer lo revisa al cerrar su día y confirma lo que reconoce en su banco — o lo rechaza con motivo. El sistema no valida el pago: da constancia de lo que cada parte declaró.',
  },
  {
    icon: Wrench,
    title: 'Lo que falta',
    text: 'Todavía no opera una ruta real. Eso solo lo hace el piloto, con una asociación que quiera intentarlo.',
  },
];

export function Honesty() {
  const copyRef = useScrollWords<HTMLParagraphElement>();

  return (
    <section className="honesty section" aria-labelledby="honesty-title">
      <div className="wrap honesty-grid">
        <div className="reveal">
          <span className="eyebrow">Hablemos claro</span>
          <h2 className="section-title" id="honesty-title">
            Lo que ya probamos y lo que falta.
          </h2>
        </div>

        <div className="reveal">
          <p className="honesty-copy" ref={copyRef}>
            Enrutados es un <strong>prototipo funcional</strong>: cobro con QR,
            cobros sin señal, efectivo declarado, cierre diario y liquidación
            con reclamo están implementados y probados. Los respaldan más de
            1.100 pruebas automáticas y pruebas en teléfonos reales.
          </p>
          <p className="honesty-copy" style={{ marginTop: 20 }}>
            No buscamos cambiar la operación de un día para otro; buscamos
            acompañar una evolución gradual, útil y sostenible para pasajeros,
            choferes y organizaciones.
          </p>

          <ul className="honesty-points">
            {POINTS.map((point) => {
              const Icon = point.icon;
              return (
                <li className="honesty-point" key={point.title}>
                  <span className="honesty-point__icon">
                    <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div className="honesty-point__body">
                    <strong>{point.title}</strong>
                    <p>{point.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
