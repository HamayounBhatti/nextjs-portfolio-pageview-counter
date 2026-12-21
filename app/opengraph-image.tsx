import { ImageResponse } from "next/server";

export const alt =
  "Hamayoun Bhatti — Software Engineer in Lahore, Laravel & Next.js Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background: "linear-gradient(to top left, #000000, #27272a, #000000)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 84,
            fontWeight: 700,
            letterSpacing: "-0.02em",
          }}
        >
          Hamayoun Bhatti
        </div>
        <div
          style={{
            marginTop: 24,
            width: 240,
            height: 2,
            background: "#a1a1aa",
          }}
        />
        <div
          style={{
            marginTop: 28,
            fontSize: 36,
            color: "#d4d4d8",
          }}
        >
          Software Engineer in Lahore — Laravel &amp; Next.js
        </div>
        <div
          style={{
            marginTop: 16,
            fontSize: 24,
            color: "#a1a1aa",
          }}
        >
          hamayounbhatti.vercel.app
        </div>
      </div>
    ),
    { ...size },
  );
}
