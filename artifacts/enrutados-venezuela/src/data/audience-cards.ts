import {
  ClipboardCheck,
  LayoutDashboard,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';

export interface AudienceCard {
  icon: LucideIcon;
  kicker: string;
  title: string;
  copy: string;
  items: string[];
  role: 'pasajero' | 'conductor' | 'asociacion';
}

export const audienceCards: AudienceCard[] = [
  {
    icon: Smartphone,
    kicker: 'PASAJERO',
    title: 'Pagar sin buscar cambio.',
    copy:
      'Viaja con saldo en su teléfono y respaldo de cada pago. Si algo no cuadra, puede reclamarlo.',
    items: [],
    role: 'pasajero',
  },
  {
    icon: ClipboardCheck,
    kicker: 'CHOFER',
    title: 'Cobrar y seguir ruta.',
    copy:
      'Menos cuentas de mano en cada parada y un recibo del día que puede confirmar o reclamar.',
    items: [],
    role: 'conductor',
  },
  {
    icon: LayoutDashboard,
    kicker: 'ASOCIACIÓN',
    title: 'Saber qué pasó en la ruta.',
    copy:
      'La operación del día sin reconstruirla de planillas: unidades, efectivo declarado y saldos por confirmar.',
    items: [],
    role: 'asociacion',
  },
];
