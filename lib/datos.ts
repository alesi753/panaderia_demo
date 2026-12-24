import { z } from "zod";
import negocioJson from "@/data/negocio.json";
import productosJson from "@/data/productos.json";
import { DIAS } from "@/lib/horarios";

// Los JSON se validan al compilar: si el dueño se equivoca al editarlos,
// el deploy falla con un mensaje claro y el sitio anterior sigue en línea.

const hora = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$|^24:00$/, "Usá el formato HH:MM");
const franja = z
  .tuple([hora, hora])
  .refine(([desde, hasta]) => desde < hasta, "La apertura tiene que ser antes del cierre");

const negocioSchema = z.object({
  nombre: z.string().min(1),
  frase: z.string().min(1),
  direccion: z.string().min(1),
  coordenadas: z.object({ lat: z.number(), lon: z.number() }),
  horarios: z.record(z.enum(DIAS), z.array(franja)),
});

const productoSchema = z.object({
  nombre: z.string().min(1),
  descripcion: z.string(),
  categoria: z.string().min(1),
  precio: z.number().positive(),
  unidad: z.string().min(1),
});

export type Producto = z.infer<typeof productoSchema>;

export const negocio = negocioSchema.parse(negocioJson);
export const productos = z.array(productoSchema).min(1).parse(productosJson);
