import type { Metadata, Viewport } from "next";
import { Archivo, Yellowtail } from "next/font/google";
import { Fragment } from "react";
import { negocio } from "@/lib/datos";
import { CREDITOS } from "@/lib/fotos";
import { enlaceSeguro, URL_SITIO } from "@/lib/sitio";
import "./globals.css";

const titulo = Yellowtail({ weight: "400", subsets: ["latin"], variable: "--fuente-titulo", display: "swap" });
const texto = Archivo({ subsets: ["latin"], variable: "--fuente-texto", display: "swap" });

const tituloSitio = `${negocio.nombre} | Bahía Blanca (sitio de ejemplo)`;

export const metadata: Metadata = {
  metadataBase: new URL(URL_SITIO),
  title: tituloSitio,
  description: negocio.frase,
  alternates: { canonical: "/" },
  openGraph: { title: tituloSitio, description: negocio.frase, url: "/", type: "website", locale: "es_AR" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#4a2a17" };

function CartelDemo({ className }: { className: string }) {
  const contacto = enlaceSeguro(process.env.NEXT_PUBLIC_CONTACT_URL);
  return (
    <p className={className}>
      La Espiga es un negocio de ejemplo · Diseño y desarrollo: Alejo Simos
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
      <body className="bg-papel font-sans text-corteza antialiased">
        {children}
        <footer className="sobre-horno bg-horno-oscuro px-4 py-10 text-papel">
          <div className="mx-auto max-w-5xl">
            <p className="font-titulo text-3xl">{negocio.nombre}</p>
            <p className="mt-1">{negocio.direccion}</p>
            <a href="https://youtu.be/VPqGmmFnzzA" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4">
              Ver video de la demo
            </a>
            <CartelDemo className="mt-4 text-sm" />
            <p className="mt-2 text-sm">
              Fotos de Unsplash:{" "}
              {CREDITOS.map(({ autor, url }, i) => (
                <Fragment key={url}>
                  {i > 0 && ", "}
                  <a href={url} target="_blank" rel="noopener noreferrer" className="underline">
                    {autor}
                  </a>
                </Fragment>
              ))}
              .
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
