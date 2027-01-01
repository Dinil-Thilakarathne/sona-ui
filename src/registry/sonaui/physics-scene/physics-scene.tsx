"use client";

import Matter from "matter-js";
import {
  type HTMLAttributes,
  type ReactNode,
  type PointerEvent as ReactPointerEvent,
  useEffect,
  useRef,
} from "react";

import { useReducedMotion } from "@/lib/sona-reduced-motion";
import { cn } from "@/lib/sona-utils";

type Point = { x: number; y: number };
type Shape = "circle" | "rectangle" | "polygon";

type PhysicsBodyRecord = {
  body: Matter.Body;
  element: HTMLDivElement;
  /** Rendered size after `referenceWidth` scaling. */
  width: number;
  height: number;
};

type ActiveDrag = {
  body: Matter.Body;
  element: HTMLDivElement;
  width: number;
  height: number;
  offset: Point;
  pointerId: number;
  origin: Point;
  previous: Point;
  previousTime: number;
  moved: boolean;
};

const WALL_THICKNESS = 96;
const DRAG_THRESHOLD = 4;

function clamp(value: number, minimum: number, maximum: number) {
  return Math.min(Math.max(value, minimum), maximum);
}

/** Scene width over `referenceWidth`, never above 1: bodies shrink to fit but are not enlarged. */
function sceneScale(sceneWidth: number, referenceWidth: number | undefined) {
  if (!referenceWidth || referenceWidth <= 0 || sceneWidth <= 0) return 1;
  return Math.min(1, sceneWidth / referenceWidth);
}

/**
 * A bounded Matter.js simulation surface that lets predefined shape bodies fall,
 * collide, and respond directly to pointer dragging.
 */
export interface PhysicsSceneProps
  extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  /** PhysicsBody elements that supply visual content and collision geometry. */
  children: ReactNode;
  /** The horizontal and vertical gravity applied to every dynamic body. @default { x: 0, y: 0.8 } */
  gravity?: Point;
  /** Default surface friction for bodies that do not set their own friction. @default 0.08 */
  friction?: number;
  /** Default collision bounce for bodies that do not set their own restitution. @default 0.32 */
  restitution?: number;
  /** Multiplies velocity after a collision. Use 1 for natural Matter.js impact response. @default 1 */
  collisionForce?: number;
  /** Pauses the simulation without changing the bodies' current positions. @default false */
  paused?: boolean;
  /** Enables direct pointer dragging for non-interactive shape content. @default true */
  enableDrag?: boolean;
  /** Allows bodies to rotate from collision and drag momentum. @default true */
  allowRotation?: boolean;
  /** Recreates the scene when this value changes. @default undefined */
  resetKey?: React.Key;
  /**
   * The scene width in pixels that body sizes and positions are authored for. When the scene is narrower at start, both are scaled down by the ratio; they are never scaled up. Omit to use the authored values as they are.
   * @default undefined
   */
  referenceWidth?: number;
  /** Accessible label for the simulation region. @default "Physics scene" */
  ariaLabel?: string;
}

type SharedPhysicsBodyProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  /** Optional content displayed inside the physical body. @default undefined */
  children?: ReactNode;
  /** Initial body center in pixels, relative to the scene. Omit for a loose falling pile. @default undefined */
  position?: Point;
  /** Surface friction for this body. @default undefined */
  friction?: number;
  /** Collision bounce for this body. @default undefined */
  restitution?: number;
  /** Makes the body immovable. @default false */
  static?: boolean;
};

/** A configurable visual body with circle, rectangle, or polygon collision geometry. */
export interface PhysicsBodyProps extends SharedPhysicsBodyProps {
  /** Collision geometry used by Matter.js. */
  shape: Shape;
  /** Equal width and height in pixels for circle and polygon bodies. @default 96 */
  size?: number;
  /** Width of a rectangle body in pixels. @default 152 */
  width?: number;
  /** Height of a rectangle body in pixels. @default 96 */
  height?: number;
  /** Number of equal sides in the polygon. @default 6 */
  sides?: number;
}

