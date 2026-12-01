import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ActivityGraph from "@/registry/sonaui/activity-graph/activity-graph";
import LiveActivity from "@/registry/sonaui/live-activity/live-activity";
import SmartOverflow, {
  SmartOverflowAction,
} from "@/registry/sonaui/smart-overflow/smart-overflow";

beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("smart-overflow", () => {
  function mockWidths(container: number, action: number) {
    vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(
      container,
    );
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(
      action,
    );
  }

  function Demo() {
    return (
      <SmartOverflow>
        <SmartOverflowAction id="a" priority="primary">
          Alpha
        </SmartOverflowAction>
        <SmartOverflowAction id="b">Beta</SmartOverflowAction>
        <SmartOverflowAction id="c">Gamma</SmartOverflowAction>
      </SmartOverflow>
    );
  }

  it("shows every action when they fit", () => {
    mockWidths(1000, 100);
    render(<Demo />);
    expect(screen.queryByRole("button", { name: "More actions" })).toBeNull();
    for (const name of ["Alpha", "Beta", "Gamma"]) {
      expect(screen.getByRole("button", { name })).toBeTruthy();
    }
  });

  it("moves lower-priority actions into the menu when space runs out", async () => {
    mockWidths(180, 100);
    render(<Demo />);
    expect(screen.getByRole("button", { name: "More actions" })).toBeTruthy();
    // The primary action stays visible; the secondary ones moved.
    expect(screen.getByRole("button", { name: "Alpha" })).toBeTruthy();
    // Exit animations finish asynchronously.
    await waitFor(() =>
      expect(screen.queryByRole("button", { name: "Gamma" })).toBeNull(),
    );
  });

  it("keeps the invisible measuring row contained so it cannot add page overflow", () => {
    mockWidths(1000, 100);
    const { container } = render(<Demo />);
    const measuring = container.querySelector(
      '[aria-hidden="true"].pointer-events-none',
    );
    expect(measuring?.className).toContain("overflow-hidden");
    expect(measuring?.className).toContain("h-0");
  });
});

describe("live-activity", () => {
  it("does not report aria-expanded on the Close action", () => {
    render(
      <LiveActivity.Root defaultExpanded>
        <LiveActivity.Surface>
          <LiveActivity.Compact>
            <LiveActivity.Trigger>Open</LiveActivity.Trigger>
          </LiveActivity.Compact>
          <LiveActivity.Expanded>
            <LiveActivity.Close />
          </LiveActivity.Expanded>
        </LiveActivity.Surface>
      </LiveActivity.Root>,
    );
    const close = document.querySelector('[data-slot="live-activity-close"]');
    const trigger = document.querySelector(
      '[data-slot="live-activity-trigger"]',
    );
    expect(close?.hasAttribute("aria-expanded")).toBe(false);
    expect(close?.hasAttribute("aria-controls")).toBe(false);
    expect(trigger?.getAttribute("aria-expanded")).toBe("true");
  });
});

describe("activity-graph", () => {
  const data = [
    { date: "2026-03-01", value: 3 },
    { date: "2026-03-02", value: 1 },
  ];

  it("selects a date on click without marking it as the current date", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <ActivityGraph
        data={data}
        startDate="2026-02-01"
        endDate="2026-03-10"
        onValueChange={onValueChange}
      />,
    );
    const cell = document.querySelector(
      '[data-date="2026-03-01"]',
    ) as HTMLElement;
    await user.click(cell);
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(cell.getAttribute("aria-selected")).toBe("true");
    // Selected is not "today": aria-current="date" would announce it as such.
    expect(cell.hasAttribute("aria-current")).toBe(false);
  });
});
