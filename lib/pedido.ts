import { z } from "zod";

const texto = (min: number, max: number, faltante: string) =>
  z
    .string({ error: faltante })
    .trim()
    .min(min, faltante)
    .max(max, `Máximo ${max} caracteres`);

export const pedidoSchema = z.object({
  nombre: texto(2, 60, "Decinos tu nombre"),
  telefono: z
    .string({ error: "Dejanos un teléfono" })
    .trim()
    .max(25, "Máximo 25 caracteres")
    .regex(/^\+?[\d\s()-]+$/, "Usá solo números, espacios y guiones")
    .refine((v) => v.replace(/\D/g, "").length >= 8, "El teléfono tiene que tener al menos 8 números"),
  pedido: texto(5, 800, "Contanos qué querés pedir"),
  comentario: z.string().trim().max(500, "Máximo 500 caracteres").default(""),
  /** Campo trampa: las personas no lo ven, los bots lo completan. */
  sitioWeb: z.string().default(""),
});

export type Pedido = z.infer<typeof pedidoSchema>;
export type Errores = Partial<Record<keyof Pedido, string>>;

export function erroresPorCampo(error: z.ZodError): Errores {
  const salida: Errores = {};
  for (const issue of error.issues) {
    const campo = issue.path[0] as keyof Pedido;
    salida[campo] ??= issue.message;
  }
  return salida;
}
