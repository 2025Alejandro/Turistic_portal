import { describe, expect, it } from "vitest";
import { countByCategory, topByPopularity } from "./analytics";
import { destinations } from "./destinations";

describe("analytics", () => {
  it("countByCategory sums to total destinations", () => {
    const c = countByCategory(destinations);
    const sum = Object.values(c).reduce((a, b) => a + b, 0);
    expect(sum).toBe(destinations.length);
  });

  it("topByPopularity returns sorted slice", () => {
    const top = topByPopularity(destinations, 3);
    expect(top).toHaveLength(3);
    expect(top[0].popularity).toBeGreaterThanOrEqual(top[1].popularity);
    expect(top[1].popularity).toBeGreaterThanOrEqual(top[2].popularity);
  });
});
