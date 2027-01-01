"use client";

import { Check, Download, Link2, Share } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import Link from "@/components/common/link";
import { TrackedExternalLink } from "@/components/common/tracked-external-link";
import { trackTracwellEvent } from "@/components/common/tracwell-provider";
import { useCopyToClipboard } from "@/components/copy-button/copy-button";
import { GIT_REP_LINK } from "@/lib/constants";
import { cn } from "@/lib/utils";
import Button, { buttonVariants } from "@/registry/sonaui/button/button";
import { RECAP_PATH, RECAP_URL, totals, VERCEL_COHORT_URL } from "./data";
import { coverRadius, starPath, zoom } from "./geometry";
import { gsap, MOTION_OK, useGSAP } from "./motion";
import styles from "./recap.module.css";
import { RecapCard } from "./recap-card";

const shareText = `Sona UI in 2026: ${totals.releases} releases, ${totals.newStars} new stars, and a place in the Vercel Open Source Program.`;
const postUrl = `https://x.com/intent/post?${new URLSearchParams({
  text: shareText,
  url: RECAP_URL,
})}`;

const FIRST_RADIUS = 5;

/** The year's best news, then the star opens once more and leaves the card behind. */
export function Finale() {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const stage = stageRef.current;
        const path = pathRef.current;
        if (!stage || !path) return;

        const flood = { progress: 0 };
        let halfWidth = 0;
        let halfHeight = 0;
        const measure = () => {
          halfWidth = stage.clientWidth / 2;
          halfHeight = stage.clientHeight / 2;
        };
        const draw = () => {
          const cover = coverRadius(halfWidth, halfHeight, 1.3) * 1.04;
          const radius =
            flood.progress === 0
              ? 0
              : zoom(FIRST_RADIUS, cover, flood.progress);
          path.setAttribute(
            "d",
            starPath(halfWidth, halfHeight, radius, radius * 1.3),
          );
        };
        measure();

        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top 45%",
              end: "bottom bottom",
              scrub: 0.4,
              invalidateOnRefresh: true,
              onRefresh: () => {
                measure();
                draw();
              },
            },
          })
          .fromTo(
            "[data-finale='line']",
            { yPercent: 125 },
            {
              yPercent: 0,
              duration: 0.14,
              stagger: 0.03,
              ease: "power3.out",
            },
            0,
          )
          .fromTo(
            "[data-finale='note']",
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.1, ease: "power2.out" },
            0.13,
          )
          .to(
            flood,
            { progress: 1, duration: 0.32, ease: "power1.in", onUpdate: draw },
            0.34,
          )
          .set("[data-finale='news']", { autoAlpha: 0 }, 0.66)
          .set("[data-finale='card-layer']", { autoAlpha: 1 }, 0.64)
          // The card comes up from the far side of the star, lying down.
          .fromTo(
            "[data-finale='card']",
            {
              y: () => halfHeight * 1.5,
              rotationX: 58,
              scale: 0.72,
              transformPerspective: 1400,
            },
            {
              y: 0,
              rotationX: 0,
              scale: 1,
              duration: 0.22,
              ease: "power3.out",
            },
            0.64,
          )
          .fromTo(
            "[data-finale='title']",
            { yPercent: 125 },
            { yPercent: 0, duration: 0.12, ease: "power3.out" },
            0.76,
          )
          .fromTo(
            "[data-finale='actions']",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.1, ease: "power2.out" },
            0.81,
          )
          .to({}, { duration: 0.1 }, 0.9);
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      data-theme="dark"
      aria-label="The Vercel Open Source Program, and the card"
      className="relative bg-background text-foreground motion-safe:h-[420vh]"
    >
      <div
        ref={stageRef}
        className="overflow-clip motion-safe:sticky motion-safe:top-0 motion-safe:h-lvh"
      >
        <div
          data-finale="news"
          className="grid place-items-center px-5 motion-safe:h-svh motion-reduce:py-32 sm:px-8"
        >
          <div className="flex w-full max-w-6xl flex-col gap-8">
            <h2 className="font-helvetica-neue font-medium text-[clamp(2.5rem,8.2vw,7.5rem)] leading-[0.97] tracking-[-0.045em]">
              {[
                "Vercel picked",
                "Sona UI for its",
                "Open Source",
                "Program.",
              ].map((line) => (
                <span key={line} className={styles.mask}>
                  <span data-finale="line" className="block">
                    {line}{" "}
                  </span>
                </span>
              ))}
            </h2>
            <p
              data-finale="note"
              className="text-lg text-muted-foreground leading-relaxed sm:text-xl"
            >
              <TrackedExternalLink
                href={VERCEL_COHORT_URL}
                eventProperties={{ location: "recap_2026" }}
                target="_blank"
                rel="noreferrer"
                className="rounded-sm text-foreground underline decoration-input underline-offset-4 focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-offset-4"
              >
                Summer 2026 cohort
              </TrackedExternalLink>
              , announced September 28.
            </p>
          </div>
        </div>

        <svg
          data-theme="light"
          role="presentation"
          className="pointer-events-none absolute inset-0 size-full text-background motion-reduce:hidden"
        >
          <path ref={pathRef} fill="currentColor" />
        </svg>

        <div
          data-theme="light"
          data-finale="card-layer"
          className="grid place-items-center px-5 text-foreground motion-safe:invisible motion-safe:absolute motion-safe:inset-x-0 motion-safe:top-0 motion-safe:h-svh motion-reduce:bg-background motion-reduce:py-24"
        >
          <div className="flex w-[min(100%,56rem,calc((100svh-17rem)*1.905))] flex-col items-center gap-7 motion-reduce:w-[min(100%,56rem)]">
            <h2 className="text-center font-helvetica-neue font-medium text-[clamp(1.75rem,4vw,3rem)] leading-none tracking-[-0.035em]">
              <span className={styles.mask}>
                <span data-finale="title" className="block">
                  That was 2026.
                </span>
              </span>
            </h2>
            <div data-finale="card" className="w-full">
              <TiltCard />
            </div>
            <div data-finale="actions">
              <ShareActions />
            </div>
          </div>
        </div>
      </div>
      {/* Where "Skip to the card" lands: the last screen of this section. */}
      <div
        id="card"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-lvh"
      />
    </section>
  );
}

