import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = profile.siteTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview image, generated at build time from profile.ts. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(ellipse at 50% 0%, #2a2a2a 0%, #0e0e0e 55%, #050505 100%)",
          padding: 60,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            height: "100%",
            borderRadius: 24,
            border: "1px solid rgba(255,255,255,0.14)",
            overflow: "hidden",
            background: "linear-gradient(180deg, #181818 0%, #0d0d0d 100%)",
            boxShadow: "0 0 120px rgba(255,255,255,0.08)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              height: 48,
              padding: "0 22px",
              background: "linear-gradient(180deg, #6b6b70 0%, #3b3b3f 100%)",
              borderBottom: "1px solid rgba(0,0,0,0.6)",
            }}
          >
            {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
              <div key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, padding: "0 64px" }}>
            <div
              style={{
                fontSize: 76,
                fontWeight: 600,
                letterSpacing: "-0.04em",
                color: "#f4f4f5",
                textShadow: "0 0 30px rgba(255,255,255,0.35)",
              }}
            >
              {profile.name}
            </div>
            <div style={{ marginTop: 16, fontSize: 34, color: "#a8a8ae" }}>{profile.role}</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
