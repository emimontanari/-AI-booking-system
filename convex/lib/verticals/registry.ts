import { generic } from "./generic";
import { healthAesthetics } from "./healthAesthetics";
import { professionalServices } from "./professionalServices";
import type { VerticalDefinition } from "./types";

/**
 * The vertical registry. Adding a new vertical is a two-step, additive
 * change: create its definition file, then register it here. Nothing else
 * (bootstrap wiring, agent-context assembly, onboarding UI) needs edits —
 * they all read through `getVertical`/`VERTICALS`.
 */
export const VERTICALS = {
  generic,
  "health-aesthetics": healthAesthetics,
  "professional-services": professionalServices,
} as const satisfies Record<string, VerticalDefinition>;

export type VerticalId = keyof typeof VERTICALS;

export function isVerticalId(value: string): value is VerticalId {
  return Object.prototype.hasOwnProperty.call(VERTICALS, value);
}

/**
 * Resolves a stored/requested industry id to its vertical template.
 * Missing or unrecognized ids fall back to `generic` — this is the read-time
 * backward-compatibility guarantee. Write paths (bootstrap/update) must
 * reject unknown ids explicitly via `isVerticalId` before persisting.
 */
export function getVertical(id: string | undefined): VerticalDefinition {
  if (id && isVerticalId(id)) return VERTICALS[id];
  return VERTICALS.generic;
}
