import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ComponentShowcaseRegistryPreview } from "@/components/component-showcase/component-showcase-registry-preview";

// The full registry pulls in CSS modules the test environment cannot process;
// only the fallback path reads it.
vi.mock("@/registry", () => ({
  exampleRegistry: {
    "ripple-button": [
      { name: "first", component: () => <span>first example</span> },
      { name: "last", component: () => <span>last example</span> },
    ],
  },
}));

afterEach(cleanup);

describe("component showcase card previews", () => {
  it("shows a half-open swipe row with its actions, not the undo list", () => {
    const { container } = render(
      <ComponentShowcaseRegistryPreview slug="swipe-action-row" />,
    );
    expect(screen.getByText("Flag")).toBeInTheDocument();
    expect(screen.getByText("Delete")).toBeInTheDocument();
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
    expect(screen.queryByText(/undo/i)).toBeNull();
  });

  it("gives the physics scene a fixed size so it is not zero width in a card", () => {
    render(<ComponentShowcaseRegistryPreview slug="physics-scene" />);
    const scene = screen.getByLabelText("Physics scene preview");
    expect(scene.className).toContain("w-60");
    expect(scene.className).toContain("h-36");
    expect(
      scene.querySelectorAll("[data-physics-body]").length,
    ).toBeGreaterThan(0);
  });

  it("still falls back to the last registry example for other slugs", () => {
    const { container } = render(
      <ComponentShowcaseRegistryPreview slug="ripple-button" />,
    );
    expect(container).toHaveTextContent("last example");
    cleanup();
    render(<ComponentShowcaseRegistryPreview slug="unknown-component" />);
    expect(screen.getByText("Preview coming soon")).toBeInTheDocument();
  });
});
