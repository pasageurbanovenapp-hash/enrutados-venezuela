import { CONTACT_EMAIL } from './contact';

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: '¿Enrutados ya está disponible para todo el público?',
    answer:
      'Todavía no. Buscamos una asociación para un primer piloto, aprender en campo y ajustar la herramienta a cada operación.',
  },
  {
    question: '¿Esto elimina el pago en efectivo?',
    answer:
      'No. Enrutados no parte de esa promesa. El piloto puede convivir con las formas de pago que ya usa cada asociación; la prioridad es registrar y validar mejor el viaje.',
  },
  {
    question: '¿El dinero pasa por Enrutados?',
    answer:
      'No. Recargas y pasajes van a la cuenta de la asociación; el pago móvil directo al chofer, a la suya; el efectivo se entrega de mano a mano. Nada pasa por cuentas de la plataforma: Enrutados deja constancia; no custodia dinero.',
  },
  {
    question: '¿Y si el pasajero paga por pago móvil directo al chofer?',
    answer:
      'También queda registrado como declaración: el pasajero la hace con la referencia de su comprobante y el chofer la revisa al cerrar su día — confirma lo que reconoce en su banco o la rechaza con motivo. El sistema no valida el pago: da constancia de lo que cada parte declaró. La verdad la tiene el banco del chofer.',
  },
  {
    question: '¿Necesito un teléfono especial o internet perfecto?',
    answer:
      'No buscamos poner una barrera nueva. Trabajamos con teléfonos Android habituales y revisamos junto a cada equipo qué conectividad tienen en sus rutas. La experiencia final se define durante el piloto.',
  },
  {
    question: '¿Qué necesita una asociación para comenzar?',
    answer:
      'Un equipo responsable, una ruta o grupo de unidades para probar y disposición para conversar con nosotros sobre el día a día. El primer paso es una llamada corta para entender la operación.',
  },
  {
    question: '¿Y si un dato no se pudo verificar?',
    answer:
      'El sistema lo declara «no verificado» y muestra el hueco. Jamás presenta un dato faltante como cero, ni como si estuviera bien. Preferimos un vacío honesto que una cifra bonita.',
  },
  {
    question: '¿Cómo conversamos sobre un piloto?',
    answer:
      `Escríbenos desde el formulario o directamente a ${CONTACT_EMAIL}. Cuéntanos tu ciudad, la ruta y cómo trabajan hoy. Te responderemos para coordinar una conversación sin compromiso.`,
  },
];
