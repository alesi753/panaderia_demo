import { Resend } from "resend";
import { crearLimitador } from "@/lib/limite";
import { erroresPorCampo, pedidoSchema } from "@/lib/pedido";

const MAX_BYTES = 8_000;
const permitir = crearLimitador({ maximo: 5, ventanaMs: 10 * 60 * 1000 });

const responder = (status: number, cuerpo: object) => Response.json(cuerpo, { status });

export async function POST(request: Request) {
  // Solo el tipo exacto: así un sitio ajeno no puede enviar el formulario sin preflight de CORS.
  const tipo = request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
  if (tipo !== "application/json") {
    return responder(415, { error: "Formato no admitido." });
  }

  const ip =
    request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "desconocida";
  if (!permitir(ip)) {
    return responder(429, { error: "Recibimos varios pedidos seguidos. Probá en unos minutos o escribinos por WhatsApp." });
  }

  const crudo = await request.text();
  if (crudo.length > MAX_BYTES) return responder(413, { error: "El pedido es demasiado largo." });

  let datos: unknown;
  try {
    datos = JSON.parse(crudo);
  } catch {
    return responder(400, { error: "No pudimos leer el pedido." });
  }

  const resultado = pedidoSchema.safeParse(datos);
  if (!resultado.success) {
    return responder(400, { error: "Revisá los datos.", errores: erroresPorCampo(resultado.error) });
  }
  const { nombre, telefono, pedido, comentario, sitioWeb } = resultado.data;

  // Al bot se le responde que salió bien, pero no se manda nada.
  if (sitioWeb) return responder(200, { ok: true });

  const clave = process.env.RESEND_API_KEY;
  const destino = process.env.CONTACT_EMAIL;
  if (!clave || !destino) {
    return responder(503, { error: "El envío por mail no está configurado. Pedinos por WhatsApp." });
  }

  try {
    const { error } = await new Resend(clave).emails.send({
      from: process.env.RESEND_FROM || "La Espiga (demo) <onboarding@resend.dev>",
      to: destino,
      subject: `Nuevo pedido de ${nombre.replace(/\s+/g, " ")}`,
      // Texto plano: lo que escribe el visitante nunca se interpreta como HTML.
      text: [`Nombre: ${nombre}`, `Teléfono: ${telefono}`, "", "Pedido:", pedido, "", `Comentario: ${comentario || "-"}`].join("\n"),
    });
    if (error) throw new Error(error.message);
  } catch (e) {
    console.error("Error al enviar con Resend:", e instanceof Error ? e.message : e);
    return responder(502, { error: "No pudimos enviar el pedido. Probá de nuevo o escribinos por WhatsApp." });
  }

  return responder(200, { ok: true });
}
