import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { motionEasing, motionTransition } from "@/lib/sona-motion";

const registry = JSON.parse(
  readFileSync("src/registry/registry.json", "utf8"),
) as { name: string; cssVars?: { theme?: Record<string, string> } }[];
const theme = registry.find((item) => item.name === "sona-theme")?.cssVars
  ?.theme;

const bezier = (curve: readonly number[]) =>
  `cubic-bezier(${curve.join(", ")})`;
const ms = (seconds: number) => `${Math.round(seconds * 1000)}ms`;

describe("sona-theme motion tokens match sona-motion", () => {
  it("has a theme block", () => {
    expect(theme).toBeDefined();
  });

  it.each([
    ["ease-sona-enter", bezier(motionEasing.enter)],
    ["ease-sona-exit", bezier(motionEasing.exit)],
    ["ease-sona-move", bezier(motionEasing.move)],
    ["sona-duration-exit", ms(motionTransition.exit.duration)],
    ["sona-duration-enter", ms(motionTransition.enter.duration)],
    ["sona-duration-feedback", ms(motionTransition.feedback.duration)],
    ["sona-duration-spatial", ms(motionTransition.spatial.duration)],
    ["sona-duration-expressive", ms(motionTransition.expressive.duration)],
  ])("%s", (name, expected) => {
    expect(theme?.[name]).toBe(expected);
  });
});