/** A round convenience wrapper around PhysicsBody. */
export interface PhysicsCircleProps extends SharedPhysicsBodyProps {
  /** Diameter of the circle in pixels. @default 96 */
  size?: number;
}

/** A rectangular convenience wrapper around PhysicsBody. */
export interface PhysicsRectangleProps extends SharedPhysicsBodyProps {
  /** Width of the rectangle in pixels. @default 152 */
  width?: number;
  /** Height of the rectangle in pixels. @default 96 */
  height?: number;
}

/** A regular polygon convenience wrapper around PhysicsBody. */
export interface PhysicsPolygonProps extends SharedPhysicsBodyProps {
  /** Diameter of the polygon in pixels. @default 104 */
  size?: number;
  /** Number of equal sides in the polygon. @default 6 */
  sides?: number;
}

function numberAttribute(value: number | undefined) {
  return value === undefined ? undefined : String(value);
}

export function PhysicsBody({
  children,
  className,
  shape,
  size,
  width: widthProp,
  height: heightProp,
  sides,
  position,
  friction,
  restitution,
  static: isStatic = false,
  style,
  ...props
}: PhysicsBodyProps) {
  const width = widthProp ?? (shape === "rectangle" ? 152 : (size ?? 96));
  const height = heightProp ?? (shape === "rectangle" ? 96 : (size ?? 96));

  return (
    <div
      {...props}
      data-physics-body
      data-physics-friction={numberAttribute(friction)}
      data-physics-height={height}
      data-physics-position-x={numberAttribute(position?.x)}
      data-physics-position-y={numberAttribute(position?.y)}
      data-physics-restitution={numberAttribute(restitution)}
      data-physics-shape={shape}
      data-physics-sides={numberAttribute(sides)}
      data-physics-static={isStatic || undefined}
      data-physics-width={width}
      className={cn(
        "absolute top-0 left-0 grid touch-none place-items-center select-none opacity-0 will-change-transform",
        className,
      )}
      style={{ ...style, height, width }}
    >
      {children}
    </div>
  );
}

export function PhysicsCircle({ size = 96, ...props }: PhysicsCircleProps) {
  return <PhysicsBody {...props} shape="circle" size={size} />;
}

export function PhysicsRectangle({
  width = 152,
  height = 96,
  ...props
}: PhysicsRectangleProps) {
  return (
    <PhysicsBody {...props} shape="rectangle" width={width} height={height} />
  );
}

export function PhysicsPolygon({
  size = 104,
  sides = 6,
  ...props
}: PhysicsPolygonProps) {
  return (
    <PhysicsBody
      {...props}
      shape="polygon"
      size={size}
      sides={Math.max(3, Math.round(sides))}
    />
  );
}

