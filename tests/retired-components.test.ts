import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { retiredComponentSlugs } from "@/config/retired-components";

const registry = JSON.parse(
  readFileSync("src/registry/registry.json", "utf8"),
) as { name: string }[];
const catalog = JSON.parse(
  readFileSync("public/agent/catalog.json", "utf8"),
) as { items: { name: string }[] };

describe("retired components", () => {
  it.each([
    ...retiredComponentSlugs,
  ])("%s is not published anywhere an agent or the CLI can find it", (slug) => {
    expect(registry.some((item) => item.name === slug)).toBe(false);
    expect(catalog.items.some((item) => item.name === slug)).toBe(false);
    expect(existsSync(`public/agent/components/${slug}.json`)).toBe(false);
    expect(existsSync(`public/r/${slug}.json`)).toBe(false);
  });
});
