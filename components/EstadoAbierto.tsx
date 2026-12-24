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

  return (
    <p role="status" className="inline-flex min-h-10 flex-wrap items-center gap-2 rounded-full bg-white px-4 py-2 text-sm shadow-sm">
      {estado ? (
        <>
          <span aria-hidden className={`size-2.5 rounded-full ${estado.abierto ? "bg-green-600" : "bg-red-600"}`} />
          <strong className={estado.abierto ? "text-green-800" : "text-red-800"}>
            {estado.abierto ? "Abierto ahora" : "Cerrado"}
          </strong>
          <span className="text-corteza-700">{estado.detalle}</span>
        </>
      ) : (
        <span className="text-corteza-700">Consultando horario…</span>
      )}
    </p>
  );
}
