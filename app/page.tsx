import { Catalogo } from "@/components/Catalogo";
import { EstadoAbierto } from "@/components/EstadoAbierto";
import { FormularioPedido } from "@/components/FormularioPedido";
import { Espiga, PanDeCampo } from "@/components/Ilustraciones";
import { negocio, productos } from "@/lib/datos";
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
  const boton = "inline-flex min-h-12 items-center rounded-full px-6 font-bold";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados).replace(/</g, "\\u003c") }}
      />
      <header className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <a href="#inicio" className="flex items-center gap-2 font-titulo text-xl">
          <Espiga className="size-8" /> La Espiga
        </a>
        <nav aria-label="Secciones" className="flex gap-1 font-semibold">
          {[["productos", "Productos"], ["horarios", "Horarios"], ["pedido", "Pedidos"]].map(([id, nombre]) => (
            <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center px-3 hover:underline">
              {nombre}
            </a>
          ))}
        </nav>
      </header>

      <main id="inicio">
        <section className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:py-16">
          <div>
            <EstadoAbierto horarios={negocio.horarios} />
            <h1 className="mt-5 font-titulo text-4xl leading-tight md:text-6xl">{negocio.nombre}</h1>
            <p className="mt-4 text-lg text-corteza-700">{negocio.frase}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={enlaceWhatsApp(MENSAJE_PEDIDO)} target="_blank" rel="noopener noreferrer" className={`${boton} bg-green-800 text-white`}>
                Pedir por WhatsApp
              </a>
              <a href="#productos" className={`${boton} border-2 border-corteza-900`}>
                Ver productos
              </a>
            </div>
          </div>
          <div className="flex justify-center">
            <PanDeCampo />
          </div>
        </section>

        <section id="productos" aria-labelledby="t-productos" className="mx-auto max-w-5xl px-4 py-12">
          <h2 id="t-productos" className="mb-2 font-titulo text-3xl">Productos y precios</h2>
          <p className="mb-6 text-corteza-700">Precios de ejemplo en pesos argentinos.</p>
          <Catalogo productos={productos} />
        </section>

        <section id="horarios" aria-labelledby="t-horarios" className="bg-trigo-100 px-4 py-12">
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
            <div>
              <h2 id="t-horarios" className="mb-4 font-titulo text-3xl">Horarios</h2>
              <dl className="divide-y divide-corteza-900/15">
                {SEMANA.map((dia) => (
                  <div key={dia} className="flex justify-between gap-4 py-2">
                    <dt className="font-semibold">{NOMBRE_DIA[dia]}</dt>
                    <dd className="text-right">
                      {negocio.horarios[dia].map(([a, b]) => `${a} a ${b}`).join(" y ") || "Cerrado"}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h2 className="mb-4 font-titulo text-3xl">Dónde estamos</h2>
              <iframe
                title="Mapa del centro de Bahía Blanca"
                src={embebido}
                loading="lazy"
                className="h-72 w-full rounded-2xl border-0 bg-white"
              />
              <p className="mt-2">
                {negocio.direccion}.{" "}
                <a href={completo} target="_blank" rel="noopener noreferrer" className="underline">
                  Ver mapa más grande
                </a>
              </p>
            </div>
          </div>
        </section>

        <section id="pedido" aria-labelledby="t-pedido" className="mx-auto max-w-xl px-4 py-12">
          <h2 id="t-pedido" className="mb-2 font-titulo text-3xl">Hacé tu pedido</h2>
          <p className="mb-6 text-corteza-700">Completá el formulario y te confirmamos por teléfono.</p>
          <FormularioPedido />
        </section>

        {(video || repo) && (
          <section aria-labelledby="t-auto" className="mx-auto max-w-xl px-4 pb-12 text-center">
            <h2 id="t-auto" className="mb-2 font-titulo text-3xl">Automatizaciones</h2>
            <p className="mb-5 text-corteza-700">
              Las consultas se clasifican solas, quedan en una planilla y avisan por mail, con un resumen cada lunes.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {video && (
                <a href={video} target="_blank" rel="noopener noreferrer" className={`${boton} bg-corteza-900 text-miga`}>
                  Ver el video (1 minuto)
                </a>
              )}
              {repo && (
                <a href={repo} target="_blank" rel="noopener noreferrer" className={`${boton} border-2 border-corteza-900`}>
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
