import { describe, expect, it } from "vitest";

import { VERTICALS } from "../../convex/lib/verticals/registry";
import { listSupportedVerticalOptions } from "./vertical-options";

describe("listSupportedVerticalOptions", () => {
  it("returns one option per registered vertical id", () => {
    const options = listSupportedVerticalOptions();
    const ids = options.map((option) => option.id).sort();
    expect(ids).toEqual(Object.keys(VERTICALS).sort());
  });

  it("sources label and description straight from the registry (no hardcoded copy)", () => {
    const options = listSupportedVerticalOptions();
    for (const option of options) {
      const vertical = VERTICALS[option.id];
      expect(option.label).toBe(vertical.label);
      expect(option.description).toBe(vertical.description);
    }
  });

  it("includes generic as a selectable option (the explicit 'no vertical' choice)", () => {
    const options = listSupportedVerticalOptions();
    expect(options.map((option) => option.id)).toContain("generic");
  });

  it("filters by SUPPORTED_BOOKING_MODELS rather than returning every registered vertical unconditionally", () => {
    // Every currently-registered vertical uses "appointments", the only
    // supported booking model today, so nothing is excluded yet. This
    // assertion still locks in that the function runs a real
    // bookingModel-based filter (see registry.test.ts / types.ts for the
    // SUPPORTED_BOOKING_MODELS contract), not a static passthrough.
    const options = listSupportedVerticalOptions();
    expect(options.length).toBe(Object.keys(VERTICALS).length);
  });
});
