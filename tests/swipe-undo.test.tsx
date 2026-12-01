import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  SwipeActionRowSlot,
  SwipeActionRowUndo,
} from "@/registry/sonaui/swipe-action-row/swipe-action-row";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function Harness({
  duration = 80,
  onFinal,
}: {
  duration?: number;
  onFinal?: () => void;
}) {
  const [removed, setRemoved] = useState(false);
  return (
    <SwipeActionRowSlot
      removed={removed}
      undoDuration={duration}
      onRemovalFinal={onFinal}
      undo={
        <>
          <span>Item removed</span>
          <SwipeActionRowUndo onClick={() => setRemoved(false)} />
        </>
      }
    >
      <button type="button" onClick={() => setRemoved(true)}>
        Remove
      </button>
    </SwipeActionRowSlot>
  );
}

describe("swipe action row slot", () => {
  it("replaces the row with an undo placeholder in the same place", async () => {
    const user = userEvent.setup();
    render(<Harness duration={0} />);
    expect(screen.getByRole("button", { name: "Remove" })).toBeTruthy();
    expect(screen.queryByText("Item removed")).toBeNull();

    await user.click(screen.getByRole("button", { name: "Remove" }));
    expect(await screen.findByText("Item removed")).toBeTruthy();
    await waitFor(() =>
      expect(screen.queryByRole("button", { name: "Remove" })).toBeNull(),
    );
  });

  it("announces the removal politely", async () => {
    const user = userEvent.setup();
    render(<Harness duration={0} />);
    await user.click(screen.getByRole("button", { name: "Remove" }));
    const status = await screen.findByRole("status");
    expect(status.textContent).toContain("Item removed");
  });

  it("restores the row when undone", async () => {
    const user = userEvent.setup();
    render(<Harness duration={0} />);
    await user.click(screen.getByRole("button", { name: "Remove" }));
    await user.click(await screen.findByRole("button", { name: "Undo" }));
    expect(await screen.findByRole("button", { name: "Remove" })).toBeTruthy();
    await waitFor(() => expect(screen.queryByText("Item removed")).toBeNull());
  });

  it("does not pull a pointer user's focus into the placeholder", async () => {
    const user = userEvent.setup();
    render(<Harness duration={0} />);
    await user.click(screen.getByRole("button", { name: "Remove" }));
    await screen.findByText("Item removed");
    expect(document.activeElement).not.toBe(
      screen.getByRole("button", { name: "Undo" }),
    );
  });

  it("makes the removal final after the undo window", async () => {
    const user = userEvent.setup();
    const onFinal = vi.fn();
    render(<Harness duration={60} onFinal={onFinal} />);
    await user.click(screen.getByRole("button", { name: "Remove" }));
    await waitFor(() => expect(onFinal).toHaveBeenCalledTimes(1), {
      timeout: 1000,
    });
  });

  it("does not finalise after the item was restored", async () => {
    const user = userEvent.setup();
    const onFinal = vi.fn();
    render(<Harness duration={120} onFinal={onFinal} />);
    await user.click(screen.getByRole("button", { name: "Remove" }));
    await user.click(await screen.findByRole("button", { name: "Undo" }));
    await new Promise((resolve) => setTimeout(resolve, 250));
    expect(onFinal).not.toHaveBeenCalled();
  });

  it("does not expire while focus is inside the placeholder", async () => {
    const user = userEvent.setup();
    const onFinal = vi.fn();
    render(<Harness duration={100} onFinal={onFinal} />);
    await user.click(screen.getByRole("button", { name: "Remove" }));
    const undo = await screen.findByRole("button", { name: "Undo" });
    undo.focus();
    await new Promise((resolve) => setTimeout(resolve, 300));
    expect(onFinal).not.toHaveBeenCalled();
  });

  it("moves keyboard focus to the undo control when removed from inside the row", async () => {
    const user = userEvent.setup();
    // jsdom does not implement :focus-visible; treat the focused element as
    // keyboard-focused for this test.
    const matches = HTMLElement.prototype.matches;
    vi.spyOn(HTMLElement.prototype, "matches").mockImplementation(function (
      this: HTMLElement,
      selector: string,
    ) {
      return selector === ":focus-visible"
        ? this === document.activeElement
        : matches.call(this, selector);
    });
    render(<Harness duration={0} />);
    screen.getByRole("button", { name: "Remove" }).focus();
    await user.keyboard("{Enter}");
    await waitFor(() =>
      expect(document.activeElement).toBe(
        screen.getByRole("button", { name: "Undo" }),
      ),
    );
  });
});
