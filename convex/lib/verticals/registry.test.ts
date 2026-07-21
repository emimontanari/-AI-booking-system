import { describe, expect, it } from "vitest";
import { getVertical, isVerticalId, VERTICALS } from "./registry";
import { SUPPORTED_BOOKING_MODELS, type VerticalDefinition } from "./types";

const LAUNCH_VERTICAL_IDS = [
  "generic",
  "health-aesthetics",
  "professional-services",
] as const;

function assertNonEmpty(value: string, label: string) {
  expect(value.trim(), label).not.toBe("");
}

function assertWellFormed(vertical: VerticalDefinition) {
  assertNonEmpty(vertical.id, "id");
  assertNonEmpty(vertical.label, "label");
  assertNonEmpty(vertical.description, "description");
  expect(SUPPORTED_BOOKING_MODELS).toContain(vertical.bookingModel);

  const terminologyEntries = Object.entries(vertical.terminology);
  expect(terminologyEntries.length).toBeGreaterThan(0);
  for (const [key, value] of terminologyEntries) {
    assertNonEmpty(value as string, `terminology.${key}`);
  }

  assertNonEmpty(vertical.agentContext.persona, "agentContext.persona");
  if (vertical.agentContext.complianceNotes !== undefined) {
    assertNonEmpty(
      vertical.agentContext.complianceNotes,
      "agentContext.complianceNotes",
    );
  }

  expect(vertical.defaults.booking.slotIntervalMinutes).toBeGreaterThan(0);
  expect(vertical.defaults.booking.minimumNoticeMinutes).toBeGreaterThanOrEqual(
    0,
  );
  expect(vertical.defaults.booking.maximumAdvanceDays).toBeGreaterThan(0);

  const copy = vertical.defaults.siteCopy("Test Business");
  assertNonEmpty(copy.headline, "siteCopy.headline");
  assertNonEmpty(copy.subheadline, "siteCopy.subheadline");
  assertNonEmpty(copy.about, "siteCopy.about");
  assertNonEmpty(copy.welcomeMessage, "siteCopy.welcomeMessage");

  for (const item of vertical.defaults.starterKnowledge) {
    assertNonEmpty(item.title, "starterKnowledge.title");
    assertNonEmpty(item.content, "starterKnowledge.content");
    assertNonEmpty(item.category, "starterKnowledge.category");
  }
}

describe("vertical registry", () => {
  it("includes generic, health-aesthetics, and professional-services at launch", () => {
    for (const id of LAUNCH_VERTICAL_IDS) {
      expect(VERTICALS).toHaveProperty(id);
    }
  });

  it("has unique ids that match each vertical's own id field", () => {
    const keys = Object.keys(VERTICALS);
    expect(new Set(keys).size).toBe(keys.length);
    for (const [key, vertical] of Object.entries(VERTICALS)) {
      expect(vertical.id).toBe(key);
    }
  });

  it("has a complete, internally-consistent template for every registered vertical", () => {
    for (const vertical of Object.values(VERTICALS)) {
      assertWellFormed(vertical);
    }
  });

  describe("isVerticalId", () => {
    it("returns true for every registered id", () => {
      for (const id of LAUNCH_VERTICAL_IDS) {
        expect(isVerticalId(id)).toBe(true);
      }
    });

    it("returns false for an unknown id", () => {
      expect(isVerticalId("gastronomy")).toBe(false);
      expect(isVerticalId("")).toBe(false);
    });
  });

  describe("getVertical", () => {
    it("falls back to generic when id is undefined", () => {
      expect(getVertical(undefined)).toBe(VERTICALS.generic);
    });

    it("falls back to generic when id is unknown", () => {
      expect(getVertical("gastronomy")).toBe(VERTICALS.generic);
    });

    it("resolves a known id to its own template", () => {
      expect(getVertical("health-aesthetics")).toBe(
        VERTICALS["health-aesthetics"],
      );
      expect(getVertical("professional-services")).toBe(
        VERTICALS["professional-services"],
      );
    });
  });
});