const MAX_TILT = 9;

/** Leans toward the pointer and catches light where it points. */
function TiltCard() {
  const frameRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const frame = frameRef.current;
        const card = cardRef.current;
        if (!frame || !card) return;

        gsap.set(card, { transformPerspective: 1100 });
        const spring = { duration: 0.7, ease: "power3.out" };
        const tiltX = gsap.quickTo(card, "rotationX", spring);
        const tiltY = gsap.quickTo(card, "rotationY", spring);

        // Read from the still frame, not the leaning card, so it never chases itself.
        const lean = (event: PointerEvent) => {
          const box = frame.getBoundingClientRect();
          const x = gsap.utils.clamp(
            0,
            1,
            (event.clientX - box.left) / box.width,
          );
          const y = gsap.utils.clamp(
            0,
            1,
            (event.clientY - box.top) / box.height,
          );
          tiltY((x - 0.5) * 2 * MAX_TILT);
          tiltX((0.5 - y) * 2 * MAX_TILT);
          card.style.setProperty("--glare-x", `${x * 100}%`);
          card.style.setProperty("--glare-y", `${y * 100}%`);
          card.dataset.tilting = "true";
        };
        const rest = () => {
          tiltX(0);
          tiltY(0);
          delete card.dataset.tilting;
        };

        frame.addEventListener("pointerdown", lean);
        frame.addEventListener("pointermove", lean);
        frame.addEventListener("pointerleave", rest);
        frame.addEventListener("pointercancel", rest);
        return () => {
          frame.removeEventListener("pointerdown", lean);
          frame.removeEventListener("pointermove", lean);
          frame.removeEventListener("pointerleave", rest);
          frame.removeEventListener("pointercancel", rest);
          delete card.dataset.tilting;
        };
      });
    },
    { scope: frameRef },
  );

  return (
    <div ref={frameRef} className="touch-pan-y select-none">
      <div
        ref={cardRef}
        className="@container relative overflow-clip rounded-[clamp(0.75rem,2.2vw,1.75rem)] shadow-[0_2.5rem_5rem_-1.75rem_color-mix(in_oklab,var(--site-brand)_55%,transparent)]"
      >
        <RecapCard unit="cqw" />
        <div
          aria-hidden="true"
          className={cn("pointer-events-none absolute inset-0", styles.glare)}
        />
      </div>
    </div>
  );
}

