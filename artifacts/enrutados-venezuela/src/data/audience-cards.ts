export interface AudienceCard {
  kicker: string;
  /* Líneas del titular aprobado para el boleto de 750; en vertical se leen
     como una sola frase. */
  titleLines: string[];
  copy: string;
  role: 'pasajero' | 'conductor' | 'asociacion';
  image: string;
  imageWidth: number;
  imageHeight: number;
  code: string;
}

export const audienceCards: AudienceCard[] = [
  {
    kicker: 'PASAJERO',
    titleLines: ['Pagar sin', 'buscar cambio.'],
    copy:
      'Viaja con saldo en su teléfono y respaldo de cada pago. Si algo no cuadra, puede reclamarlo.',
    role: 'pasajero',
    image: 'pasajero.webp',
    imageWidth: 440,
    imageHeight: 630,
    code: 'ENR-01-PAS',
  },
  {
    kicker: 'CHOFER',
    titleLines: ['Cobrar y seguir ruta.'],
    copy:
      'Menos cuentas de mano en cada parada y un recibo del día que puede confirmar o reclamar.',
    role: 'conductor',
    image: 'conductor.webp',
    imageWidth: 432,
    imageHeight: 630,
    code: 'ENR-02-CHO',
  },
  {
    kicker: 'ASOCIACIÓN',
    titleLines: ['Saber qué pasó en la ruta.'],
    copy:
      'La operación del día sin reconstruirla de planillas: unidades, efectivo declarado y saldos por confirmar.',
    role: 'asociacion',
    image: 'asociacion.webp',
    imageWidth: 442,
    imageHeight: 630,
    code: 'ENR-03-ASO',
  },
];
