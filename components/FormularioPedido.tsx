"use client";

import { useState, type FormEvent } from "react";
import { erroresPorCampo, pedidoSchema, type Errores } from "@/lib/pedido";

type Envio = { fase: "inicial" | "enviando" | "exito" } | { fase: "error"; mensaje: string };

const CAMPOS = [
  { id: "nombre", etiqueta: "Nombre", largo: false, tipo: "text", auto: "name", max: 60 },
  { id: "telefono", etiqueta: "Teléfono", largo: false, tipo: "tel", auto: "tel", max: 25 },
  { id: "pedido", etiqueta: "Tu pedido", largo: true, tipo: "text", auto: "off", max: 800 },
  { id: "comentario", etiqueta: "Comentario (opcional)", largo: true, tipo: "text", auto: "off", max: 500 },
] as const;

export function FormularioPedido() {
  const [errores, setErrores] = useState<Errores>({});
  const [envio, setEnvio] = useState<Envio>({ fase: "inicial" });

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const datos = pedidoSchema.safeParse(Object.fromEntries(new FormData(formulario)));
    if (!datos.success) {
      const nuevos = erroresPorCampo(datos.error);
      setErrores(nuevos);
      setEnvio({ fase: "inicial" });
      formulario.querySelector<HTMLElement>(`[name="${Object.keys(nuevos)[0]}"]`)?.focus();
      return;
    }

    setErrores({});
    setEnvio({ fase: "enviando" });
    try {
      const respuesta = await fetch("/api/pedido", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos.data),
      });
      const cuerpo = (await respuesta.json()) as { error?: string; errores?: Errores };
      if (!respuesta.ok) {
        setErrores(cuerpo.errores ?? {});
        setEnvio({ fase: "error", mensaje: cuerpo.error ?? "No pudimos enviar el pedido." });
        return;
      }
      formulario.reset();
      setEnvio({ fase: "exito" });
    } catch {
      setEnvio({ fase: "error", mensaje: "Sin conexión. Revisá tu internet y probá de nuevo." });
    }
  }

  return (
    <form onSubmit={enviar} noValidate className="grid gap-4 rounded-2xl bg-white p-6 shadow-sm">
      {CAMPOS.map((c) => {
        const Control = c.largo ? "textarea" : "input";
        const error = errores[c.id];
        return (
          <div key={c.id}>
            <label htmlFor={`campo-${c.id}`} className="mb-1 block font-semibold">
              {c.etiqueta}
            </label>
            <Control
              id={`campo-${c.id}`}
              name={c.id}
              maxLength={c.max}
              autoComplete={c.auto}
              {...(c.largo ? { rows: 3 } : { type: c.tipo })}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `campo-${c.id}-error` : undefined}
              className="w-full rounded-xl border border-corteza-700/40 bg-white p-3 aria-[invalid=true]:border-red-700"
            />
            {error && (
              <p id={`campo-${c.id}-error`} className="mt-1 text-sm text-red-800">
                {error}
              </p>
            )}
          </div>
        );
      })}

      <div aria-hidden className="absolute -left-[9999px]">
        <label htmlFor="sitioWeb">No completar</label>
        <input id="sitioWeb" name="sitioWeb" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={envio.fase === "enviando"}
        className="min-h-12 rounded-full bg-corteza-900 px-6 font-bold text-miga disabled:opacity-60"
      >
        {envio.fase === "enviando" ? "Enviando…" : "Enviar pedido"}
      </button>
      <p role="status" aria-live="polite" className={envio.fase === "error" ? "text-red-800" : "text-green-800"}>
        {envio.fase === "exito" && "¡Listo! Recibimos tu pedido y te vamos a contactar."}
        {envio.fase === "error" && envio.mensaje}
      </p>
    </form>
  );
}