function ShareActions() {
  const [canShare, setCanShare] = useState(false);
  const { copied, copy } = useCopyToClipboard(2000, () =>
    trackTracwellEvent("recap_shared", { method: "copy_link" }),
  );

  useEffect(() => setCanShare(typeof navigator.share === "function"), []);

  const share = async () => {
    try {
      await navigator.share({ text: shareText, url: RECAP_URL });
      trackTracwellEvent("recap_shared", { method: "share_sheet" });
    } catch {
      // Closing the share sheet rejects the promise. Nothing went wrong.
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {canShare && (
        <Button onClick={share}>
          <Share aria-hidden="true" className="size-4" />
          Share
        </Button>
      )}
      <Button
        variant={canShare ? "secondary" : "default"}
        onClick={() => copy(RECAP_URL)}
      >
        {copied ? (
          <Check aria-hidden="true" className="size-4" />
        ) : (
          <Link2 aria-hidden="true" className="size-4" />
        )}
        {/* Both labels share one cell, so the button keeps its width. */}
        <span className="grid" aria-live="polite">
          <span
            className={cn("col-start-1 row-start-1", copied && "invisible")}
          >
            Copy link
          </span>
          <span
            className={cn("col-start-1 row-start-1", !copied && "invisible")}
          >
            Copied
          </span>
        </span>
      </Button>
      <TrackedExternalLink
        href={postUrl}
        eventName="recap_shared"
        eventProperties={{ method: "x" }}
        target="_blank"
        rel="noreferrer"
        className={buttonVariants({ variant: "secondary" })}
      >
        Post on X
      </TrackedExternalLink>
      <TrackedExternalLink
        href={`${RECAP_PATH}/opengraph-image`}
        download="sona-ui-2026.png"
        eventName="recap_shared"
        eventProperties={{ method: "save_image" }}
        className={buttonVariants({ variant: "secondary" })}
      >
        <Download aria-hidden="true" className="size-4" />
        Save image
      </TrackedExternalLink>
    </div>
  );
}

export function RecapFooter() {
  return (
    <footer
      data-theme="light"
      className="bg-background px-5 pt-16 pb-10 text-foreground sm:px-8"
    >
      <div className="flex flex-col justify-between gap-10 border-border border-t pt-8 text-sm md:flex-row">
        <p className="max-w-[68ch] text-pretty text-muted-foreground leading-relaxed">
          Counted from the GitHub repository on January 1, 2027. Commits are
          those on master by author date, without merge commits and with bots
          included. Releases and stars use UTC dates, and stars that were later
          removed are not counted. Component counts compare the last commit of
          2025 with v3.0.0.
        </p>
        <nav aria-label="Sona UI" className="flex shrink-0 gap-6 font-medium">
          <Link
            href="/components"
            className="underline-offset-4 hover:underline"
          >
            Components
          </Link>
          <Link
            href="/docs/changelog"
            className="underline-offset-4 hover:underline"
          >
            Changelog
          </Link>
          <TrackedExternalLink
            href={GIT_REP_LINK}
            eventName="github_link_clicked"
            eventProperties={{ location: "recap_2026" }}
            target="_blank"
            rel="noreferrer"
            className="underline-offset-4 hover:underline"
          >
            GitHub
          </TrackedExternalLink>
        </nav>
      </div>
    </footer>
  );
}
