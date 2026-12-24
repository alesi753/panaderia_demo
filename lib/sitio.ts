const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const URL_SITIO =
  process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000");

/** Solo acepta links seguros, para que una variable mal cargada no genere un link raro. */
export function enlaceSeguro(valor: string | undefined): string | null {
  return valor && /^(https:\/\/|mailto:)/.test(valor) ? valor : null;
}

/** Sin número configurado, WhatsApp deja elegir el contacto: nunca se usa un número inventado. */
export function enlaceWhatsApp(mensaje: string, numero = process.env.NEXT_PUBLIC_WHATSAPP): string {
  const digitos = (numero ?? "").replace(/\D/g, "");
  return `https://wa.me/${digitos}?text=${encodeURIComponent(mensaje)}`;
}

export const MENSAJE_PEDIDO = "¡Hola! Quiero hacer un pedido en La Espiga.";
