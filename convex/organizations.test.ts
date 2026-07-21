import { describe, expect, it } from "vitest";
import { resolveIndustryForWrite } from "./organizations";

// Covers the pure validation slice of bootstrapCurrent/updateCurrent's
// industry handling: unknown ids are rejected at write time, missing/blank
// input resolves to undefined (no-industry stays no-industry, generic
// behavior unaffected), and known ids pass through unchanged.
describe("resolveIndustryForWrite", () => {
  it("returns undefined when no industry is provided", () => {
    expect(resolveIndustryForWrite(undefined)).toBeUndefined();
  });

  it("returns undefined for blank input", () => {
    expect(resolveIndustryForWrite("   ")).toBeUndefined();
  });

  it("passes through a known vertical id", () => {
    expect(resolveIndustryForWrite("health-aesthetics")).toBe(
      "health-aesthetics",
    );
    expect(resolveIndustryForWrite("professional-services")).toBe(
      "professional-services",
    );
  });

  it("passes through the generic id explicitly", () => {
    expect(resolveIndustryForWrite("generic")).toBe("generic");
  });

  it("rejects an unknown industry id", () => {
    expect(() => resolveIndustryForWrite("gastronomy")).toThrow(
      /Unknown industry/,
    );
  });
});
