import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ArcCarousel from "@/registry/sonaui/arc-carousel/arc-carousel";

const items = ["One", "Two", "Three", "Four"].map((name) => ({
  alt: name,
  image: `/${name}.jpg`,
}));

const focused = () =>
  document.querySelector('[data-focused="true"]')?.getAttribute("aria-label");

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("arc-carousel", () => {
  it("focuses the first item and exposes a labelled carousel", () => {
    render(<ArcCarousel items={items} label="Stories" />);
    expect(screen.getByRole("region", { name: "Stories" })).toBeTruthy();
    expect(focused()).toBe("One");
    expect(
      document
        .querySelector('[aria-current="true"]')
        ?.getAttribute("aria-label"),
    ).toBe("One");
  });

  it("brings a clicked thumbnail into focus and reports the index", () => {
    const onValueChange = vi.fn();
    render(<ArcCarousel items={items} onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Three" }));
    expect(focused()).toBe("Three");
    expect(onValueChange).toHaveBeenCalledWith(2);
  });

  it("moves with arrow keys, wraps around and supports Home and End", () => {
    render(<ArcCarousel items={items} />);
    const root = screen.getByRole("region");
    fireEvent.keyDown(root, { key: "ArrowLeft" });
    expect(focused()).toBe("Four");
    fireEvent.keyDown(root, { key: "ArrowRight" });
    expect(focused()).toBe("One");
    fireEvent.keyDown(root, { key: "End" });
    expect(focused()).toBe("Four");
    fireEvent.keyDown(root, { key: "Home" });
    expect(focused()).toBe("One");
  });

  it("follows a controlled value without changing on its own", () => {
    const { rerender } = render(<ArcCarousel items={items} value={1} />);
    expect(focused()).toBe("Two");
    fireEvent.click(screen.getByRole("button", { name: "Four" }));
    expect(focused()).toBe("Two");
    rerender(<ArcCarousel items={items} value={3} />);
    expect(focused()).toBe("Four");
  });

  it("hides thumbnails beyond visibleCount from the tab order", () => {
    render(<ArcCarousel items={items} visibleCount={1} />);
    const buttons = screen.getAllByRole("button", { hidden: true });
    const tabbable = buttons.filter((b) => b.getAttribute("tabindex") === "0");
    // The focused item plus one thumbnail.
    expect(tabbable).toHaveLength(2);
  });

  describe("autoplay", () => {
    it("advances on the interval", () => {
      vi.useFakeTimers();
      render(<ArcCarousel items={items} autoplay interval={1000} />);
      act(() => {
        vi.advanceTimersByTime(1000);
      });
      expect(focused()).toBe("Two");
      act(() => {
        vi.advanceTimersByTime(1000);
      });
      expect(focused()).toBe("Three");
    });

    it("pauses while the pointer is inside and resumes after", () => {
      vi.useFakeTimers();
      render(<ArcCarousel items={items} autoplay interval={1000} />);
      const root = screen.getByRole("region");
      fireEvent.pointerEnter(root);
      act(() => {
        vi.advanceTimersByTime(5000);
      });
      expect(focused()).toBe("One");
      fireEvent.pointerLeave(root);
      act(() => {
        vi.advanceTimersByTime(1000);
      });
      expect(focused()).toBe("Two");
    });

    it("restarts its timer after a manual choice", () => {
      vi.useFakeTimers();
      render(<ArcCarousel items={items} autoplay interval={1000} />);
      act(() => {
        vi.advanceTimersByTime(900);
      });
      fireEvent.click(screen.getByRole("button", { name: "Three" }));
      act(() => {
        vi.advanceTimersByTime(900);
      });
      expect(focused()).toBe("Three");
      act(() => {
        vi.advanceTimersByTime(100);
      });
      expect(focused()).toBe("Four");
    });

    it("can be paused with the Pause button", () => {
      vi.useFakeTimers();
      render(<ArcCarousel items={items} autoplay interval={1000} />);
      fireEvent.click(screen.getByRole("button", { name: "Pause" }));
      act(() => {
        vi.advanceTimersByTime(5000);
      });
      expect(focused()).toBe("One");
      expect(screen.getByRole("button", { name: "Play" })).toBeTruthy();
    });

    it("does not render controls or run when autoplay is off", () => {
      vi.useFakeTimers();
      render(<ArcCarousel items={items} interval={1000} />);
      expect(screen.queryByRole("button", { name: "Pause" })).toBeNull();
      act(() => {
        vi.advanceTimersByTime(5000);
      });
      expect(focused()).toBe("One");
    });
  });
});
