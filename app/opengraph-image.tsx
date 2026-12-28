import { ImageResponse } from "next/og";

export const alt = "Panadería La Espiga, Bahía Blanca (sitio de ejemplo)";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Imagen() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", background: "#4a2a17", color: "#ffffff" }}>
        <div style={{ fontSize: 88 }}>Panadería La Espiga</div>
        <div style={{ fontSize: 40, color: "#c9a172", marginTop: 16 }}>Bahía Blanca · Pedidos por WhatsApp</div>
        <div style={{ fontSize: 28, marginTop: 48 }}>Sitio de ejemplo · negocio ficticio</div>
      </div>
    ),
    size,
  );
}
