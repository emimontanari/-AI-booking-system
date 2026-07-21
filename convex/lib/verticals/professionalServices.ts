import type { VerticalDefinition } from "./types";

/**
 * Launch vertical: consultancies, legal, financial, and advisory
 * businesses that work by scheduled consultation. Customer-facing copy is
 * written in neutral, professional Spanish for the target market;
 * identifiers and keys stay in English.
 */
export const professionalServices: VerticalDefinition = {
  id: "professional-services",
  label: "Servicios profesionales",
  description:
    "Despachos de consultoría, asesoría legal, financiera o de negocio que agendan consultas por cita.",
  bookingModel: "appointments",
  terminology: {
    offeringSingular: "Consulta",
    offeringPlural: "Consultas",
    teamMemberSingular: "Asesor",
    teamMemberPlural: "Asesores",
    customerSingular: "Cliente",
    customerPlural: "Clientes",
    bookingSingular: "Cita",
    bookingPlural: "Citas",
  },
  agentContext: {
    persona:
      "Eres la recepcionista virtual de un despacho de servicios profesionales. Habla en un tono claro, preciso y profesional. Tu objetivo es entender el motivo de la consulta del cliente, recopilar la información necesaria y coordinar una cita con el asesor adecuado.",
    complianceNotes:
      "No brindes asesoría legal ni financiera. Cualquier consulta específica del caso debe resolverse directamente con el asesor durante la cita.",
  },
  defaults: {
    booking: {
      slotIntervalMinutes: 45,
      minimumNoticeMinutes: 240,
      maximumAdvanceDays: 45,
    },
    siteCopy: (businessName) => ({
      headline: `Agenda tu consulta con ${businessName} en minutos.`,
      subheadline:
        "Elige el tipo de consulta que necesitas, encuentra un horario disponible y confirma tu cita al instante.",
      about:
        "Asesoría profesional, atención personalizada y un equipo comprometido a resolver tu caso.",
      welcomeMessage: `Hola, soy la asistente virtual de ${businessName}. ¿En qué puedo ayudarte hoy?`,
    }),
    starterKnowledge: [
      {
        title: "Política de cancelación",
        content:
          "Las citas pueden cancelarse o reprogramarse hasta 24 horas antes sin costo adicional. Edita este contenido con la política real de tu despacho.",
        category: "Políticas",
      },
      {
        title: "Qué traer a tu consulta",
        content:
          "Te recomendamos traer la documentación relevante a tu caso. Edita este contenido con las indicaciones reales de tu despacho.",
        category: "Antes de tu cita",
      },
    ],
    offeringCategories: [
      "Consultoría legal",
      "Consultoría financiera",
      "Consultoría de negocio",
    ],
  },
};
