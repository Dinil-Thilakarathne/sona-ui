"use client";

import { Bell, Compass, Folder, House, Settings, Sparkles } from "lucide-react";

import AnimatedSwitch from "@/registry/sonaui/animated-switch/animated-switch";
import FluidTabs from "@/registry/sonaui/fluid-tabs/fluid-tabs";
import ImageTrail from "@/registry/sonaui/image-trail/image-trail";
import MagneticDock from "@/registry/sonaui/magnetic-dock/magnetic-dock";
import {
  PhysicsBody,
  PhysicsScene,
} from "@/registry/sonaui/physics-scene/physics-scene";
import RadialCardMarquee from "@/registry/sonaui/radial-card-marquee/radial-card-marquee";

import { Camera, Caption, cameraPush } from "../stage";
import { ease, mix, span } from "../timing";

const PHOTOS = [
  {
    label: "Tropical",
    alt: "Orange tropical drink",
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
  },
  {
    label: "Leaf",
    alt: "Leaf seen from below",
    image:
      "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=85",
  },
  {
    label: "Dubai",
    alt: "Dubai street with palm trees",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=85",
  },
  {
    label: "Coast",
    alt: "Bright outdoor scene",
    image:
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=900&q=85",
  },
  {
    label: "Arch",
    alt: "Warm architectural detail",
    image:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=85",
  },
];

const DOCK_ITEMS = [
  { id: "home", label: "Home", icon: House },
  { id: "projects", label: "Projects", icon: Folder },
  { id: "create", label: "Create", icon: Sparkles },
  { id: "explore", label: "Explore", icon: Compass },
  { id: "alerts", label: "Notifications", icon: Bell },
  { id: "settings", label: "Settings", icon: Settings },
];

/** The dark plinth every component shot is framed on. */
function Plinth({
  children,
  time,
  tilt = 0,
}: {
  children: React.ReactNode;
  time: number;
  tilt?: number;
}) {
  const settle = ease.out(span(time, 0, 1.1));
  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{
        perspective: 2200,
      }}
    >
      <div
        className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] shadow-[0_80px_160px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl"
        style={{
          width: 1180,
          height: 660,
          transform: `rotateX(${mix(6, tilt, settle)}deg) translate3d(0, ${mix(44, 0, settle)}px, 0) scale(${mix(0.96, 1, settle)})`,
          opacity: settle,
        }}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Shot 3 — magnetic dock.
 *
 * Driven by the renderer's real pointer, not by props: the magnification
 * curve, the neighbour falloff and the label reveal all come from the
 * component's own logic. Faking it would have been easier and would have
 * looked fake.
 */
export function DockScene({ time }: { time: number }) {
  const push = cameraPush(time, 6.3, { from: 1.1, to: 1.0, drift: 22 });

  return (
    <Camera {...push}>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 78%, rgba(91,140,255,0.22), transparent 72%)",
        }}
      />
      <Plinth time={time} tilt={2}>
        <div className="flex h-full w-full flex-col items-center justify-end pb-[72px]">
          <MagneticDock
            items={DOCK_ITEMS}
            magnification={1.85}
            distance={180}
            itemSize={64}
          />
        </div>
      </Plinth>
      <Caption text="Magnetic dock" time={time} start={1.0} end={6.3} />
    </Camera>
  );
}

/**
 * Shot 4 — radial card marquee.
 *
 * The camera tilts against the carousel's rotation. Opposed movement is what
 * gives a flat canvas parallax; moving both the same way flattens it again.
 */
export function MarqueeScene({ time }: { time: number }) {
  const push = cameraPush(time, 6.3, { from: 1.14, to: 1.02, drift: 10 });
  const tilt = mix(-2.2, 1.4, ease.inOut(span(time, 0, 6.3)));

  return (
    <Camera {...push} rotate={tilt}>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 55% at 50% 50%, rgba(139,92,246,0.2), transparent 70%)",
        }}
      />
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          opacity: ease.out(span(time, 0, 1.2)),
          transform: `scale(${mix(0.9, 1, ease.out(span(time, 0, 1.6)))})`,
        }}
      >
        <RadialCardMarquee items={PHOTOS} speed={0.26} />
      </div>
      <Caption text="Radial card marquee" time={time} start={1.0} end={6.3} />
    </Camera>
  );
}

/**
 * Shot 5 — physics scene.
 *
 * Real Matter.js bodies falling and settling. Because the renderer freezes the
 * clock and steps it at a fixed delta, the simulation is identical every
 * render — which is the only reason a physics shot can be in a reel at all.
 */
