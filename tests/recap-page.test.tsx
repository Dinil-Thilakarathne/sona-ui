import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// Vitest cannot run the site's PostCSS setup; class names are enough here.
vi.mock("@/components/recap/recap.module.css", () => ({
  default: new Proxy({}, { get: (_, name) => String(name) }),
}));

const original = globalThis.matchMedia;

function setReducedMotion(reduced: boolean) {
  globalThis.matchMedia = ((query: string) => ({
    ...original(query),
    matches: query.includes("prefers-reduced-motion")
      ? query.includes("no-preference") !== reduced
      : query.includes("pointer: fine"),
  })) as typeof matchMedia;
  window.matchMedia = globalThis.matchMedia;
}

describe.each([
  ["with motion", false],
  ["with reduced motion", true],
])("2026 recap page %s", (_name, reduced) => {
  beforeEach(() => {
    vi.resetModules();
    setReducedMotion(reduced);
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    Object.defineProperty(document, "fonts", {
      configurable: true,
      value: {
        ready: Promise.resolve(),
        status: "loaded",
        addEventListener() {},
        removeEventListener() {},
      },
    });
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    globalThis.matchMedia = original;
    window.matchMedia = original;
  });

  it("mounts, keeps the story readable, and unmounts cleanly", async () => {
    const errors = vi.spyOn(console, "error");
    const { Recap } = await import("@/components/recap/recap");
    const { unmount, container } = render(<Recap />);
    await document.fonts.ready;

    expect(
      screen.getByRole("heading", { level: 1, name: "Sona UI in 2026" }),
    ).toBeInTheDocument();
    // The headline numbers are in the markup, not only drawn on a canvas.
    expect(container.textContent).toContain("36 people star the repo");
    expect(
      screen.getByRole("heading", { name: "Ten components became 37." }),
    ).toBeInTheDocument();
    expect(container.querySelector("#card")).not.toBeNull();
    expect(container.innerHTML).not.toContain("NaN");

    unmount();
    expect(errors).not.toHaveBeenCalled();
  });
});
