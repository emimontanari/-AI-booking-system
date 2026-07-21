import {
  VERTICALS,
  type VerticalId,
} from "../../convex/lib/verticals/registry";
import { SUPPORTED_BOOKING_MODELS } from "../../convex/lib/verticals/types";

export type { VerticalId };

export type VerticalOption = {
  id: VerticalId;
  label: string;
  description: string;
};

/**
 * Vertical options for onboarding/settings UI, sourced directly from the
 * registry and filtered to verticals whose booking model this app currently
 * supports. Adding a new vertical with an unsupported booking model (e.g. a
 * future "reservations"-based Gastronomy vertical) hides it from the picker
 * automatically — no UI changes required (mirrors the design's Gastronomy
 * extensibility dry-run).
 */
export function listSupportedVerticalOptions(): VerticalOption[] {
  return Object.values(VERTICALS)
    .filter((vertical) =>
      (SUPPORTED_BOOKING_MODELS as readonly string[]).includes(
        vertical.bookingModel,
      ),
    )
    .map((vertical) => ({
      id: vertical.id as VerticalId,
      label: vertical.label,
      description: vertical.description,
    }));
}
