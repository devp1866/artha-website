import { ImageResponse } from "next/og";

export const alt = "Artha — Personal Finance & Ledger Tracker";
export const size = { width: 1200, height: 630 };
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
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0A1118",
          color: "white",
        }}
      >
        <div
          style={{
            fontSize: 160,
            fontWeight: "bold",
            background: "linear-gradient(to right, #FFDBBB, #BADFFF, #BAFFF5)",
            backgroundClip: "text",
            color: "transparent",
            marginBottom: 20,
          }}
        >
          Artha
        </div>
        <div style={{ fontSize: 40, color: "#496580", marginTop: 20 }}>
          Personal Finance & Ledger Tracker
        </div>
      </div>
    ),
    { ...size }
  );
}
