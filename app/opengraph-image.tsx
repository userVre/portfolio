import { ImageResponse } from "next/og";

export const alt = "Ismail Abelouas — developer and designer in Casablanca";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "56px 72px 58px",
          overflow: "hidden",
          background: "#08080b",
          color: "#f3efe4",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -280,
            right: -140,
            width: 620,
            height: 620,
            borderRadius: 620,
            background: "#7a5cff",
            opacity: 0.5,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -90,
            bottom: -330,
            width: 520,
            height: 520,
            borderRadius: 520,
            background: "#7a5cff",
            opacity: 0.22,
          }}
        />

        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#d6ff3f",
              color: "#08080b",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: -1,
            }}
          >
            IA
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginLeft: 18,
            }}
          >
            <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: 1 }}>
              ISMAIL ABELOUAS
            </div>
            <div
              style={{
                marginTop: 4,
                fontSize: 15,
                color: "#9898a6",
                letterSpacing: 3,
              }}
            >
              DEVELOPER &amp; DESIGNER
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1, letterSpacing: -4 }}>
            I BUILD THINGS
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 10,
              fontSize: 88,
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: -4,
            }}
          >
            <span>THAT FEEL</span>
            <span style={{ marginLeft: 22, color: "#d6ff3f" }}>ALIVE.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 22,
            borderTop: "1px solid rgba(243, 239, 228, 0.22)",
          }}
        >
          <div style={{ fontSize: 18, color: "#9898a6", letterSpacing: 3 }}>
            CASABLANCA, MOROCCO — 33.57°N
          </div>
          <div
            style={{
              display: "flex",
              width: 220,
              height: 10,
              borderRadius: 10,
              background: "#d6ff3f",
            }}
          />
        </div>
      </div>
    ),
    size
  );
}