import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0A1118",
          color: "#BAFFF5",
          fontSize: 100,
          fontWeight: "bold",
        }}
      >
        A
      </div>
    ),
    { ...size }
  );
}
