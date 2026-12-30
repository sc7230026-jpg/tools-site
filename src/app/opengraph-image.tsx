import { ImageResponse } from "next/og";

export const alt = "RetireSmart 401(k) Retirement Calculator";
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
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#0f172a",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            marginBottom: "48px",
          }}
        >
          <div
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "18px",
              backgroundColor: "#10B981",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "40px",
              fontWeight: 800,
            }}
          >
            R
          </div>
          <div style={{ fontSize: "44px", fontWeight: 800 }}>RetireSmart</div>
        </div>
        <div
          style={{
            fontSize: "76px",
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: "28px",
          }}
        >
          401(k) Retirement Calculator
        </div>
        <div style={{ fontSize: "34px", color: "#cbd5e1", lineHeight: 1.4 }}>
          Employer match, Roth vs Traditional, and 2026 IRS limits — free, in
          your browser.
        </div>
      </div>
    ),
    size,
  );
}
