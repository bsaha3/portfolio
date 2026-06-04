import { ImageResponse } from "next/og";
import { personalInfo } from "@/lib/data";

export const alt = `${personalInfo.name} — ${personalInfo.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background:
            "radial-gradient(1200px 600px at 15% -10%, #1e3a8a 0%, transparent 60%), #0a0f1e",
          color: "#e6edf6",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#60a5fa",
            display: "flex",
          }}
        >
          {personalInfo.currentRole} · {personalInfo.currentCompany}
        </div>
        <div
          style={{
            fontSize: 88,
            fontWeight: 800,
            marginTop: 24,
            lineHeight: 1.05,
            display: "flex",
          }}
        >
          {personalInfo.name}
        </div>
        <div
          style={{
            fontSize: 40,
            fontWeight: 600,
            marginTop: 16,
            color: "#94a3b8",
            display: "flex",
          }}
        >
          Senior Software Engineer · 9+ Years · Enterprise & Digital Twin
        </div>
        <div
          style={{
            marginTop: 48,
            fontSize: 28,
            color: "#3b82f6",
            display: "flex",
          }}
        >
          Angular · React · Python · Kubernetes · Cloud-Native
        </div>
      </div>
    ),
    { ...size }
  );
}
