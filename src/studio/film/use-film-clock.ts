"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";

import { FILM_DURATION } from "./timeline";

declare global {
  interface Window {
    __sonaFilm?: { ready: boolean; seek(time: number): void };
  }
}

/** Plays in the browser; hands over to the renderer on the first seek. */
export function useFilmClock(duration = FILM_DURATION) {
  const [time, setTime] = useState(0);

  useEffect(() => {
    let raf = 0;
    let origin = 0;
    let seeked = false;
    let disposed = false;

    const handle = {
      ready: false,
      seek(next: number) {
        seeked = true;
        // Synchronous, so the frame is complete before it is photographed.
        flushSync(() => setTime(next));
      },
    };
    window.__sonaFilm = handle;

    const step = (now: number) => {
      if (seeked) return;
      origin ||= now;
      setTime(((now - origin) / 1000) % duration);
      raf = requestAnimationFrame(step);
    };

    document.fonts.ready.then(() => {
      if (disposed) return;
      handle.ready = true;
      raf = requestAnimationFrame(step);
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      if (window.__sonaFilm === handle) delete window.__sonaFilm;
    };
  }, [duration]);

  return time;
}
