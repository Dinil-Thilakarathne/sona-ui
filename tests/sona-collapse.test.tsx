import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Collapse } from "@/registry/sonaui/sona-collapse/sona-collapse";

afterEach(cleanup);

describe("Collapse", () => {
  it("renders children when open and unmounts them after closing", async () => {
    const { rerender } = render(<Collapse open>Content</Collapse>);
    expect(screen.getByText("Content")).toBeTruthy();
    rerender(<Collapse open={false}>Content</Collapse>);
    await waitFor(() => expect(screen.queryByText("Content")).toBeNull());
  });

  it("does not mount children while closed", () => {
    render(<Collapse open={false}>Content</Collapse>);
    expect(screen.queryByText("Content")).toBeNull();
  });

  it("keeps content mounted but inert and hidden when keepMounted", () => {
    render(
      <Collapse open={false} keepMounted>
        <span>Kept</span>
      </Collapse>,
    );
    const wrapper = screen.getByText("Kept").parentElement as HTMLElement;
    expect(wrapper.getAttribute("aria-hidden")).toBe("true");
    expect(wrapper.hasAttribute("inert")).toBe(true);
  });

  it("calls onExitComplete after the content has left", async () => {
    const onExitComplete = vi.fn();
    const { rerender } = render(
      <Collapse open onExitComplete={onExitComplete}>
        Content
      </Collapse>,
    );
    rerender(
      <Collapse open={false} onExitComplete={onExitComplete}>
        Content
      </Collapse>,
    );
    await waitFor(() => expect(onExitComplete).toHaveBeenCalled());
  });
});
