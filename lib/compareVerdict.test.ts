import { describe, expect, it } from "vitest";
import { compareVerdict } from "./compareVerdict";
import { destinations } from "./destinations";

describe("compareVerdict", () => {
  it("handles empty selection", () => {
    expect(compareVerdict([]).length).toBeGreaterThan(0);
  });

  it("returns multiple lines for two destinations", () => {
    const v = compareVerdict([destinations[0], destinations[1]]);
    expect(v.length).toBeGreaterThanOrEqual(3);
  });
});
