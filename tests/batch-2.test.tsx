import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import Button from "@/registry/sonaui/button/button";
import ExpandingAction from "@/registry/sonaui/expanding-action/expanding-action";
import FluidSlider from "@/registry/sonaui/fluid-slider/fluid-slider";

// jsdom has no pointer capture; Base UI slider calls it on press.
Element.prototype.setPointerCapture = () => {};
Element.prototype.releasePointerCapture = () => {};
Element.prototype.hasPointerCapture = () => false;

afterEach(cleanup);

describe("button", () => {
  it("defaults to type=button so it never submits a form", () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole("button").getAttribute("type")).toBe("button");
  });

  it("lets consumers opt into submit", () => {
    render(<Button type="submit">Save</Button>);
    expect(screen.getByRole("button").getAttribute("type")).toBe("submit");
  });
});

describe("expanding-action", () => {
  const items = [
    { value: "a", label: "Alpha" },
    { value: "b", label: "Beta" },
  ];

  it("moves focus into the choices when opened and back on Escape", async () => {
    const user = userEvent.setup();
    render(<ExpandingAction items={items} trigger="Open" />);
    await user.click(screen.getByRole("button", { name: "Open" }));
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Back" }),
    );
    await user.keyboard("{Escape}");
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Open" }),
    );
  });

  it("returns focus to the trigger after selecting a choice", async () => {
    const user = userEvent.setup();
    const onValueSelect = vi.fn();
    render(
      <ExpandingAction
        items={items}
        trigger="Open"
        onValueSelect={onValueSelect}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Open" }));
    await user.click(screen.getByRole("button", { name: "Beta" }));
    expect(onValueSelect).toHaveBeenCalledWith("b");
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Open" }),
    );
  });
});

describe("fluid-slider value editor", () => {
  it("Escape cancels the edit instead of committing it", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <FluidSlider
        label="Volume"
        defaultValue={50}
        onValueChange={onValueChange}
      />,
    );
    // Open the editor with the keyboard: the pointer path goes through Base
    // UI's press handling, which is unreliable in jsdom.
    screen.getByRole("button", { name: "50" }).focus();
    await user.keyboard("{Enter}");
    const input = await screen.findByLabelText("Edit slider value");
    onValueChange.mockClear();
    fireEvent.change(input, { target: { value: "80" } });
    fireEvent.keyDown(input, { key: "Escape" });
    expect(onValueChange.mock.calls.map((c) => c[0])).toEqual([]);
  });

  it("Enter commits the typed value", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <FluidSlider
        label="Volume"
        defaultValue={50}
        onValueChange={onValueChange}
      />,
    );
    // Open the editor with the keyboard: the pointer path goes through Base
    // UI's press handling, which is unreliable in jsdom.
    screen.getByRole("button", { name: "50" }).focus();
    await user.keyboard("{Enter}");
    const input = await screen.findByLabelText("Edit slider value");
    onValueChange.mockClear();
    fireEvent.change(input, { target: { value: "80" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onValueChange).toHaveBeenCalled();
    expect(onValueChange.mock.calls[0][0]).toBe(80);
  });
});
