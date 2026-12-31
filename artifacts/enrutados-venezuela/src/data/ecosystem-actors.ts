export type EcosystemRole = 'pasajero' | 'conductor' | 'asociacion';

export interface EcosystemActor {
  role: EcosystemRole;
  name: string;
  tagline: string;
  iconSrc: string;
  /** Frase de contexto. El mockup hace el resto. */
  context: string;
}

export const ecosystemActors: EcosystemActor[] = [
  {
    role: 'pasajero',
    name: 'Pasajero',
    tagline: 'Consulta, paga y viaja',
    iconSrc: `${import.meta.env.BASE_URL}icons/pasajero.webp`,
    context:
      'Se hace presente en el sistema a través de su app: paga o declara su pago.',
  },
  {
    role: 'conductor',
    name: 'Chofer',
    tagline: 'Escanea, valida y sigue',
    iconSrc: `${import.meta.env.BASE_URL}icons/conductor.webp`,
    context:
      'Valida con su app lo que el pasajero declara y registra lo que cobra.',
  },
  {
    role: 'asociacion',
    name: 'Asociación',
    tagline: 'Cuadra y liquida el día',
    iconSrc: `${import.meta.env.BASE_URL}icons/admin.webp`,
    context:
      'Gestiona en la palma de la mano: aprueba recargas, recibe lo que declara su flota y cierra el día.',
  },
];
