import { describe, expect, it } from "vitest";
import { erroresPorCampo, pedidoSchema } from "@/lib/pedido";
import { crearLimitador } from "@/lib/limite";
import { enlaceSeguro, enlaceWhatsApp } from "@/lib/sitio";

const valido = { nombre: "Marta", telefono: "0291 455-0000", pedido: "Dos docenas de medialunas" };

describe("pedidoSchema", () => {
  it("acepta un pedido válido y completa los opcionales", () => {
    expect(pedidoSchema.parse(valido)).toMatchObject({ comentario: "", sitioWeb: "" });
  });
  it("marca cada campo que falta", () => {
    const r = pedidoSchema.safeParse({});
    expect(r.success).toBe(false);
    if (!r.success) expect(Object.keys(erroresPorCampo(r.error)).sort()).toEqual(["nombre", "pedido", "telefono"]);
  });
  it.each(["abc", "123", "<script>"])("rechaza el teléfono %s", (telefono) => {
    expect(pedidoSchema.safeParse({ ...valido, telefono }).success).toBe(false);
  });
  it("no acepta solo espacios ni textos enormes", () => {
    expect(pedidoSchema.safeParse({ ...valido, nombre: "    " }).success).toBe(false);
    expect(pedidoSchema.safeParse({ ...valido, pedido: "a".repeat(801) }).success).toBe(false);
  });
});

describe("límite de envíos", () => {
  it("corta al superar el máximo y libera pasada la ventana", () => {
    const permitir = crearLimitador({ maximo: 2, ventanaMs: 1000 });
    expect([permitir("a", 0), permitir("a", 1), permitir("a", 2), permitir("b", 2)]).toEqual([true, true, false, true]);
    expect(permitir("a", 1001)).toBe(true);
  });
});

describe("enlaces", () => {
  it("arma el link de WhatsApp solo con dígitos y el mensaje codificado", () => {
    expect(enlaceWhatsApp("Hola ¿qué tal?", "+54 9 291 000-0000")).toBe(
      "https://wa.me/5492910000000?text=Hola%20%C2%BFqu%C3%A9%20tal%3F",
    );
  });
  it("descarta links que no sean https o mailto", () => {
    expect(enlaceSeguro("javascript:alert(1)")).toBeNull();
    expect(enlaceSeguro("https://example.com")).toBe("https://example.com");
  });
});
