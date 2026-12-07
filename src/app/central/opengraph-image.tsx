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
          "radial-gradient(ellipse 70% 55% at 50% 0%, rgba(63,200,255,0.2), transparent 70%), radial-gradient(ellipse 60% 60% at 0% 100%, rgba(139,92,246,0.28), transparent 70%), linear-gradient(160deg, #0b1b52 0%, #050816 60%, #03050f 100%)",
        color: "#eaf0ff",
        fontFamily: "sans-serif",
      }}
    >
      <img src={logoSrc} alt="" width={300} height={204} />
      <div style={{ display: "flex", fontSize: 40, color: "#aab5d8" }}>{config.frase}</div>
      <div style={{ display: "flex", gap: 18, fontSize: 28, color: "#3fc8ff", marginTop: 8 }}>
        <span>{config.sistemas.commerce.titulo}</span>
        <span style={{ color: "#2b3768" }}>|</span>
        <span>{config.sistemas.vitta.titulo}</span>
        <span style={{ color: "#2b3768" }}>|</span>
        <span>{config.sobMedida.titulo}</span>
        <span style={{ color: "#2b3768" }}>|</span>
        <span>{config.whatsapp.titulo}</span>
      </div>
    </div>,
    size,
  );
}
