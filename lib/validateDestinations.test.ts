import { describe, expect, it } from "vitest";
import { parseDestinationsJson } from "./validateDestinations";
import data from "./data/destinations.json";

describe("validateDestinations", () => {
  it("parses production JSON", () => {
    const parsed = parseDestinationsJson(data);
    expect(parsed.length).toBe(100);
    expect(parsed[0].recommendedHotels.length).toBeGreaterThanOrEqual(5);
  });
});
