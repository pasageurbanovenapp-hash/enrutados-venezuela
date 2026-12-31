export type EcosystemRole = 'pasajero' | 'conductor' | 'asociacion';

export interface EcosystemActor {
  role: EcosystemRole;
  name: string;
  iconSrc: string;
  /** Frase de contexto. El mockup hace el resto. */
  context: string;
}

export const ecosystemActors: EcosystemActor[] = [
  {
    role: 'pasajero',
    name: 'Pasajero',
    iconSrc: `${import.meta.env.BASE_URL}icons/pasajero.webp`,
    context:
      'Se hace presente en el sistema a través de su app: paga o declara su pago.',
  },
  {
    role: 'conductor',
    name: 'Chofer',
    iconSrc: `${import.meta.env.BASE_URL}icons/conductor.webp`,
    context:
      'Valida con su app lo que el pasajero declara y registra lo que cobra.',
  },
  {
    role: 'asociacion',
    name: 'Asociación',
    iconSrc: `${import.meta.env.BASE_URL}icons/admin.webp`,
    context:
      'Gestiona en la palma de la mano: aprueba recargas, recibe lo que declara su flota y cierra el día.',
  },
];
