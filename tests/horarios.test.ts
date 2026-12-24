import { describe, expect, it } from "vitest";
import { negocio } from "@/lib/datos";
import { estadoNegocio, type Horarios } from "@/lib/horarios";

// Argentina es UTC-3 todo el año. 2026-12-21 es lunes.
const ar = (dia: number, hora: string) => new Date(`2026-12-${dia}T${hora}:00-03:00`);
const h = negocio.horarios;

describe("estadoNegocio", () => {
  it("abre justo a la hora de apertura", () => {
    expect(estadoNegocio(ar(21, "07:00"), h)).toMatchObject({ abierto: true, detalle: "Cierra a las 13:00", dia: "lunes" });
  });
  it("cierra justo a la hora de cierre y anuncia el turno tarde", () => {
    expect(estadoNegocio(ar(21, "13:00"), h)).toMatchObject({ abierto: false, detalle: "Abre a las 16:30" });
  });
  it("antes de abrir", () => {
    expect(estadoNegocio(ar(21, "06:59"), h).detalle).toBe("Abre a las 07:00");
  });
  it("de noche anuncia el día siguiente", () => {
    expect(estadoNegocio(ar(21, "22:00"), h).detalle).toBe("Abre mañana a las 07:00");
  });
  it("usa el día argentino aunque en UTC ya sea otro día", () => {
    // 23:30 del domingo en Argentina es lunes 02:30 en UTC.
    expect(estadoNegocio(new Date("2026-12-21T02:30:00Z"), h).dia).toBe("domingo");
  });
  it("saltea días cerrados", () => {
    const soloLunes: Horarios = { domingo: [], lunes: [["09:00", "12:00"]], martes: [], miercoles: [], jueves: [], viernes: [], sabado: [] };
    expect(estadoNegocio(ar(22, "10:00"), soloLunes).detalle).toBe("Abre el lunes a las 09:00");
    expect(estadoNegocio(ar(21, "12:00"), soloLunes).detalle).toBe("Abre el lunes a las 09:00");
  });
  it("sin horarios no se rompe", () => {
    const nada: Horarios = { domingo: [], lunes: [], martes: [], miercoles: [], jueves: [], viernes: [], sabado: [] };
    expect(estadoNegocio(ar(21, "10:00"), nada).abierto).toBe(false);
  });
});
