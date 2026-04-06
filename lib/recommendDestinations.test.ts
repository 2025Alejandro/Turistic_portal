import { describe, expect, it } from "vitest";
import { recommendDestinations } from "./recommendDestinations";
import { destinations } from "./destinations";

describe("recommendDestinations", () => {
  it("returns ranked results for empty filters", () => {
    const r = recommendDestinations(destinations, {}, 5);
    expect(r.length).toBeGreaterThan(0);
    expect(r[0].slug).toBeTruthy();
    expect(r[0].reasons.length).toBeGreaterThan(0);
  });

  it("excludes slugs in excludeSlugs", () => {
    const slug = destinations[0].slug;
    const r = recommendDestinations(destinations, { excludeSlugs: [slug] }, 20);
    expect(r.every((x) => x.slug !== slug)).toBe(true);
  });
});