function pointFromEvent(element: HTMLElement, event: ReactPointerEvent) {
  const rect = element.getBoundingClientRect();
  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

function positionElement(record: PhysicsBodyRecord) {
  const { body, element, width, height } = record;
  element.style.opacity = "1";
  element.style.transform = `translate3d(${body.position.x - width / 2}px, ${body.position.y - height / 2}px, 0) rotate(${body.angle}rad)`;
}

function positionStaticElements(
  root: HTMLElement,
  size: { width: number },
  referenceWidth: number | undefined,
) {
  const elements = Array.from(
    root.querySelectorAll<HTMLDivElement>("[data-physics-body]"),
  );
  const scale = sceneScale(size.width, referenceWidth);
  const columns = Math.max(1, Math.floor(size.width / (144 * scale)));

  for (const [index, element] of elements.entries()) {
    const width = Number(element.dataset.physicsWidth) * scale;
    const height = Number(element.dataset.physicsHeight) * scale;
    element.style.width = `${width}px`;
    element.style.height = `${height}px`;
    const column = index % columns;
    const row = Math.floor(index / columns);
    const x = Math.max(16, (size.width - columns * width) / 2) + column * width;
    const y = 24 + row * (height + 18);
    element.style.opacity = "1";
    element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }
}

function PhysicsScene({
  children,
  className,
  gravity = { x: 0, y: 0.8 },
  friction = 0.08,
  restitution = 0.32,
  collisionForce = 1,
  paused = false,
  enableDrag = true,
  allowRotation = true,
  resetKey,
  referenceWidth,
  ariaLabel = "Physics scene",
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onClickCapture,
  ...props
}: PhysicsSceneProps) {
  const shouldReduceMotion = useReducedMotion();
  const rootRef = useRef<HTMLElement>(null);
  const recordsRef = useRef(new Map<HTMLDivElement, PhysicsBodyRecord>());
  const pausedRef = useRef(paused);
  const dragEnabledRef = useRef(enableDrag);
  const activeDragRef = useRef<ActiveDrag | null>(null);
  const suppressClickRef = useRef(false);

  pausedRef.current = paused;
  dragEnabledRef.current = enableDrag;

  useEffect(() => {
    void resetKey;
    const root = rootRef.current;
    if (!root) return;

    const start = (sceneRect: { width: number; height: number }) => {
      if (shouldReduceMotion) {
        positionStaticElements(root, sceneRect, referenceWidth);
        return () => {};
      }
      const scale = sceneScale(sceneRect.width, referenceWidth);
      const engine = Matter.Engine.create({
        gravity: { x: gravity.x, y: gravity.y },
      });
      const impactMultiplier = clamp(collisionForce, 0, 1.75);
      const records = recordsRef.current;
      records.clear();

      const createWalls = (width: number, height: number) => [
        Matter.Bodies.rectangle(
          width / 2,
          -WALL_THICKNESS / 2,
          width + WALL_THICKNESS * 2,
          WALL_THICKNESS,
          {
            isStatic: true,
          },
        ),
        Matter.Bodies.rectangle(
          width / 2,
          height + WALL_THICKNESS / 2,
          width + WALL_THICKNESS * 2,
          WALL_THICKNESS,
          {
            isStatic: true,
          },
        ),
        Matter.Bodies.rectangle(
          -WALL_THICKNESS / 2,
          height / 2,
          WALL_THICKNESS,
          height + WALL_THICKNESS * 2,
          {
            isStatic: true,
          },
        ),
        Matter.Bodies.rectangle(
          width + WALL_THICKNESS / 2,
          height / 2,
          WALL_THICKNESS,
          height + WALL_THICKNESS * 2,
          {
            isStatic: true,
          },
        ),
      ];

      let walls = createWalls(sceneRect.width, sceneRect.height);
      Matter.Composite.add(engine.world, walls);

      const elements = Array.from(
        root.querySelectorAll<HTMLDivElement>("[data-physics-body]"),
      );
      const bodies = elements.map((element, index) => {
        const width = Number(element.dataset.physicsWidth) * scale;
        const height = Number(element.dataset.physicsHeight) * scale;
        element.style.width = `${width}px`;
        element.style.height = `${height}px`;
        const positionX = Number(element.dataset.physicsPositionX) * scale;
        const positionY = Number(element.dataset.physicsPositionY) * scale;
        const bodyFriction = element.dataset.physicsFriction;
        const bodyRestitution = element.dataset.physicsRestitution;
        const x = Number.isFinite(positionX)
          ? positionX
          : clamp(
              sceneRect.width * (0.16 + ((index * 0.237) % 0.68)),
              width / 2 + 16,
              sceneRect.width - width / 2 - 16,
            );
        const y = Number.isFinite(positionY)
          ? positionY
          : Math.min(
              sceneRect.height - height / 2 - 16,
              height / 2 + 24 + index * (height * 0.35),
            );
        const options = {
          friction:
            bodyFriction === undefined ? friction : Number(bodyFriction),
          restitution:
            bodyRestitution === undefined
              ? restitution
              : Number(bodyRestitution),
          isStatic: element.dataset.physicsStatic === "true",
        };
        const shape = element.dataset.physicsShape as Shape;
        const body =
          shape === "circle"
            ? Matter.Bodies.circle(x, y, width / 2, options)
            : shape === "polygon"
              ? Matter.Bodies.polygon(
                  x,
                  y,
                  Number(element.dataset.physicsSides) || 6,
                  Math.min(width, height) / 2,
                  options,
                )
              : Matter.Bodies.rectangle(x, y, width, height, options);

        if (!allowRotation) Matter.Body.setInertia(body, Infinity);
        const record = { body, element, width, height };
        records.set(element, record);
        positionElement(record);
        return body;
      });

      Matter.Composite.add(engine.world, bodies);

      const amplifyCollision = (
        event: Matter.IEventCollision<Matter.Engine>,
      ) => {
        if (impactMultiplier === 1) return;
        for (const pair of event.pairs) {
          for (const body of [pair.bodyA, pair.bodyB]) {
            if (!body.isStatic) {
              Matter.Body.setVelocity(body, {
                x: body.velocity.x * impactMultiplier,
                y: body.velocity.y * impactMultiplier,
              });
            }
          }
        }
      };
      Matter.Events.on(engine, "collisionStart", amplifyCollision);

      let frameId = 0;
      let previousTime = performance.now();
      const tick = (now: number) => {
        if (!pausedRef.current && !document.hidden) {
          Matter.Engine.update(engine, Math.min(now - previousTime, 1000 / 30));
          for (const record of records.values()) positionElement(record);
        }
        previousTime = now;
        frameId = requestAnimationFrame(tick);
      };
      frameId = requestAnimationFrame(tick);

      const resizeObserver = new ResizeObserver(([entry]) => {
        if (!entry) return;
        const { width, height } = entry.contentRect;
        Matter.Composite.remove(engine.world, walls);
        walls = createWalls(width, height);
        Matter.Composite.add(engine.world, walls);

        // Shrinking the scene can leave bodies outside the new walls, where
        // nothing can bring them back. Pull them inside.
        for (const record of records.values()) {
          const bodyWidth = record.width;
          const bodyHeight = record.height;
          Matter.Body.setPosition(record.body, {
            x: clamp(
              record.body.position.x,
              bodyWidth / 2,
              Math.max(bodyWidth / 2, width - bodyWidth / 2),
            ),
            y: clamp(
              record.body.position.y,
              bodyHeight / 2,
              Math.max(bodyHeight / 2, height - bodyHeight / 2),
            ),
          });
          positionElement(record);
        }
      });
      resizeObserver.observe(root);

      return () => {
        cancelAnimationFrame(frameId);
        resizeObserver.disconnect();
        Matter.Events.off(engine, "collisionStart", amplifyCollision);
        records.clear();
        Matter.Engine.clear(engine);
      };
    };

    // A scene can mount with no size yet (hidden tab, collapsed parent, a card
    // still laying out). Start as soon as it reports one instead of staying empty.
    const initial = root.getBoundingClientRect();
    if (initial.width > 0 && initial.height > 0) {
      const stop = start(initial);
      return stop;
    }
    let stop: (() => void) | undefined;
    const waiter = new ResizeObserver(([entry]) => {
      const size = entry?.contentRect;
      if (!size || size.width === 0 || size.height === 0) return;
      waiter.disconnect();
      stop = start(size);
    });
    waiter.observe(root);
    return () => {
      waiter.disconnect();
      stop?.();
    };
  }, [
    allowRotation,
    collisionForce,
    friction,
    gravity.x,
    gravity.y,
    referenceWidth,
    resetKey,
    restitution,
    shouldReduceMotion,
  ]);

  const finishDrag = (event: ReactPointerEvent<HTMLElement>) => {
    const activeDrag = activeDragRef.current;
    if (!activeDrag || activeDrag.pointerId !== event.pointerId) return;
    const root = rootRef.current;
    if (root?.hasPointerCapture(event.pointerId)) {
      root.releasePointerCapture(event.pointerId);
    }
    if (activeDrag.moved) suppressClickRef.current = true;
    activeDragRef.current = null;
  };

  return (
    <section
      {...props}
      ref={rootRef}
      aria-label={ariaLabel}
      className={cn(
        "relative isolate min-h-64 overflow-hidden rounded-3xl border border-border bg-muted",
        // Bodies block touch panning so they can be dragged. Without drag,
        // let the page scroll over them.
        !enableDrag && "[&_[data-physics-body]]:touch-auto",
        className,
      )}
      onClickCapture={(event) => {
        if (suppressClickRef.current) {
          event.preventDefault();
          event.stopPropagation();
          suppressClickRef.current = false;
        }
        onClickCapture?.(event);
      }}
      onPointerCancel={(event) => {
        finishDrag(event);
        onPointerCancel?.(event);
      }}
      onPointerDown={(event) => {
        const target = event.target as HTMLElement;
        const element = target.closest<HTMLDivElement>("[data-physics-body]");
        const record = element ? recordsRef.current.get(element) : undefined;
        const isInteractive = target.closest(
          "a, button, input, select, textarea, [contenteditable='true']",
        );

        if (
          event.button === 0 &&
          dragEnabledRef.current &&
          record &&
          !record.body.isStatic &&
          !isInteractive
        ) {
          const point = pointFromEvent(event.currentTarget, event);
          event.currentTarget.setPointerCapture(event.pointerId);
          activeDragRef.current = {
            body: record.body,
            element: record.element,
            width: record.width,
            height: record.height,
            offset: {
              x: point.x - record.body.position.x,
              y: point.y - record.body.position.y,
            },
            pointerId: event.pointerId,
            origin: point,
            previous: point,
            previousTime: event.timeStamp,
            moved: false,
          };
        }
        onPointerDown?.(event);
      }}
      onPointerMove={(event) => {
        const activeDrag = activeDragRef.current;
        if (activeDrag?.pointerId === event.pointerId) {
          const point = pointFromEvent(event.currentTarget, event);
          const distance = Math.hypot(
            point.x - activeDrag.origin.x,
            point.y - activeDrag.origin.y,
          );
          if (distance > DRAG_THRESHOLD) activeDrag.moved = true;

          if (activeDrag.moved) {
            event.preventDefault();
            const elapsed = Math.max(
              1,
              event.timeStamp - activeDrag.previousTime,
            );
            const { width, height } = activeDrag;
            const sceneRect = event.currentTarget.getBoundingClientRect();
            Matter.Body.setPosition(activeDrag.body, {
              x: clamp(
                point.x - activeDrag.offset.x,
                width / 2,
                sceneRect.width - width / 2,
              ),
              y: clamp(
                point.y - activeDrag.offset.y,
                height / 2,
                sceneRect.height - height / 2,
              ),
            });
            Matter.Body.setVelocity(activeDrag.body, {
              x: ((point.x - activeDrag.previous.x) / elapsed) * 16.67,
              y: ((point.y - activeDrag.previous.y) / elapsed) * 16.67,
            });
            activeDrag.previous = point;
            activeDrag.previousTime = event.timeStamp;
            positionElement(
              recordsRef.current.get(activeDrag.element) ?? {
                ...activeDrag,
              },
            );
          }
        }
        onPointerMove?.(event);
      }}
      onPointerUp={(event) => {
        finishDrag(event);
        onPointerUp?.(event);
      }}
    >
      {children}
    </section>
  );
}

export { PhysicsScene };
export default PhysicsScene;
