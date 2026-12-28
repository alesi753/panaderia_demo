import Image, { type StaticImageData } from "next/image";
import type { Producto } from "@/lib/datos";
import { enlaceWhatsApp } from "@/lib/sitio";

const precio = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });

export interface Foto {
  src: StaticImageData;
  alt: string;
}

export function Catalogo({ productos, fotos }: { productos: Producto[]; fotos: Record<string, Foto> }) {
  const categorias = [...new Set(productos.map((p) => p.categoria))];

  return (
    <div className="grid gap-14">
      {categorias.map((categoria) => {
        const foto = fotos[categoria];
        return (
          <div key={categoria} className="grid gap-5 md:grid-cols-[2fr_3fr] md:gap-10">
            <div>
              <h3 className="mb-4 font-titulo text-5xl text-horno">{categoria}</h3>
              {foto && (
                <Image
                  src={foto.src}
                  alt={foto.alt}
                  placeholder="blur"
                  sizes="(min-width: 768px) 380px, 100vw"
                  className="aspect-[3/2] w-full object-cover md:aspect-[4/3]"
                />
              )}
            </div>
            <ul className="md:pt-16">
              {productos
                .filter((p) => p.categoria === categoria)
                .map((p) => (
                  <li key={p.nombre} className="border-b border-corteza/20 py-4 first:pt-0">
                    <div className="flex items-baseline gap-2">
                      <h4 className="text-lg font-semibold">{p.nombre}</h4>
                      <span aria-hidden className="min-w-4 flex-1 border-b-2 border-dotted border-corteza/35" />
                      <span className="text-lg font-bold tabular-nums">{precio.format(p.precio)}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-corteza/80">
                        {p.descripcion} <span className="whitespace-nowrap">Por {p.unidad}</span>
                      </p>
                      <a
                        href={enlaceWhatsApp(`¡Hola! Quiero pedir: ${p.nombre}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 shrink-0 items-center font-bold text-green-800 underline underline-offset-4"
                      >
                        Pedir<span className="sr-only"> {p.nombre} por WhatsApp</span>
                      </a>
                    </div>
                  </li>
                ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
