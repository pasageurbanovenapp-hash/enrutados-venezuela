export interface ContactChannel {
  type: 'email' | 'whatsapp';
  label: string;
  href: string;
  display: string;
}

/* ── Datos centralizados ──────────────────────────────────────────────── */

export const CONTACT_EMAIL = 'urbanpassage.mvp2025@gmail.com';

/**
 * Número de WhatsApp en formato E.164 sin el "+".
 * +58 414 471 9804 → "584144719804"
 */
export const CONTACT_WHATSAPP_NUMBER = '584144719804';

/* ── Identificación fiscal y documentos legales ────────────────────────── */

/**
 * RIF del responsable, visible en publicidad digital (Providencia
 * SNAT/2026/00080, G.O. 43.435). CANDIDATO calculado desde la cédula del
 * responsable con el algoritmo del SENIAT (V-16502533 → verificador 4):
 * EL RESPONSABLE DEBE CONFIRMARLO contra su documento antes de publicar.
 * Un RIF equivocado es peor que ninguno.
 */
export const RIF_NUMBER = 'V-16502533-0';

/**
 * Documentos legales servidos desde esta propia landing (dominio público del sitio).
 * El enlace anterior apuntaba al repositorio privado de código y daba 404 a los
 * visitantes externos. Estas páginas las genera `scripts/generar-legales.mjs`
 * desde los canónicos 2.0, sin exponer auditorías internas ni el repo privado.
 * Mientras los canónicos tengan el marcador BORRADOR, las páginas y los enlaces
 * del footer se identifican explícitamente como borradores en revisión.
 */
export const LEGAL_PRIVACY_URL = `${import.meta.env.BASE_URL}legal/privacidad.html`;
export const LEGAL_TERMS_URL = `${import.meta.env.BASE_URL}legal/terminos.html`;

/* ── Mensajes pre-armados ─────────────────────────────────────────────── */

export const EMAIL_SUBJECT = 'Quiero conversar sobre un piloto';

export const buildEmailBody = (email: string): string =>
  `Hola, mi correo es ${email}. Me gustaría conversar sobre un piloto de Enrutados.`;

export const buildEmailHref = (email: string): string => {
  const subject = encodeURIComponent(EMAIL_SUBJECT);
  const body = encodeURIComponent(buildEmailBody(email));
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
};

export const WHATSAPP_MESSAGE = encodeURIComponent(
  'Hola, vi la landing de Enrutados y quiero conversar sobre un piloto.'
);

export const WHATSAPP_HREF = `https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

/* ── Canales públicos ─────────────────────────────────────────────────── */

export const contactChannels: ContactChannel[] = [
  {
    type: 'email',
    label: 'Escríbenos',
    href: `mailto:${CONTACT_EMAIL}`,
    display: CONTACT_EMAIL,
  },
  {
    type: 'whatsapp',
    label: 'WhatsApp',
    href: WHATSAPP_HREF,
    display: 'Conversar por WhatsApp',
  },
];
