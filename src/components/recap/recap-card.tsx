import type { CSSProperties } from "react";

import { totals } from "./data";
import { starPath } from "./geometry";

export const CARD_WIDTH = 1200;
export const CARD_HEIGHT = 630;
export const CARD_ALT = `Sona UI in 2026: ${totals.releases} releases, ${totals.newStars} new stars, ${totals.components} components, and a place in the Vercel Open Source Program.`;

const BLUE = "#304dff"; // --site-brand; the image renderer cannot read CSS variables
const PAPER = "#f9f9f9"; // --background, light

const stats = [
  { value: totals.releases, label: "releases" },
  { value: totals.newStars, label: "new stars" },
  {
    value: totals.components,
    label: `components, up from ${totals.componentsBefore}`,
  },
];

/**
 * The card, drawn once for two places: the link preview image (`unit="px"`)
 * and the page (`unit="cqw"`, where it scales with its container). Inline
 * styles only, because the image renderer supports nothing else.
 */
export function RecapCard({ unit = "px" }: { unit?: "px" | "cqw" }) {
  const u = (pixels: number) =>
    unit === "px" ? pixels : `${(pixels / CARD_WIDTH) * 100}cqw`;

  const digit = 432;
  const digitStyle: CSSProperties = {
    display: "flex",
    fontSize: u(digit),
    lineHeight: 1,
    letterSpacing: u(-digit * 0.045),
  };

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: u(CARD_WIDTH),
        height: u(CARD_HEIGHT),
        padding: u(52),
        overflow: "hidden",
        background: BLUE,
        color: PAPER,
        fontFamily:
          unit === "px" ? "Helvetica Neue" : "var(--font-helvetica-neue)",
        fontWeight: 500,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: u(30),
          lineHeight: 1,
          letterSpacing: u(-0.6),
        }}
      >
        <div style={{ display: "flex" }}>Sona UI</div>
        <div style={{ display: "flex" }}>sonaui.com/2026</div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: u(312),
        }}
      >
        <div style={digitStyle}>2</div>
        {/* A digit is 0.714em tall and its center sits 0.022em below the line's. */}
        <svg
          viewBox="-50 -50 100 100"
          preserveAspectRatio="none"
          width={unit === "px" ? digit * 0.55 : undefined}
          height={unit === "px" ? digit * 0.714 : undefined}
          role="presentation"
          style={{
            width: u(digit * 0.55),
            height: u(digit * 0.714),
            marginTop: u(digit * 0.044),
            marginLeft: u(digit * 0.06),
            marginRight: u(digit * 0.018),
            flexShrink: 0,
          }}
        >
          <path d={starPath(0, 0, 50, 50)} fill={PAPER} />
        </svg>
        {/* The margin evens out the last digit's negative tracking. */}
        <div style={{ ...digitStyle, marginRight: u(digit * 0.05) }}>26</div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex" }}>
          {stats.map(({ value, label }) => (
            <div
              key={label}
              style={{
                display: "flex",
                flexDirection: "column",
                marginRight: u(56),
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: u(58),
                  lineHeight: 1,
                  letterSpacing: u(-2.4),
                }}
              >
                {String(value)}
              </div>
              <div
                style={{
                  display: "flex",
                  marginTop: u(8),
                  fontSize: u(25),
                  lineHeight: 1.1,
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            fontSize: u(25),
            lineHeight: 1.25,
          }}
        >
          <div style={{ display: "flex" }}>Vercel Open Source Program</div>
          <div style={{ display: "flex" }}>Summer 2026</div>
        </div>
      </div>
    </div>
  );
}
