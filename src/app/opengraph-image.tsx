import { ImageResponse } from "next/og";
import { site } from "@/data/profile";

export const alt = `${site.name} — ${site.label}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F2EDE3",
          color: "#171512",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, letterSpacing: 3 }}>
          <span>PORTOFOLIO 2026 · SEMARANG</span>
          <span style={{ color: "#B4452A" }}>GHANIYFADHILALTAF.MY.ID</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 96, fontWeight: 600, lineHeight: 1, letterSpacing: -3 }}>
            Full-Stack Web Developer &amp; IoT
          </div>
          <div style={{ fontSize: 40, color: "#5A5348", display: "flex" }}>
            {site.name} — Siswa PPLG {site.school}
          </div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 26 }}>
          <span>6 Proyek</span>
          <span style={{ color: "#B4452A" }}>/</span>
          <span>3 Prestasi</span>
          <span style={{ color: "#B4452A" }}>/</span>
          <span>2 Sertifikat</span>
        </div>
      </div>
    ),
    size,
  );
}
