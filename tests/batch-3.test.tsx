import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import HoldToDeleteButton from "@/registry/sonaui/hold-to-delete-button/hold-to-delete-button";
import ImageTrail from "@/registry/sonaui/image-trail/image-trail";
import Marquee from "@/registry/sonaui/marquee/marquee";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("hold-to-delete-button", () => {
  it("exposes one clean accessible name instead of every state label", () => {
    render(<HoldToDeleteButton label="Delete project" />);
    expect(screen.getByRole("button", { name: "Delete project" })).toBeTruthy();
  });
});

describe("marquee", () => {
  it("re-renders with the measured copy count when repeat is auto", () => {
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        disconnect() {}
      },
    );
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockImplementation(
      function (this: HTMLElement) {
        return this.tagName === "SECTION" ? 1000 : 100;
      },
    );
    const { container } = render(
      <Marquee>
        <span>logo</span>
      </Marquee>,
    );
    // 1000px container, 100px segment: ceil(2000 / 100) + 1 = 21 copies.
    expect(container.querySelectorAll('[aria-hidden="true"]').length).toBe(21);
  });
});

describe("image-trail", () => {
  class TestPointerEvent extends MouseEvent {
    pointerType: string;
    constructor(type: string, init: PointerEventInit = {}) {
      super(type, init);
      this.pointerType = init.pointerType ?? "mouse";
    }
  }

  function move(target: Element, clientX: number) {
    act(() => {
      fireEvent(
        target,
        new TestPointerEvent("pointermove", {
          bubbles: true,
          clientX,
          clientY: 10,
          pointerType: "mouse",
        }),
      );
    });
  }

  it("spawns nothing when there are no images", () => {
    vi.stubGlobal("PointerEvent", TestPointerEvent);
    const { container } = render(
      <ImageTrail images={[]}>
        <div>area</div>
      </ImageTrail>,
    );
    move(container.firstElementChild as Element, 100);
    expect(container.querySelectorAll("img").length).toBe(0);
  });

  it("positions images from a fresh container rect after the page scrolls", () => {
    vi.stubGlobal("PointerEvent", TestPointerEvent);
    const { container } = render(
      <ImageTrail images={["a.png"]} threshold={80}>
        <div>area</div>
      </ImageTrail>,
    );
    const root = container.firstElementChild as HTMLElement;
    const rect = vi.spyOn(root, "getBoundingClientRect");
    rect.mockReturnValue({ left: 100, top: 0 } as DOMRect);
    move(root, 200);
    // The page scrolls: the container is now at left 300.
    rect.mockReturnValue({ left: 300, top: 0 } as DOMRect);
    move(root, 400);
    const lefts = [...container.querySelectorAll("img")].map(
      (img) => (img as HTMLElement).style.left,
    );
    expect(lefts).toEqual(["100px", "100px"]);
  });
});
