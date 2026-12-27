import type { Metadata, Viewport } from "next";
import { Fraunces, Nunito_Sans } from "next/font/google";
import { negocio } from "@/lib/datos";
import { enlaceSeguro, URL_SITIO } from "@/lib/sitio";
import "./globals.css";

const titulo = Fraunces({ subsets: ["latin"], variable: "--fuente-titulo", display: "swap" });
const texto = Nunito_Sans({ subsets: ["latin"], variable: "--fuente-texto", display: "swap" });

const tituloSitio = `${negocio.nombre} | Bahía Blanca (sitio de ejemplo)`;

export const metadata: Metadata = {
  metadataBase: new URL(URL_SITIO),
  title: tituloSitio,
  description: negocio.frase,
  alternates: { canonical: "/" },
  openGraph: { title: tituloSitio, description: negocio.frase, url: "/", type: "website", locale: "es_AR" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#35210f" };

function CartelDemo({ className }: { className: string }) {
  const contacto = enlaceSeguro(process.env.NEXT_PUBLIC_CONTACT_URL);
  return (
    <p className={className}>
      Sitio de ejemplo: el negocio es ficticio. Hecho por Alejo
      {contacto && (
        <>
          {" · "}
          <a href={contacto} target="_blank" rel="noopener noreferrer" className="font-bold underline">
            Contactame
          </a>
        </>
      )}
    </p>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${titulo.variable} ${texto.variable}`}>
      <body className="bg-miga font-sans text-corteza-900 antialiased">
        <aside aria-label="Aviso de sitio de ejemplo" className="sticky top-0 z-20">
          <CartelDemo className="bg-corteza-900 px-4 py-2 text-center text-sm text-miga" />
        </aside>
        {children}
        <footer className="bg-corteza-900 px-4 py-10 text-center text-miga">
          <p className="font-titulo text-2xl">{negocio.nombre}</p>
          <p className="mt-1">{negocio.direccion}</p>
          <CartelDemo className="mt-4 text-sm" />
          <a href="https://youtu.be/VPqGmmFnzzA" target="_blank" rel="noopener noreferrer">Ver video de la demo</a>
        </footer>
      </body>
    </html>
  );
}
