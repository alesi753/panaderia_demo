"use client";

import { useEffect, useState } from "react";
import { estadoNegocio, type Estado, type Horarios } from "@/lib/horarios";

export function EstadoAbierto({ horarios }: { horarios: Horarios }) {
  // Se calcula en el navegador: la página es estática y el servidor no puede saber la hora de la visita.
  const [estado, setEstado] = useState<Estado | null>(null);

  useEffect(() => {
    const actualizar = () => setEstado(estadoNegocio(new Date(), horarios));
    actualizar();
    const id = setInterval(actualizar, 30_000);
    return () => clearInterval(id);
  }, [horarios]);

  const color = !estado ? "text-corteza" : estado.abierto ? "text-green-800" : "text-rojo";

  return (
    <div className="cartel w-40 sm:w-56">
      <svg viewBox="0 0 100 30" aria-hidden className="block w-full stroke-corteza" fill="none" strokeWidth="1">
        <path d="M14 30 50 3l36 27" />
        <circle cx="50" cy="3" r="2" className="fill-corteza" />
      </svg>
      <div role="status" className={`border-4 border-current bg-papel px-3 py-3 text-center shadow-lg sm:py-4 ${color}`}>
        <p className="font-titulo text-3xl sm:text-5xl">
          {estado ? (estado.abierto ? "Abierto" : "Cerrado") : "Horario"}
        </p>
        <p className="mt-1 text-sm text-corteza sm:text-base">{estado ? estado.detalle : "Consultando…"}</p>
      </div>
    </div>
  );
}
