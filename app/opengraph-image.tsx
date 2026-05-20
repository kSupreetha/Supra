import { ImageResponse } from "next/og";

export const alt = "Supra — Build Something Extraordinary";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #030712 0%, #0f0520 60%, #030920 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Glow orb */}
        <div
          style={{
            position: "absolute",
            top: "10%",
            left: "30%",
            width: 400,
            height: 400,
            background: "rgba(168,85,247,0.2)",
            borderRadius: "50%",
            filter: "blur(100px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "10%",
            right: "20%",
            width: 300,
            height: 300,
            background: "rgba(6,182,212,0.15)",
            borderRadius: "50%",
            filter: "blur(80px)",
          }}
        />

        {/* Logo row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 32,
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              background: "linear-gradient(135deg, #a855f7, #06b6d4)",
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
            }}
          >
            ⚡
          </div>
          <span style={{ color: "white", fontSize: 36, fontWeight: "bold" }}>
            Supra
          </span>
        </div>

        {/* Headline */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "baseline",
            fontSize: 64,
            fontWeight: 900,
            color: "white",
            lineHeight: 1.1,
            maxWidth: 900,
            gap: "0 12px",
          }}
        >
          <span>Build products your users will</span>
          <span
            style={{
              background: "linear-gradient(135deg, #a855f7, #06b6d4)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            absolutely love
          </span>
        </div>

        {/* Sub */}
        <div
          style={{
            marginTop: 24,
            fontSize: 24,
            color: "rgba(255,255,255,0.5)",
            textAlign: "center",
          }}
        >
          Next.js · Tailwind CSS · shadcn/ui · Framer Motion
        </div>

        {/* Badge */}
        <div
          style={{
            marginTop: 40,
            padding: "10px 24px",
            background: "rgba(168,85,247,0.15)",
            border: "1px solid rgba(168,85,247,0.4)",
            borderRadius: 100,
            color: "#c084fc",
            fontSize: 16,
          }}
        >
          Premium UI Template
        </div>
      </div>
    ),
    { ...size }
  );
}
