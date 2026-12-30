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
    titleLines: ['Saber dónde,', 'cómo y cuánto.'],
    copy:
      'El pasajero necesita ubicar las unidades, elegir cómo pagar y consultar su actividad.',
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
      'El chofer necesita cobrar sin perder el ritmo y tener respaldo de su día.',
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
      'La asociación necesita entender la operación del día sin reconstruirla de memoria.',
    role: 'asociacion',
    image: 'asociacion.webp',
    imageWidth: 442,
    imageHeight: 630,
    code: 'ENR-03-ASO',
  },
];
