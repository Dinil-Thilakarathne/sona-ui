import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  PhysicsBody,
  PhysicsScene,
} from "@/registry/sonaui/physics-scene/physics-scene";

type Observer = {
  callback: ResizeObserverCallback;
  target?: Element;
  disconnected: boolean;
};

const observers: Observer[] = [];
const original = {
  ResizeObserver: globalThis.ResizeObserver,
  rect: HTMLElement.prototype.getBoundingClientRect,
};
let sceneSize = { width: 0, height: 0 };

beforeEach(() => {
  observers.length = 0;
  sceneSize = { width: 0, height: 0 };
  globalThis.ResizeObserver = class {
    private readonly record: Observer;
    constructor(callback: ResizeObserverCallback) {
      this.record = { callback, disconnected: false };
      observers.push(this.record);
    }
    observe(target: Element) {
      this.record.target = target;
    }
    unobserve() {}
    disconnect() {
      this.record.disconnected = true;
    }
  } as typeof ResizeObserver;
  HTMLElement.prototype.getBoundingClientRect = function () {
    const isScene = this.tagName === "SECTION";
    return {
      ...(isScene ? sceneSize : { width: 0, height: 0 }),
      x: 0,
      y: 0,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      toJSON() {},
    } as DOMRect;
  };
});

afterEach(() => {
  cleanup();
  globalThis.ResizeObserver = original.ResizeObserver;
  HTMLElement.prototype.getBoundingClientRect = original.rect;
});

function scene(props: Parameters<typeof PhysicsScene>[0] = { children: null }) {
  return render(
    <PhysicsScene {...props}>
      <PhysicsBody
        data-testid="ball"
        shape="circle"
        size={100}
        position={{ x: 80, y: 60 }}
      />
    </PhysicsScene>,
  );
}

const ball = (view: ReturnType<typeof render>) =>
  view.getByTestId("ball") as HTMLElement;

describe("physics-scene", () => {
  it("starts bodies at their authored size when the scene has a size", () => {
    sceneSize = { width: 400, height: 300 };
    const view = scene();
    expect(ball(view).style.opacity).toBe("1");
    expect(ball(view).style.width).toBe("100px");
  });

  it("scales sizes down to the scene when it is narrower than referenceWidth", () => {
    sceneSize = { width: 210, height: 300 };
    const view = scene({ referenceWidth: 420, children: null });
    expect(ball(view).style.width).toBe("50px");
    expect(ball(view).style.height).toBe("50px");
  });

  it("never scales bodies up past their authored size", () => {
    sceneSize = { width: 840, height: 300 };
    const view = scene({ referenceWidth: 420, children: null });
    expect(ball(view).style.width).toBe("100px");
  });

  it("does not compound the scale when the scene is recreated", () => {
    sceneSize = { width: 210, height: 300 };
    const view = scene({ referenceWidth: 420, resetKey: 1, children: null });
    view.rerender(
      <PhysicsScene referenceWidth={420} resetKey={2}>
        <PhysicsBody
          data-testid="ball"
          shape="circle"
          size={100}
          position={{ x: 80, y: 60 }}
        />
      </PhysicsScene>,
    );
    expect(ball(view).style.width).toBe("50px");
  });

  it("waits for the first size instead of staying empty when it mounts with none", () => {
    const view = scene({ referenceWidth: 420, children: null });
    expect(ball(view).style.opacity).toBe("");

    const waiter = observers.find(
      (entry) => entry.target?.tagName === "SECTION",
    );
    expect(waiter).toBeDefined();
    act(() => {
      waiter?.callback(
        [{ contentRect: { width: 210, height: 300 } } as ResizeObserverEntry],
        {} as ResizeObserver,
      );
    });

    expect(ball(view).style.opacity).toBe("1");
    expect(ball(view).style.width).toBe("50px");
    expect(waiter?.disconnected).toBe(true);
  });

  it("ignores size reports of zero while waiting", () => {
    const view = scene();
    const waiter = observers.find(
      (entry) => entry.target?.tagName === "SECTION",
    );
    act(() => {
      waiter?.callback(
        [{ contentRect: { width: 0, height: 0 } } as ResizeObserverEntry],
        {} as ResizeObserver,
      );
    });
    expect(ball(view).style.opacity).toBe("");
    expect(waiter?.disconnected).toBe(false);
  });
});
