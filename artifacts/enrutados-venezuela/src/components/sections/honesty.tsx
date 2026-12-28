import { Handshake, Receipt, Route, Wrench } from 'lucide-react';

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
    text: 'No lo eliminamos: lo sacamos del vehículo, no de la economía. Queda declarado y firmado, pero sigue siendo una entrega en mano.',
  },
  {
    icon: Handshake,
    title: 'Sin custodia ni reparto',
    text: 'Enrutados no custodia dinero ni paga a los choferes. La asociación liquida fuera del sistema y lo declara.',
  },
  {
    icon: Receipt,
    title: 'Declarado no es verificado',
    text: 'Una referencia escrita es una declaración, no una prueba bancaria. El pago directo queda pendiente hasta que el chofer lo confirma.',
  },
  {
    icon: Wrench,
    title: 'Lo que falta antes del piloto',
    text: 'Todavía no opera una ruta real y los documentos legales están en revisión final. La primera asociación se firma al cerrar esos puntos.',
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
            Ya probamos el <strong>flujo completo</strong> en teléfonos reales.
            Lo que importa antes de un piloto es conocer hasta dónde llega el
            sistema y dónde empiezan sus límites.
          </p>
          <p className="honesty-copy" style={{ marginTop: 20 }}>
            No buscamos cambiar la operación de un día para otro; buscamos
            acompañar una evolución gradual, útil y sostenible para pasajeros,
            choferes y organizaciones.
          </p>
          <p className="honesty-copy" style={{ marginTop: 20 }}>
            Enrutados no sustituye la responsabilidad de los actores: les da
            herramientas para ejercerla con más claridad. El pasajero que
            declara lo que corresponde contribuye a que la operación pueda
            auditarse mejor.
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
