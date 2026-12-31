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
    question: '¿Cada viaje queda registrado?',
    answer:
      'Cuando el pasajero, el chofer y la asociación cumplen su rol y declaran lo que corresponde, el sistema registra cada viaje que pasa por Enrutados. Si falta una declaración, el hueco queda visible y no se rellena con una cifra inventada.',
  },
  {
    question: '¿Quedó registrado mi pago?',
    answer:
      'En la app puedes consultar tu saldo y tu historial de viajes. Si pagaste por Pago Móvil directo, la declaración queda como «declarado · pendiente de confirmar» hasta que el chofer la revise.',
  },
  {
    question: '¿Puedo comprar varios viajes por adelantado?',
    answer:
      'Sí. El pasajero puede comprar un paquete de viajes con un Pago Móvil a la cuenta de la asociación. Cada viaje se acredita al abordar con su QR, y la asociación liquida al chofer al final del día.',
  },
  {
    question: '¿Esto elimina el pago en efectivo?',
    answer:
      'No. El piloto convive con el efectivo que ya se usa en la ruta. El objetivo es dejar constancia de lo declarado, no prohibirlo.',
  },
  {
    question: '¿Necesito tener cuenta bancaria para pagar?',
    answer:
      'Para recargar saldo se usa Pago Móvil a la asociación. Si pagas en efectivo no necesitas ninguna, y quien no tiene la app paga de mano a mano.',
  },
  {
    question: '¿Qué pasa si el monto declarado no coincide con el banco?',
    answer:
      'La app muestra los dos montos y no los une. El chofer revisa su banco al cerrar el día y confirma lo que reconoce o lo rechaza con motivo.',
  },
  {
    question: '¿Necesito un teléfono especial o internet perfecto?',
    answer:
      'No buscamos poner una barrera nueva. Trabajamos con teléfonos Android habituales y revisamos junto a cada equipo qué conectividad tienen en sus rutas. La experiencia final se define durante el piloto.',
  },
  {
    question: '¿Qué necesita una asociación para comenzar?',
    answer:
      'Un equipo responsable, una ruta o grupo de unidades para probar, disposición para conversar con nosotros sobre el día a día y compromiso con Enrutados para reforzar la importancia de que cada actor declare lo que corresponde. El primer paso es una llamada corta para entender la operación.',
  },
  {
    question: '¿Y si un dato no se pudo verificar?',
    answer:
      'El sistema lo declara «no verificado» y muestra el hueco. Jamás presenta un dato faltante como cero, ni como si estuviera bien. Preferimos un vacío honesto que una cifra bonita.',
  },
];
