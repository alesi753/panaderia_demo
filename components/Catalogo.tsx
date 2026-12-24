"use client";

import { useState } from "react";
import type { Producto } from "@/lib/datos";
import { enlaceWhatsApp } from "@/lib/sitio";
import { IconoCategoria } from "@/components/Ilustraciones";

const precio = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });

export function Catalogo({ productos }: { productos: Producto[] }) {
  const categorias = ["Todos", ...new Set(productos.map((p) => p.categoria))];
  const [activa, setActiva] = useState("Todos");
  const visibles = activa === "Todos" ? productos : productos.filter((p) => p.categoria === activa);

  return (
    <>
      <div role="group" aria-label="Filtrar por categoría" className="mb-6 flex flex-wrap gap-2">
        {categorias.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={c === activa}
            onClick={() => setActiva(c)}
            className="min-h-11 rounded-full border border-corteza-700/30 bg-white px-5 font-semibold aria-pressed:bg-corteza-900 aria-pressed:text-miga"
          >
            {c}
          </button>
        ))}
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibles.map((p) => (
          <li key={p.nombre} className="flex flex-col rounded-2xl bg-white p-5 shadow-sm">
            <IconoCategoria categoria={p.categoria} />
            <h3 className="mt-3 font-titulo text-xl">{p.nombre}</h3>
            <p className="mt-1 grow text-corteza-700">{p.descripcion}</p>
            <div className="mt-4 flex items-center justify-between gap-3">
              <p>
                <span className="text-xl font-bold">{precio.format(p.precio)}</span>
                <span className="text-sm text-corteza-700"> / {p.unidad}</span>
              </p>
              <a
                href={enlaceWhatsApp(`¡Hola! Quiero pedir: ${p.nombre}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full border border-corteza-700/30 px-4 font-semibold hover:bg-trigo-100"
              >
                Pedir<span className="sr-only"> {p.nombre} por WhatsApp</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
