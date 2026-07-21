import { describe, expect, it } from "vitest";
import { DEFAULT_TERMINOLOGY, defaultSiteConfig, slugify } from "./defaults";
import { generic } from "./verticals/generic";
import { healthAesthetics } from "./verticals/healthAesthetics";

describe("DEFAULT_TERMINOLOGY", () => {
  it("delegates to the generic vertical's terminology", () => {
    expect(DEFAULT_TERMINOLOGY).toEqual(generic.terminology);
  });
});

describe("defaultSiteConfig", () => {
  it("is byte-identical to the pre-vertical defaults when no vertical is passed", () => {
    expect(defaultSiteConfig("Acme")).toEqual({
      businessName: "Acme",
      headline: "A simpler way to book with Acme.",
      subheadline:
        "Choose what you need, find a time that works, and confirm in moments.",
      about:
        "Thoughtful service, straightforward scheduling, and a team ready to help.",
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
        slotIntervalMinutes: 30,
        minimumNoticeMinutes: 60,
        maximumAdvanceDays: 90,
      },
      agent: {
        showWebChat: false,
        showVoiceChat: false,
        showElevenLabsWidget: false,
        welcomeMessage: "Hi, I'm the Acme concierge. How can I help?",
      },
    });
  });

  it("produces the same output when explicitly passed the generic vertical", () => {
    expect(defaultSiteConfig("Acme", generic)).toEqual(
      defaultSiteConfig("Acme"),
    );
  });

  it("applies a vertical's copy and booking overrides while keeping the structural defaults", () => {
    const base = defaultSiteConfig("Clínica Bella");
    const withVertical = defaultSiteConfig("Clínica Bella", healthAesthetics);

    expect(withVertical.headline).toBe(
      "Agenda tu tratamiento en Clínica Bella en minutos.",
    );
    expect(withVertical.about).not.toBe(base.about);
    expect(withVertical.agent.welcomeMessage).toBe(
      "Hola, soy la asistente virtual de Clínica Bella. ¿En qué puedo ayudarte hoy?",
    );
    expect(withVertical.booking).toEqual({
      enabled: true,
      slotIntervalMinutes: 30,
      minimumNoticeMinutes: 120,
      maximumAdvanceDays: 60,
    });

    // Structural fields untouched by the vertical stay identical.
    expect(withVertical.template).toBe(base.template);
    expect(withVertical.theme).toEqual(base.theme);
    expect(withVertical.contact).toEqual(base.contact);
    expect(withVertical.socialLinks).toEqual(base.socialLinks);
    expect(withVertical.sections).toEqual(base.sections);
    expect(withVertical.agent.showWebChat).toBe(base.agent.showWebChat);
    expect(withVertical.agent.showVoiceChat).toBe(base.agent.showVoiceChat);
    expect(withVertical.agent.showElevenLabsWidget).toBe(
      base.agent.showElevenLabsWidget,
    );
  });
});

describe("slugify", () => {
  it("normalizes to a lowercase, hyphenated slug", () => {
    expect(slugify("Acme Business & Co")).toBe("acme-business-co");
  });

  it("falls back to a default value for empty input", () => {
    expect(slugify("   ")).toBe("organization");
  });
});
