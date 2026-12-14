"use client";

import { useEffect, useState } from "react";

import { OpeningScene, TitleScene } from "./scenes/opening";
import { CloseScene, CountScene } from "./scenes/outro";
import {
  DockScene,
  MarqueeScene,
  MicroScene,
  PhysicsScene_,
  TrailScene,
} from "./scenes/showcase";
import { shotActive, shotOpacity, shotTime } from "./shot-list";
import { FilmTreatment, Layer, Stage } from "./stage";
import { REEL_HEIGHT, REEL_WIDTH } from "./timing";
import { useReelClock, useReelReady } from "./use-reel-clock";

/**
 * The reel.
 *
 * Shots are all mounted in document order and composited by opacity, which is
 * what makes the cross-dissolves possible — a shot that is fading out is still
 * a live component tree, still animating, right up to the last frame it is
 * visible on. Shots outside their window return null and cost nothing.
 */
export function Reel() {
  const time = useReelClock();
  const ready = useAssetsReady();
  useReelReady(ready);

  return (
    <Stage>
      <Layer opacity={shotOpacity("open", time)}>
        {shotActive("open", time) && (
          <OpeningScene time={shotTime("open", time)} />
        )}
      </Layer>

      <Layer opacity={shotOpacity("title", time)}>
        {shotActive("title", time) && (
          <TitleScene time={shotTime("title", time)} />
        )}
      </Layer>

      <Layer opacity={shotOpacity("dock", time)}>
        {shotActive("dock", time) && <DockScene time={shotTime("dock", time)} />}
      </Layer>

      <Layer opacity={shotOpacity("marquee", time)}>
        {shotActive("marquee", time) && (
          <MarqueeScene time={shotTime("marquee", time)} />
        )}
      </Layer>

      <Layer opacity={shotOpacity("physics", time)}>
        {shotActive("physics", time) && (
          <PhysicsScene_ time={shotTime("physics", time)} />
        )}
      </Layer>

      <Layer opacity={shotOpacity("micro", time)}>
        {shotActive("micro", time) && (
          <MicroScene time={shotTime("micro", time)} />
        )}
      </Layer>

      <Layer opacity={shotOpacity("trail", time)}>
        {shotActive("trail", time) && (
          <TrailScene time={shotTime("trail", time)} />
        )}
      </Layer>

      <Layer opacity={shotOpacity("count", time)}>
        {shotActive("count", time) && (
          <CountScene time={shotTime("count", time)} />
        )}
      </Layer>

      <Layer opacity={shotOpacity("close", time)}>
        {shotActive("close", time) && (
          <CloseScene time={shotTime("close", time)} />
        )}
      </Layer>

      <FilmTreatment time={time} />

      {/* Offscreen preload. Every photo the reel uses is decoded before the
          renderer takes its first frame, so no shot can pop in half-loaded. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 h-px w-px overflow-hidden opacity-0"
        style={{ width: REEL_WIDTH * 0, height: REEL_HEIGHT * 0 }}
      >
        <PreloadPhotos />
      </div>
    </Stage>
  );
}

const PRELOAD = [
  "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=85",
  "/assets/physics-scence/OSS%20Sticker%20Next%20Dark.svg",
  "/assets/physics-scence/OSS%20Sticker%20Nitro.svg",
  "/assets/physics-scence/OSS%20Sticker%20Nuxt.svg",
  "/assets/physics-scence/OSS%20Sticker%20Svelte.svg",
  "/assets/physics-scence/OSS%20Sticker%20Turborepo.svg",
];

function PreloadPhotos() {
  return (
    <>
      {PRELOAD.map((src) => (
        // Deliberately a plain img: next/image would rewrite these through the
        // optimiser and defeat the point of preloading the exact bytes the
        // scenes will request.
        // eslint-disable-next-line @next/next/no-img-element
        <img key={src} src={src} alt="" width={1} height={1} />
      ))}
    </>
  );
}

/** True once fonts and every preloaded image have resolved. */
function useAssetsReady() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const images = PRELOAD.map((src) => {
      const image = new Image();
      image.src = src;
      return image.decode().catch(() => undefined);
    });

    Promise.all([document.fonts.ready, ...images]).then(() => {
      if (!cancelled) setReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return ready;
}
