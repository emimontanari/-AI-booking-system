import type { Doc } from "../_generated/dataModel";
import { generic } from "./verticals/generic";
import type { VerticalDefinition } from "./verticals/types";

export const DEFAULT_TERMINOLOGY: Doc<"organizations">["terminology"] =
  generic.terminology;

/**
 * Builds a publicSites draft for a newly bootstrapped organization. Defaults
 * to the `generic` vertical, which reproduces this app's original (pre-
 * vertical) defaults byte-for-byte. Pass a vertical to apply its copy and
 * booking defaults instead; structural fields (theme, template, sections,
 * contact, agent toggles) are unaffected by the vertical.
 */
export function defaultSiteConfig(
  businessName: string,
  vertical: VerticalDefinition = generic,
): Doc<"publicSites">["draft"] {
  const copy = vertical.defaults.siteCopy(businessName);
  return {
    businessName,
    headline: copy.headline,
    subheadline: copy.subheadline,
    about: copy.about,
    template: "editorial",
    theme: {
      accentColor: "#2446D8",
      backgroundColor: "#F5F1E8",
      foregroundColor: "#171717",
      mutedColor: "#6B675F",
      radius: "soft",
      font: "editorial",
    },
    contact: {},
    socialLinks: [],
    sections: ["offerings", "team", "about", "faq", "contact", "booking"],
    booking: {
      enabled: true,
      slotIntervalMinutes: vertical.defaults.booking.slotIntervalMinutes,
      minimumNoticeMinutes: vertical.defaults.booking.minimumNoticeMinutes,
      maximumAdvanceDays: vertical.defaults.booking.maximumAdvanceDays,
    },
    agent: {
      showWebChat: false,
      showVoiceChat: false,
      showElevenLabsWidget: false,
      welcomeMessage: copy.welcomeMessage,
    },
  };
}

export function slugify(value: string): string {
  const slug = value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return slug || "organization";
}
