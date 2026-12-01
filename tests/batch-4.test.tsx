import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  PhysicsCircle,
  PhysicsScene,
} from "@/registry/sonaui/physics-scene/physics-scene";
import RippleButton from "@/registry/sonaui/ripple-button/ripple-button";
import StaggerText from "@/registry/sonaui/stagger-text/stagger-text";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("ripple-button", () => {
  it("defaults to type=button", () => {
    render(<RippleButton>Go</RippleButton>);
    expect(screen.getByRole("button").getAttribute("type")).toBe("button");
  });
});

describe("stagger-text", () => {
  it.each(["span", "h2"] as const)("exposes the text as <%s>", (tag) => {
    render(<StaggerText text="Hello" as={tag} />);
    // Per-character spans are aria-hidden; one sr-only node carries the text.
    expect(screen.getByText("Hello").className).toContain("sr-only");
  });
});

describe("physics-scene", () => {
  it("lets the page scroll over bodies when drag is disabled", () => {
    const { container } = render(
      <PhysicsScene enableDrag={false}>
        <PhysicsCircle />
      </PhysicsScene>,
    );
    expect(container.querySelector("section")?.className).toContain(
      "touch-auto",
    );
  });

  it("keeps blocking touch panning when drag is enabled", () => {
    const { container } = render(
      <PhysicsScene>
        <PhysicsCircle />
      </PhysicsScene>,
    );
    expect(container.querySelector("section")?.className).not.toContain(
      "touch-auto",
    );
  });

  it("pulls bodies back inside when the scene shrinks", () => {
    vi.useFakeTimers();
    let resize: ResizeObserverCallback = () => {};
    vi.stubGlobal(
      "ResizeObserver",
      class {
        constructor(callback: ResizeObserverCallback) {
          resize = callback;
        }
        observe() {}
        disconnect() {}
      },
    );
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) =>
      setTimeout(() => cb(performance.now()), 16),
    );
    vi.stubGlobal("cancelAnimationFrame", (id: number) => clearTimeout(id));
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
      width: 600,
      height: 400,
      left: 0,
      top: 0,
      right: 600,
      bottom: 400,
      x: 0,
      y: 0,
      toJSON() {},
    });

    const { container } = render(
      <PhysicsScene gravity={{ x: 0, y: 0 }}>
        <PhysicsCircle size={100} position={{ x: 550, y: 100 }} />
      </PhysicsScene>,
    );
    act(() => {
      vi.advanceTimersByTime(40);
    });
    act(() => {
      resize(
        [{ contentRect: { width: 300, height: 400 } } as ResizeObserverEntry],
        {} as ResizeObserver,
      );
    });
    const body = container.querySelector(
      "[data-physics-body]",
    ) as HTMLDivElement;
    const x = Number(
      /translate3d\(([-\d.]+)px/.exec(body.style.transform)?.[1],
    );
    // Centre must be <= 300 - 50 = 250, so the left edge is <= 200.
    expect(x).toBeLessThanOrEqual(200);
  });
});
