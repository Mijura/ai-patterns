import { ImageResponse } from "next/og";

export const alt =
  "Miodrag Vilotijević — Books and notes from the startup journey";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f4f1ea",
          color: "#1a1916",
          padding: "72px 80px",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#6b6560",
          }}
        >
          MV
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 64,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              fontFamily: "Georgia, serif",
            }}
          >
            Miodrag Vilotijević
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.35,
              color: "#6b6560",
              maxWidth: 820,
            }}
          >
            Books and notes from the startup journey.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
