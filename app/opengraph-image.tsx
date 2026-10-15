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
          background: "#09090b",
          color: "#ededec",
          padding: "72px 80px",
        }}
      >
        <div
          style={{
            fontSize: 18,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#8a8a86",
          }}
        >
          MV
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 64,
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
            }}
          >
            Miodrag Vilotijević
          </div>
          <div
            style={{
              fontSize: 26,
              lineHeight: 1.35,
              color: "#8a8a86",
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
