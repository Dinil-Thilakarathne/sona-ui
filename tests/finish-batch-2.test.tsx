import {
  cleanup,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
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

  it("never moves a primary action into the menu while pinPrimary is on", async () => {
    mockWidths(50, 100);
    render(
      <SmartOverflow>
        <SmartOverflowAction id="a" priority="primary">
          Alpha
        </SmartOverflowAction>
        <SmartOverflowAction id="b">Beta</SmartOverflowAction>
      </SmartOverflow>,
    );
    await waitFor(() =>
      expect(screen.queryByRole("button", { name: "Beta" })).toBeNull(),
    );
    expect(screen.getByRole("button", { name: "Alpha" })).toBeTruthy();
  });

  it("lets primary actions overflow when pinPrimary is false", async () => {
    mockWidths(50, 100);
    render(
      <SmartOverflow pinPrimary={false}>
        <SmartOverflowAction id="a" priority="primary">
          Alpha
        </SmartOverflowAction>
        <SmartOverflowAction id="b">Beta</SmartOverflowAction>
      </SmartOverflow>,
    );
    await waitFor(() =>
      expect(screen.queryByRole("button", { name: "Alpha" })).toBeNull(),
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

  it("keeps a consumer id on Expanded and points its controls at it", () => {
    render(
      <LiveActivity.Root defaultExpanded>
        <LiveActivity.Surface>
          <LiveActivity.Compact>
            <LiveActivity.Trigger>Open</LiveActivity.Trigger>
          </LiveActivity.Compact>
          <LiveActivity.Expanded id="export-details">
            <LiveActivity.Close />
          </LiveActivity.Expanded>
        </LiveActivity.Surface>
      </LiveActivity.Root>,
    );
    expect(
      document
        .querySelector('[data-slot="live-activity-expanded"]')
        ?.getAttribute("id"),
    ).toBe("export-details");
    expect(
      document
        .querySelector('[data-slot="live-activity-trigger"]')
        ?.getAttribute("aria-controls"),
    ).toBe("export-details");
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

describe("activity-graph grid structure", () => {
  const data = [{ date: "2026-03-01", value: 3 }];
  const render_ = () =>
    render(
      <ActivityGraph data={data} startDate="2026-02-01" endDate="2026-03-28" />,
    );

  it("is a grid of seven weekday rows, each holding cells across the weeks", () => {
    render_();
    const grid = screen.getByRole("grid");
    const rows = within(grid).getAllByRole("row");
    expect(rows).toHaveLength(7);
    expect(grid.getAttribute("aria-rowcount")).toBe("7");
    const weeks = Number(grid.getAttribute("aria-colcount"));
    for (const row of rows) {
      // Every cell sits directly in a row, and no row is empty.
      const cells = within(row).getAllByRole("gridcell");
      expect(cells.length).toBeGreaterThan(0);
      expect(cells.length).toBeLessThanOrEqual(weeks);
    }
  });

  it("has no gridcell outside a row", () => {
    render_();
    const grid = screen.getByRole("grid");
    for (const cell of within(grid).getAllByRole("gridcell")) {
      expect(cell.closest('[role="row"]')).toBeTruthy();
    }
  });

  it("numbers cells by weekday row and week column", () => {
    render_();
    const sunday = document.querySelector('[data-date="2026-03-01"]');
    // 2026-03-01 is a Sunday, so it belongs to the first row.
    expect(sunday?.getAttribute("aria-rowindex")).toBe("1");
    const monday = document.querySelector('[data-date="2026-03-02"]');
    expect(monday?.getAttribute("aria-rowindex")).toBe("2");
    expect(monday?.getAttribute("aria-colindex")).toBe(
      sunday?.getAttribute("aria-colindex"),
    );
  });

  it("moves to the next week with ArrowRight and the next weekday with ArrowDown", async () => {
    const user = userEvent.setup();
    render_();
    const start = document.querySelector(
      '[data-date="2026-03-01"]',
    ) as HTMLElement;
    start.focus();
    await user.keyboard("{ArrowRight}");
    await waitFor(() =>
      expect(document.activeElement?.getAttribute("data-date")).toBe(
        "2026-03-08",
      ),
    );
    await user.keyboard("{ArrowDown}");
    await waitFor(() =>
      expect(document.activeElement?.getAttribute("data-date")).toBe(
        "2026-03-09",
      ),
    );
  });
});
