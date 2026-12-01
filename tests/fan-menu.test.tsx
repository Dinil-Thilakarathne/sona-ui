import { act, cleanup, fireEvent, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import FanMenu from "@/registry/sonaui/fan-menu/fan-menu";

class TestPointerEvent extends MouseEvent {
  pointerId: number;
  isPrimary: boolean;
  pointerType: string;
  constructor(type: string, init: PointerEventInit = {}) {
    super(type, init);
    this.pointerId = init.pointerId ?? 1;
    this.isPrimary = init.isPrimary ?? true;
    this.pointerType = init.pointerType ?? "mouse";
  }
}

const items = [
  { label: "Alpha", onSelect: vi.fn() },
  { label: "Beta", onSelect: vi.fn() },
  { label: "Gamma", onSelect: vi.fn() },
];

const trigger = () => document.querySelector("[aria-expanded]") as HTMLElement;
const itemButtons = () => [
  ...document.querySelectorAll<HTMLElement>("[data-fan-item]"),
];

function pointer(target: Element, type: string, x = 10, y = 10) {
  act(() => {
    fireEvent(
      target,
      new TestPointerEvent(type, { bubbles: true, clientX: x, clientY: y }),
    );
  });
}

beforeEach(() => {
  vi.stubGlobal("PointerEvent", TestPointerEvent);
  for (const item of items) item.onSelect.mockClear();
  Element.prototype.setPointerCapture = () => {};
  Element.prototype.releasePointerCapture = () => {};
  Element.prototype.hasPointerCapture = () => false;
  document.elementFromPoint = vi.fn(() => null);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe.each(["arc", "fan"] as const)("fan-menu (%s)", (layout) => {
  it("puts the trigger before the items so Tab moves into them", () => {
    render(<FanMenu layout={layout} items={items} defaultOpen />);
    const order = [...document.querySelectorAll("button")];
    expect(order[0]).toBe(trigger());
    expect(order.slice(1).map((button) => button.textContent)).toEqual([
      expect.stringContaining("Alpha"),
      expect.stringContaining("Beta"),
      expect.stringContaining("Gamma"),
    ]);
  });

  it("closes on Escape from the trigger and keeps focus there", async () => {
    const user = userEvent.setup();
    render(<FanMenu layout={layout} items={items} defaultOpen />);
    trigger().focus();
    await user.keyboard("{Escape}");
    expect(trigger().getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(trigger());
  });

  it("moves between items with the arrow keys", async () => {
    const user = userEvent.setup();
    render(<FanMenu layout={layout} items={items} defaultOpen />);
    trigger().focus();
    await user.keyboard("{ArrowDown}");
    expect(document.activeElement).toBe(itemButtons()[0]);
    await user.keyboard("{ArrowDown}");
    expect(document.activeElement).toBe(itemButtons()[1]);
    await user.keyboard("{ArrowUp}{ArrowUp}");
    expect(document.activeElement).toBe(itemButtons()[2]);
  });

  it("selects an item by keyboard and closes", async () => {
    const user = userEvent.setup();
    render(<FanMenu layout={layout} items={items} defaultOpen />);
    trigger().focus();
    await user.keyboard("{ArrowDown}{Enter}");
    expect(items[0].onSelect).toHaveBeenCalledTimes(1);
    expect(trigger().getAttribute("aria-expanded")).toBe("false");
  });
});

describe("fan-menu press, slide, release", () => {
  it("opens on press and chooses the item the pointer is released over", () => {
    const onOpenChange = vi.fn();
    render(<FanMenu items={items} onOpenChange={onOpenChange} />);
    pointer(trigger(), "pointerdown");
    expect(onOpenChange).toHaveBeenCalledWith(true);

    const beta = itemButtons()[1];
    document.elementFromPoint = vi.fn(() => beta);
    pointer(trigger(), "pointermove", 80, 80);
    expect(beta.getAttribute("data-highlighted")).toBe("true");
    pointer(trigger(), "pointerup", 80, 80);

    expect(items[1].onSelect).toHaveBeenCalledTimes(1);
    expect(trigger().getAttribute("aria-expanded")).toBe("false");
  });

  it("a quick tap leaves the menu open", () => {
    render(<FanMenu items={items} />);
    pointer(trigger(), "pointerdown");
    pointer(trigger(), "pointerup");
    expect(trigger().getAttribute("aria-expanded")).toBe("true");
    // The synthetic click that follows must not toggle it shut.
    act(() => {
      fireEvent.click(trigger());
    });
    expect(trigger().getAttribute("aria-expanded")).toBe("true");
  });

  it("closes when held, slid, and released over nothing", () => {
    render(<FanMenu items={items} />);
    pointer(trigger(), "pointerdown");
    pointer(trigger(), "pointermove", 200, 200);
    pointer(trigger(), "pointerup", 200, 200);
    expect(trigger().getAttribute("aria-expanded")).toBe("false");
    expect(items.every((item) => item.onSelect.mock.calls.length === 0)).toBe(
      true,
    );
  });

  it("does not use pointer gestures when pressToSelect is off", async () => {
    const user = userEvent.setup();
    render(<FanMenu items={items} pressToSelect={false} />);
    pointer(trigger(), "pointerdown");
    expect(trigger().getAttribute("aria-expanded")).toBe("false");
    await user.click(trigger());
    expect(trigger().getAttribute("aria-expanded")).toBe("true");
  });

  it("still toggles from the keyboard", async () => {
    const user = userEvent.setup();
    render(<FanMenu items={items} />);
    trigger().focus();
    await user.keyboard("{Enter}");
    expect(trigger().getAttribute("aria-expanded")).toBe("true");
    await user.keyboard("{Enter}");
    expect(trigger().getAttribute("aria-expanded")).toBe("false");
  });
});

describe("fan-menu responsive fallback", () => {
  function mockWidth(width: number) {
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
      width,
      height: 400,
      left: 0,
      top: 0,
      right: width,
      bottom: 400,
      x: 0,
      y: 0,
      toJSON() {},
    });
  }

  it("keeps the arc when there is room", () => {
    mockWidth(900);
    const { container } = render(<FanMenu items={items} defaultOpen />);
    expect(
      container.querySelector("[data-layout]")?.getAttribute("data-layout"),
    ).toBe("arc");
  });

  it("falls back to the fan when the container is too narrow for the arc", () => {
    mockWidth(360);
    const { container } = render(<FanMenu items={items} defaultOpen />);
    expect(
      container.querySelector("[data-layout]")?.getAttribute("data-layout"),
    ).toBe("fan");
  });

  it("never switches an explicit fan layout to the arc", () => {
    mockWidth(900);
    const { container } = render(
      <FanMenu layout="fan" items={items} defaultOpen />,
    );
    expect(
      container.querySelector("[data-layout]")?.getAttribute("data-layout"),
    ).toBe("fan");
  });
});
