import type { CSSProperties, ReactNode } from "react";

import { ease, span } from "../reel/timing";
import type { Lens, Point } from "./space-math";

const soften = (blur: number) => (blur > 0.15 ? `blur(${blur}px)` : undefined);

const LAYERS = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const THIN = [2, 5, 8];

/**
 * A slab with real thickness: stacked edges behind a live face, and a shadow
 * on the wall behind it. Chrome paints 3D content once at its flat size, so
 * `detail` enlarges the layout and the transform shrinks it back.
 */
export function Slab({
  width,
  height,
  radius,
  at,
  rx = 0,
  ry = 0,
  rz = 0,
  lens,
  detail = 2,
  thickness = 2,
  simple = false,
  wall = -170,
  edge = "linear-gradient(135deg, #f7f9fd, #aeb9cc 90%)",
  face,
  children,
}: {
  width: number;
  height: number;
  radius: number;
  at: Point;
  rx?: number;
  ry?: number;
  rz?: number;
  lens: Lens;
  detail?: number;
  thickness?: number;
  /** Fewer edge layers, for slabs that are never seen up close. */
  simple?: boolean;
  /** Where the shadow falls, or `null` for none. */
  wall?: number | null;
  edge?: string;
  face?: CSSProperties;
  children?: ReactNode;
}) {
  const filter = soften(lens.blur);
  const lift = wall === null ? 0 : at.z - wall;
  const shine = 50 + ry * 1.6 - rx * 0.8;
  // Out of focus, stacked blurs leave specks at their faint edges, and one
  // layer looks the same.
  const layers = lens.blur > 2 ? [5] : simple ? THIN : LAYERS;
  return (
    <>
      {wall !== null && (
        <div
          className="absolute bg-[#3a4c76]"
          style={{
            width,
            height,
            left: -width / 2,
            top: -height / 2,
            borderRadius: radius,
            opacity: 0.2 * lens.opacity,
            filter: `blur(${16 + lift * 0.14 + lens.blur}px)`,
            transform: `translate3d(${at.x + lift * 0.16}px, ${at.y + lift * 0.34}px, ${wall + 1}px)`,
          }}
        />
      )}
      <div
        className="absolute"
        style={{
          transformStyle: "preserve-3d",
          transform: `translate3d(${at.x}px, ${at.y}px, ${at.z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale3d(${1 / detail}, ${1 / detail}, ${1 / detail})`,
        }}
      >
        <div
          className="absolute"
          style={{
            zoom: detail,
            width,
            height,
            left: -width / 2,
            top: -height / 2,
            transformStyle: "preserve-3d",
          }}
        >
          {layers.map((layer) => (
            <div
              key={layer}
              className="absolute inset-0"
              style={{
                borderRadius: radius,
                background: edge,
                filter,
                opacity: lens.opacity,
                transform: `translateZ(${-layer * thickness}px)`,
              }}
            />
          ))}
          <div
            className="absolute inset-0"
            style={{
              borderRadius: radius,
              filter,
              opacity: lens.opacity,
              background: `linear-gradient(${120 + ry}deg, #fff ${shine - 40}%, #eef2f8 ${shine + 60}%)`,
              boxShadow:
                "inset 0 0 0 1px rgba(255,255,255,0.95), inset 0 -1px 1px rgba(120,135,165,0.28)",
              ...face,
            }}
          >
            {children}
          </div>
        </div>
      </div>
    </>
  );
}

const TEXT_DETAIL = 2;

/** One line of type standing in the world. Letters rise into focus in turn. */
export function Line({
  text,
  time,
  start,
  end = Number.POSITIVE_INFINITY,
  at,
  size,
  align = "left",
  color = "#14161d",
  lens,
  step = 0.03,
  mono = false,
}: {
  text: string;
  time: number;
  start: number;
  /** When the line has faded out again. */
  end?: number;
  at: Point;
  size: number;
  align?: "left" | "center" | "right";
  /** One colour, or two to blend across the line. */
  color?: string | readonly [string, string];
  lens: Lens;
  step?: number;
  mono?: boolean;
}) {
  const leave = ease.soft(span(time, end - 0.4, end));
  if (time < start || leave >= 1) return null;
  const [first, last] = typeof color === "string" ? [color, color] : color;
  const blend = (index: number) =>
    `color-mix(in oklab, ${last} ${(index / text.length) * 100}%, ${first})`;
  const shift = { left: 0, center: -50, right: -100 }[align];
  return (
    <div
      className="absolute left-0 top-0 whitespace-pre"
      style={{
        transformOrigin: "0 0",
        transform: `translate3d(${at.x}px, ${at.y}px, ${at.z}px) scale(${1 / TEXT_DETAIL}) translate(${shift}%, -50%)`,
        fontFamily: mono ? "var(--font-geist-mono)" : "var(--font-geist-sans)",
        fontSize: size * TEXT_DETAIL,
        fontWeight: mono ? 400 : 600,
        lineHeight: 1.15,
        letterSpacing: mono ? "-0.03em" : "-0.055em",
        opacity: lens.opacity * (1 - leave),
        filter: soften((lens.blur + leave * 14) * TEXT_DETAIL),
      }}
    >
      {Array.from(text, (letter, index) => {
        const p = ease.out(
          span(time, start + index * step, start + index * step + 0.75),
        );
        return (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: fixed text
            key={index}
            className="inline-block bg-clip-text pr-[0.06em] mr-[-0.06em] text-transparent"
            style={{
              backgroundImage: `linear-gradient(90deg, ${blend(index)}, ${blend(index + 1)})`,
              opacity: p,
              filter: soften((1 - p) * size * 0.16),
              transform: `translateY(${(1 - p) * 0.35}em)`,
            }}
          >
            {letter}
          </span>
        );
      })}
    </div>
  );
}
