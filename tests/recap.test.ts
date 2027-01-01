import { describe, expect, it } from "vitest";
import {
  chapters,
  dayOfYear,
  formatDay,
  library,
  monthly,
  releases,
  totals,
} from "@/components/recap/data";
import {
  coverRadius,
  createWarp,
  gridCenters,
} from "@/components/recap/geometry";
import november30 from "@/components/recap/november-30.json";
import { yearWarpPoints } from "@/components/recap/year-line-timing";

describe("2026 recap data", () => {
  it("adds up to the published totals", () => {
    expect(totals).toMatchObject({
      commits: 337,
      releases: 37,
      stars: 117,
      newStars: 104,
    });
  });

  it("backs the claims made in the copy", () => {
    const september = monthly.stars[8];
    expect(september).toBe(82);
    // "More than in every other month since the project began, combined."
    expect(september).toBeGreaterThan(totals.stars - september);

    const february9 = dayOfYear("02-09");
    const july3 = dayOfYear("07-03");
    expect(july3 - february9).toBe(144);
    expect(
      releases.slice(february9 + 1, july3).every((count) => count === 0),
    ).toBe(true);

    expect(november30).toHaveLength(75);
    expect(dayOfYear("12-14") - dayOfYear("11-30")).toBe(14);
    expect(library).toHaveLength(totals.components);
  });

  it("formats days and keeps chapters in order", () => {
    expect(formatDay(0)).toBe("Jan 1");
    expect(formatDay(dayOfYear("09-03"))).toBe("Sep 3");
    expect(formatDay(364)).toBe("Dec 31");
    const days = chapters.map((chapter) => chapter.day);
    expect(days).toEqual([...days].sort((a, b) => a - b));
  });
});

describe("recap geometry", () => {
  it("grows the star until it covers every corner", () => {
    for (const [width, height, aspect] of [
      [1440, 900, 1.3],
      [390, 844, 1.3],
      [2560, 1080, 1],
    ]) {
      const rx = coverRadius(width / 2, height / 2, aspect);
      const ry = rx * aspect;
      // Outside the corner's arc circle means inside the star.
      const distance = Math.hypot(1 - width / 2 / rx, 1 - height / 2 / ry);
      expect(distance).toBeGreaterThanOrEqual(0.999);
      expect(rx).toBeGreaterThan(width / 2);
      expect(ry).toBeGreaterThan(height / 2);
    }
  });

  it("moves through the year without ever going back, and inverts", () => {
    const warp = createWarp(yearWarpPoints);
    let previous = -1;
    for (let i = 0; i <= 1000; i += 1) {
      const day = warp.at(i / 1000);
      expect(day).toBeGreaterThanOrEqual(previous);
      previous = day;
    }
    for (const day of [1, 40, 120, 245, 333, 360]) {
      expect(warp.at(warp.invert(day))).toBeCloseTo(day, 3);
    }
  });

  it("keeps every star inside the scene", () => {
    const { cell, centers } = gridCenters(82, 390, 664);
    expect(cell).toBeGreaterThan(40);
    for (const { x, y } of centers) {
      expect(x).toBeGreaterThan(cell / 2 - 1);
      expect(x).toBeLessThan(390 - cell / 2 + 1);
      expect(y).toBeLessThan(664 - cell / 2 + 1);
    }
  });
});