export function PhysicsScene_({ time }: { time: number }) {
  const push = cameraPush(time, 6.3, { from: 1.08, to: 1.0, drift: 16 });
  const stickers = [
    "OSS Sticker Next Dark.svg",
    "OSS Sticker Nitro.svg",
    "OSS Sticker Nuxt.svg",
    "OSS Sticker Svelte.svg",
    "OSS Sticker Turborepo.svg",
  ];

  return (
    <Camera {...push}>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 30%, rgba(34,211,238,0.16), transparent 70%)",
        }}
      />
      <Plinth time={time} tilt={0}>
        <PhysicsScene
          className="h-full w-full"
          gravity={{ x: 0, y: 0.78 }}
          enableDrag={false}
        >
          {stickers.map((file, index) => (
            <PhysicsBody
              key={file}
              aria-hidden="true"
              shape="circle"
              size={132}
              position={{ x: 180 + index * 200, y: -140 - index * 120 }}
              restitution={0.42}
              className="bg-contain bg-center bg-no-repeat"
              style={{
                backgroundImage: `url('/assets/physics-scence/${encodeURIComponent(file)}')`,
              }}
            />
          ))}
        </PhysicsScene>
      </Plinth>
      <Caption text="Physics scene" time={time} start={1.2} end={6.3} />
    </Camera>
  );
}

/**
 * Shot 6 — micro-interactions, shot close.
 *
 * Driven as controlled components off reel time rather than by a synthetic
 * pointer. For a switch and a tab strip the interaction is not the subject;
 * the easing is, and a tight close-up on the easing is worth more than a
 * visible cursor.
 */
export function MicroScene({ time }: { time: number }) {
  const switchOn = time > 1.5 && time < 4.4;
  const tabValue =
    time < 2.9 ? "overview" : time < 4.2 ? "activity" : "settings";

  const push = cameraPush(time, 5.5, { from: 1.0, to: 1.12, drift: 8 });

  return (
    <Camera {...push}>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 55% at 50% 50%, rgba(255,255,255,0.08), transparent 70%)",
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center gap-[120px]">
        <div
          className="flex flex-col items-center gap-10"
          style={{
            opacity: ease.out(span(time, 0.2, 1.1)),
            transform: `translate3d(0, ${mix(30, 0, ease.out(span(time, 0.2, 1.2)))}px, 0)`,
          }}
        >
          <AnimatedSwitch checked={switchOn} size="lg" enableDrag={false} />
          <span className="font-mono text-[13px] uppercase tracking-[0.3em] text-white/40">
            Switch
          </span>
        </div>

        <div
          className="flex flex-col items-center gap-10"
          style={{
            opacity: ease.out(span(time, 0.45, 1.35)),
            transform: `translate3d(0, ${mix(30, 0, ease.out(span(time, 0.45, 1.45)))}px, 0)`,
          }}
        >
          <FluidTabs
            value={tabValue}
            size="lg"
            tabs={[
              { value: "overview", title: "Overview" },
              { value: "activity", title: "Activity" },
              { value: "settings", title: "Settings" },
            ]}
          />
          <span className="font-mono text-[13px] uppercase tracking-[0.3em] text-white/40">
            Fluid tabs
          </span>
        </div>
      </div>
      <Caption text="The small things" time={time} start={1.4} end={5.5} />
    </Camera>
  );
}

/**
 * Shot 7 — image trail.
 *
 * The one shot that genuinely needs the renderer's pointer: the trail spawns
 * on pointer distance travelled, so the figure-of-eight in the pointer track
 * is what fills the frame.
 */
export function TrailScene({ time }: { time: number }) {
  const push = cameraPush(time, 5.3, { from: 1.04, to: 1.0, drift: 10 });

  return (
    <Camera {...push}>
      <ImageTrail
        images={PHOTOS.map((photo) => photo.image)}
        className="absolute inset-0"
        itemClassName="w-64 rounded-2xl"
        threshold={64}
        maxImages={10}
        lifetime={900}
        variant="blur"
      >
        <div className="flex h-full w-full items-center justify-center">
          <span
            className="font-sans text-[88px] font-medium tracking-tight text-white/80"
            style={{ opacity: ease.out(span(time, 0.3, 1.4)) }}
          >
            Pointer-aware.
          </span>
        </div>
      </ImageTrail>
      <Caption text="Image trail" time={time} start={1.0} end={5.3} />
    </Camera>
  );
}
