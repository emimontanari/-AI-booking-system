import type { VerticalDefinition } from "./types";

/**
 * The fallback vertical. Used whenever an organization has no `industry`
 * (existing orgs, or a bootstrap that didn't select one) or an unrecognized
 * value slips through a read path. Its terminology and site copy are the
 * historical defaults this app shipped with before verticals existed —
 * keep them byte-identical to preserve current behavior.
 */
export const generic: VerticalDefinition = {
  id: "generic",
  label: "General",
  description:
    "General-purpose defaults for organizations without an assigned industry.",
  bookingModel: "appointments",
  terminology: {
    offeringSingular: "Service",
    offeringPlural: "Services",
    teamMemberSingular: "Team member",
    teamMemberPlural: "Team",
    customerSingular: "Client",
    customerPlural: "Clients",
    bookingSingular: "Booking",
    bookingPlural: "Bookings",
  },
  agentContext: {
    persona:
      "You are a warm, professional receptionist assistant. Keep responses concise and helpful.",
  },
  defaults: {
    booking: {
      slotIntervalMinutes: 30,
      minimumNoticeMinutes: 60,
      maximumAdvanceDays: 90,
    },
    siteCopy: (businessName) => ({
      headline: `A simpler way to book with ${businessName}.`,
      subheadline:
        "Choose what you need, find a time that works, and confirm in moments.",
      about:
        "Thoughtful service, straightforward scheduling, and a team ready to help.",
      welcomeMessage: `Hi, I'm the ${businessName} concierge. How can I help?`,
    }),
    starterKnowledge: [],
    offeringCategories: [],
  },
};
