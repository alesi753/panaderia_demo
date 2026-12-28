import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const send = vi.fn();
vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));

const { POST } = await import("@/app/api/pedido/route");

const valido = { nombre: "Marta", telefono: "291 4550000", pedido: "Una torta de ricota" };
let ip = 0;
const pedir = (cuerpo: unknown, desde = `10.0.0.${++ip}`) =>
  POST(
    new Request("http://localhost/api/pedido", {
      method: "POST",
      headers: { "content-type": "application/json", "x-real-ip": desde },
      body: typeof cuerpo === "string" ? cuerpo : JSON.stringify(cuerpo),
    }),
  );

beforeEach(() => {
  vi.stubEnv("RESEND_API_KEY", "clave-de-prueba");
  vi.stubEnv("CONTACT_EMAIL", "duenio@example.com");
  send.mockReset().mockResolvedValue({ error: null });
});
afterEach(() => vi.unstubAllEnvs());

describe("POST /api/pedido", () => {
  it("manda el mail en texto plano", async () => {
    expect((await pedir(valido)).status).toBe(200);
    expect(send).toHaveBeenCalledWith(expect.objectContaining({ to: "duenio@example.com", text: expect.stringContaining("torta") }));
    expect(send.mock.calls[0]![0]).not.toHaveProperty("html");
  });
  it("responde 400 con datos inválidos o JSON roto", async () => {
    expect((await pedir({})).status).toBe(400);
    expect((await pedir("{")).status).toBe(400);
    expect(send).not.toHaveBeenCalled();
  });
  it("ignora a los bots que completan el campo trampa", async () => {
    expect((await pedir({ ...valido, sitioWeb: "spam" })).status).toBe(200);
    expect(send).not.toHaveBeenCalled();
  });
  it("responde 503 sin configuración y 502 si Resend falla", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    expect((await pedir(valido)).status).toBe(503);
    vi.stubEnv("RESEND_API_KEY", "x");
    vi.spyOn(console, "error").mockImplementation(() => {});
    send.mockResolvedValue({ error: { message: "fallo" } });
    expect((await pedir(valido)).status).toBe(502);
  });
  it("rechaza un Content-Type que solo menciona JSON en un parámetro", async () => {
    const respuesta = await POST(
      new Request("http://localhost/api/pedido", {
        method: "POST",
        headers: { "content-type": "text/plain; x=application/json", "x-real-ip": "10.9.9.9" },
        body: JSON.stringify(valido),
      }),
    );
    expect(respuesta.status).toBe(415);
    expect(send).not.toHaveBeenCalled();
  });
  it("limita los envíos repetidos desde una IP", async () => {
    for (let i = 0; i < 5; i++) expect((await pedir(valido, "1.2.3.4")).status).toBe(200);
    expect((await pedir(valido, "1.2.3.4")).status).toBe(429);
  });
});
