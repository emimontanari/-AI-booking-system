import type { Doc } from "../../_generated/dataModel";

/**
 * Booking models a vertical can declare. Phase 1 ships only "appointments";
 * future verticals (e.g. gastronomy "reservations", real estate "leads")
 * extend this union without touching any existing vertical.
 */
export const SUPPORTED_BOOKING_MODELS = ["appointments"] as const;

export type BookingModel = (typeof SUPPORTED_BOOKING_MODELS)[number];

export interface VerticalSiteCopy {
  headline: string;
  subheadline: string;
  about: string;
  welcomeMessage: string;
}

export interface VerticalStarterKnowledgeItem {
  title: string;
  content: string;
  category: string;
}

export interface VerticalDefaults {
  booking: {
    slotIntervalMinutes: number;
    minimumNoticeMinutes: number;
    maximumAdvanceDays: number;
  };
  siteCopy: (businessName: string) => VerticalSiteCopy;
  starterKnowledge: VerticalStarterKnowledgeItem[];
  offeringCategories: string[];
}

export interface VerticalAgentContext {
  persona: string;
  complianceNotes?: string;
}

export interface VerticalDefinition {
  id: string;
  label: string;
  description: string;
  bookingModel: BookingModel;
  terminology: Doc<"organizations">["terminology"];
  agentContext: VerticalAgentContext;
  defaults: VerticalDefaults;
  /** D1 migration seam: unset in Phase 1, reserved for a future per-vertical agent. */
  agentId?: string;
}
