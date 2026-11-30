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
    title: 'Su QR funciona sin señal.',
    copy:
      'Precarga sus códigos cuando tiene cobertura y paga igual cuando no. El viaje queda registrado completo o no ocurrió: nunca un cobro a medias.',
    items: [],
    role: 'pasajero',
  },
  {
    icon: ClipboardCheck,
    kicker: 'CHOFER',
    title: 'Cobrar sin frenar.',
    copy:
      'Escanea el código al abordar y sigue manejando. Si no hay señal, el cobro espera en una cola segura y se envía solo al volver la cobertura.',
    items: [],
    role: 'conductor',
  },
  {
    icon: LayoutDashboard,
    kicker: 'ASOCIACIÓN',
    title: 'Cerrar el día con la foto completa.',
    copy:
      'Un cierre con dos vistas —lo que pasó y lo que se acreditó— que detecta lo que llegó tarde. Reabrirlo exige un motivo, por escrito.',
    items: [],
    role: 'asociacion',
  },
];
