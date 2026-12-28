import Image from "next/image";
import { Catalogo } from "@/components/Catalogo";
import { EstadoAbierto } from "@/components/EstadoAbierto";
import { FormularioPedido } from "@/components/FormularioPedido";
import { negocio, productos } from "@/lib/datos";
import { FOTO_PORTADA, FOTOS_CATEGORIA } from "@/lib/fotos";
import { DIAS, NOMBRE_DIA } from "@/lib/horarios";
import { enlaceSeguro, enlaceWhatsApp, MENSAJE_PEDIDO, URL_SITIO } from "@/lib/sitio";

const SEMANA = [...DIAS.slice(1), DIAS[0]];

const datosEstructurados = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: negocio.nombre,
  description: `${negocio.frase} Negocio ficticio, sitio de ejemplo.`,
  url: URL_SITIO,
  image: `${URL_SITIO}/opengraph-image`,
  priceRange: "$$",
  address: { "@type": "PostalAddress", addressLocality: "Bahía Blanca", addressRegion: "Buenos Aires", addressCountry: "AR" },
  geo: { "@type": "GeoCoordinates", latitude: negocio.coordenadas.lat, longitude: negocio.coordenadas.lon },
  openingHoursSpecification: DIAS.flatMap((dia, i) =>
    negocio.horarios[dia].map(([opens, closes]) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][i],
      opens,
      closes,
    })),
  ),
};

function mapa() {
  const { lat, lon } = negocio.coordenadas;
  const bbox = [lon - 0.006, lat - 0.004, lon + 0.006, lat + 0.004].map((n) => n.toFixed(4)).join(",");
  return {
    embebido: `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`,
    completo: `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=17/${lat}/${lon}`,
  };
}

export default function Inicio() {
  const { embebido, completo } = mapa();
  const video = enlaceSeguro(process.env.NEXT_PUBLIC_VIDEO_URL);
  const repo = enlaceSeguro(process.env.NEXT_PUBLIC_REPO_URL);
  const boton = "inline-flex min-h-12 items-center px-6 font-bold";
  const titulo = "font-titulo text-5xl md:text-6xl";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados).replace(/</g, "\\u003c") }}
      />
      <header className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 px-4 py-3">
        <a href="#inicio" className="inline-flex min-h-11 items-center font-titulo text-3xl text-horno">
          La Espiga
        </a>
        <nav aria-label="Secciones" className="-mx-2 flex font-semibold">
          {[["productos", "Precios"], ["horarios", "Horarios"], ["pedido", "Pedidos"]].map(([id, nombre]) => (
            <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center px-2 underline-offset-4 hover:underline sm:px-4">
              {nombre}
            </a>
          ))}
        </nav>
      </header>

      <main id="inicio">
        <section>
          <div className="relative h-[52svh] min-h-80 md:h-[62svh]">
            <Image src={FOTO_PORTADA.src} alt={FOTO_PORTADA.alt} fill preload placeholder="blur" sizes="100vw" className="object-cover" />
            <div className="absolute top-0 right-4 md:right-[max(1rem,calc((100%-64rem)/2+1rem))]">
              <EstadoAbierto horarios={negocio.horarios} />
            </div>
          </div>
          <div className="sobre-horno bg-horno px-4 py-10 text-papel md:py-14">
            <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-[3fr_2fr] md:items-end md:gap-12">
              <h1 className="font-titulo text-6xl leading-none text-balance md:text-8xl">{negocio.nombre}</h1>
              <div>
                <p className="text-lg">{negocio.frase}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href={enlaceWhatsApp(MENSAJE_PEDIDO)} target="_blank" rel="noopener noreferrer" className={`${boton} bg-green-700 text-white hover:bg-green-800`}>
                    Pedir por WhatsApp
                  </a>
                  <a href="#productos" className={`${boton} border-2 border-papel hover:bg-horno-oscuro`}>
                    Ver precios
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="productos" aria-labelledby="t-productos" className="mx-auto max-w-5xl px-4 py-16">
          <h2 id="t-productos" className={titulo}>Lista de precios</h2>
          <p className="mt-2 mb-10 text-corteza/80">Precios de ejemplo en pesos argentinos.</p>
          <Catalogo productos={productos} fotos={FOTOS_CATEGORIA} />
        </section>

        <section id="horarios" aria-labelledby="t-horarios" className="border-t-4 border-horno px-4 py-16">
          <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[2fr_3fr] md:gap-10">
            <div>
              <h2 id="t-horarios" className={`${titulo} mb-6`}>Horarios</h2>
              <dl className="divide-y divide-corteza/20">
                {SEMANA.map((dia) => (
                  <div key={dia} className="flex justify-between gap-4 py-2.5 tabular-nums">
                    <dt className="font-semibold">{NOMBRE_DIA[dia]}</dt>
                    <dd className="text-right">
                      {negocio.horarios[dia].map(([a, b]) => `${a} a ${b}`).join(" y ") || "Cerrado"}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h2 className={`${titulo} mb-6`}>Dónde estamos</h2>
              <iframe title="Mapa del centro de Bahía Blanca" src={embebido} loading="lazy" className="h-80 w-full border-0 bg-kraft/30" />
              <p className="mt-3">
                {negocio.direccion}.{" "}
                <a href={completo} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  Ver mapa más grande
                </a>
              </p>
            </div>
          </div>
        </section>

        <section id="pedido" aria-labelledby="t-pedido" className="bg-kraft px-4 py-16">
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[2fr_3fr] md:gap-10">
            <div>
              <h2 id="t-pedido" className={titulo}>Hacé tu pedido</h2>
              <p className="mt-3 text-lg">Completá el formulario y te confirmamos por teléfono.</p>
            </div>
            <FormularioPedido />
          </div>
        </section>

        {(video || repo) && (
          <section aria-labelledby="t-auto" className="mx-auto max-w-5xl px-4 py-14">
            <h2 id="t-auto" className="mb-2 font-titulo text-4xl">Automatizaciones</h2>
            <p className="mb-5 max-w-prose">
              Las consultas se clasifican solas, quedan en una planilla y avisan por mail, con un resumen cada lunes.
            </p>
            <div className="flex flex-wrap gap-3">
              {video && (
                <a href={video} target="_blank" rel="noopener noreferrer" className={`${boton} bg-horno text-papel`}>
                  Ver el video (1 minuto)
                </a>
              )}
              {repo && (
                <a href={repo} target="_blank" rel="noopener noreferrer" className={`${boton} border-2 border-horno text-horno`}>
                  Ver el código
                </a>
              )}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
