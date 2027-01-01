import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { act, cleanup, render, screen } from "@testing-library/react";
import { MotionConfig } from "motion/react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useReducedMotion } from "@/lib/sona-reduced-motion";
import AnimatedSwitch from "@/registry/sonaui/animated-switch/animated-switch";
import AnimatedTabs from "@/registry/sonaui/animated-tabs/animated-tabs";
import Marquee from "@/registry/sonaui/marquee/marquee";
import StaggerText from "@/registry/sonaui/stagger-text/stagger-text";

const original = globalThis.matchMedia;
let reduce = false;
const listeners = new Set<() => void>();

function setReduce(next: boolean) {
  reduce = next;
  for (const listener of listeners) listener();
}

beforeEach(() => {
  reduce = false;
  listeners.clear();
  globalThis.matchMedia = ((query: string) => ({
    media: query,
    get matches() {
      return query.includes("prefers-reduced-motion") && reduce;
    },
    addEventListener: (_: string, listener: () => void) =>
      listeners.add(listener),
    removeEventListener: (_: string, listener: () => void) =>
      listeners.delete(listener),
  })) as unknown as typeof matchMedia;
});

afterEach(() => {
  cleanup();
  globalThis.matchMedia = original;
});

function Probe() {
  return <output>{String(useReducedMotion())}</output>;
}
const value = () => screen.getByRole("status").textContent;

describe("useReducedMotion", () => {
  it("follows the system setting while mounted, and stops listening after", () => {
    const { unmount } = render(<Probe />);
    expect(value()).toBe("false");
    act(() => setReduce(true));
    expect(value()).toBe("true");
    act(() => setReduce(false));
    expect(value()).toBe("false");
    unmount();
    expect(listeners.size).toBe(0);
  });

  it("is on inside a MotionConfig that always reduces", () => {
    render(
      <MotionConfig reducedMotion="always">
        <Probe />
      </MotionConfig>,
    );
    expect(value()).toBe("true");
  });

  it("keeps the system setting when a MotionConfig says never", () => {
    reduce = true;
    render(
      <MotionConfig reducedMotion="never">
        <Probe />
      </MotionConfig>,
    );
    expect(value()).toBe("true");
  });
});

describe("components under reduced motion", () => {
  it("hydrates without a mismatch, then drops the animated markup", async () => {
    reduce = true;
    const element = <StaggerText text="Hello" />;
    const container = document.createElement("div");
    container.innerHTML = renderToString(element);
    document.body.append(container);
    const onRecoverableError = vi.fn();
    const consoleError = vi.spyOn(console, "error").mockReturnValue(undefined);
    const root = await act(async () =>
      hydrateRoot(container, element, { onRecoverableError }),
    );
    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(consoleError).not.toHaveBeenCalled();
    expect(container.querySelector("h3")?.innerHTML).toBe("Hello");
    consoleError.mockRestore();
    act(() => root.unmount());
    container.remove();
  });

  it("swaps the moving marquee for a still strip when the setting changes", () => {
    const { container } = render(<Marquee repeat={2}>Logo</Marquee>);
    const track = () => container.querySelector("section > div");
    expect(track()?.getAttribute("style")).toMatch(/transform|will-change/);
    act(() => setReduce(true));
    expect(track()?.getAttribute("style")).not.toMatch(/transform|will-change/);
  });

  it("keeps an active tab indicator without layout travel", () => {
    reduce = true;
    const { container } = render(
      <AnimatedTabs
        ariaLabel="Views"
        tabs={[
          { title: "One", value: "one" },
          { title: "Two", value: "two" },
        ]}
      />,
    );
    expect(
      container.querySelectorAll('[role="tab"] > [aria-hidden="true"]'),
    ).toHaveLength(1);
  });
});

it("announces a disabled switch as disabled", () => {
  // The docs preview relies on this when the system setting is already on.
  render(<AnimatedSwitch disabled aria-label="Reduce motion" />);
  expect(screen.getByRole("switch").getAttribute("aria-disabled")).toBe("true");
});

describe("registry source", () => {
  const root = "src/registry/sonaui";
  const files = readdirSync(root, { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".tsx"))
    .map((file) => [file, readFileSync(path.join(root, file), "utf8")]);

  // Motion's hook reads the setting once, ignores MotionConfig and renders
  // different markup on the server.
  it.each(files)("%s uses the shared reduced motion hook", (_, source) => {
    const fromMotion = [
      ...source.matchAll(/import \{([^}]*)\} from "motion\/react"/g),
    ].some(([, names]) => names.includes("useReducedMotion"));
    expect(fromMotion).toBe(false);
  });
});
