import { ImageResponse } from "next/og";

import { centralDeAcesso as config } from "@/content/central";
import { loadLogo, ogSize } from "@/lib/og-card";

export const alt = config.seo.titulo;
export const size = ogSize;
export const contentType = "image/png";

/** Imagem de compartilhamento da Central de Acesso, nas cores da YV Tech. */
export default async function OpengraphImage() {
  const logoSrc = await loadLogo();
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 28,
        background:
          "radial-gradient(ellipse 70% 55% at 50% 0%, rgba(63,224,197,0.22), transparent 70%), linear-gradient(160deg, #05262b 0%, #031417 60%, #02100f 100%)",
        color: "#e7f5f3",
        fontFamily: "sans-serif",
      }}
    >
      <img src={logoSrc} alt="" width={300} height={204} />
      <div style={{ display: "flex", fontSize: 40, color: "#a3c2bf" }}>{config.frase}</div>
      <div style={{ display: "flex", gap: 18, fontSize: 28, color: "#3fe0c5", marginTop: 8 }}>
        <span>{config.sistemas.commerce.titulo}</span>
        <span style={{ color: "#22545b" }}>|</span>
        <span>{config.sistemas.vitta.titulo}</span>
        <span style={{ color: "#22545b" }}>|</span>
        <span>{config.whatsapp.titulo}</span>
      </div>
    </div>,
    size,
  );
}
