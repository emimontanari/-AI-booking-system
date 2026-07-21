import { describe, expect, it } from "vitest";
import { createAgentDynamicVariables } from "./agent-context";

const baseArgs = {
  siteSlug: "acme",
  businessName: "Acme",
  description: "A test business",
  timezone: "UTC",
  locale: "en-US",
  currency: "USD",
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
  offerings: [],
  knowledgeItems: [],
};

describe("createAgentDynamicVariables — vertical_context", () => {
  it("omits vertical_context when no industry is provided (backward compatibility)", () => {
    const variables = createAgentDynamicVariables(baseArgs);
    expect(variables).not.toHaveProperty("vertical_context");
  });

  it("omits vertical_context for the generic industry", () => {
    const variables = createAgentDynamicVariables({
      ...baseArgs,
      industry: "generic",
    });
    expect(variables).not.toHaveProperty("vertical_context");
  });

  it("omits vertical_context for an unrecognized industry (falls back to generic)", () => {
    const variables = createAgentDynamicVariables({
      ...baseArgs,
      industry: "gastronomy",
    });
    expect(variables).not.toHaveProperty("vertical_context");
  });

  it("includes the persona and compliance fragment for health-aesthetics", () => {
    const variables = createAgentDynamicVariables({
      ...baseArgs,
      industry: "health-aesthetics",
    });
    expect(variables.vertical_context).toContain("recepcionista virtual");
    expect(variables.vertical_context).toContain("consejos médicos");
  });

  it("includes the persona and compliance fragment for professional-services", () => {
    const variables = createAgentDynamicVariables({
      ...baseArgs,
      industry: "professional-services",
    });
    expect(variables.vertical_context).toBeTruthy();
  });

  it("keeps every other variable identical regardless of industry", () => {
    const withoutIndustry = createAgentDynamicVariables(baseArgs);
    const withIndustry: Record<string, unknown> = {
      ...createAgentDynamicVariables({
        ...baseArgs,
        industry: "health-aesthetics",
      }),
    };
    delete withIndustry.vertical_context;
    expect(withIndustry).toEqual(withoutIndustry);
  });
});
