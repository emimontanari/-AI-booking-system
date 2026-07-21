import type { VerticalDefinition } from "./types";

/**
 * Launch vertical: clinics, medical spas, and aesthetics/wellness
 * businesses. Customer-facing copy is written in neutral, professional
 * Spanish for the target market; identifiers and keys stay in English.
 */
export const healthAesthetics: VerticalDefinition = {
  id: "health-aesthetics",
  label: "Salud y estética",
  description:
    "Clínicas, spas médicos y consultorios de salud y estética que agendan tratamientos por cita.",
  bookingModel: "appointments",
  terminology: {
    offeringSingular: "Tratamiento",
    offeringPlural: "Tratamientos",
    teamMemberSingular: "Profesional",
    teamMemberPlural: "Profesionales",
    customerSingular: "Cliente",
    customerPlural: "Clientes",
    bookingSingular: "Cita",
    bookingPlural: "Citas",
  },
  agentContext: {
    persona:
      "Eres la recepcionista virtual de una clínica de salud y estética. Habla en un tono cálido, cercano y discreto, cuidando siempre la privacidad de cada cliente. Ayuda a agendar tratamientos, resuelve dudas generales sobre los servicios disponibles y coordina la cita con el profesional adecuado.",
    complianceNotes:
      "No brindes consejos médicos ni diagnósticos. Ante cualquier duda clínica, indica al cliente que debe consultarlo directamente con el profesional durante la cita.",
  },
  defaults: {
    booking: {
      slotIntervalMinutes: 30,
      minimumNoticeMinutes: 120,
      maximumAdvanceDays: 60,
    },
    siteCopy: (businessName) => ({
      headline: `Agenda tu tratamiento en ${businessName} en minutos.`,
      subheadline:
        "Elige el tratamiento que necesitas, encuentra un horario disponible y confirma tu cita al instante.",
      about:
        "Cuidado profesional, atención cercana y un equipo de especialistas dedicado a tu bienestar.",
      welcomeMessage: `Hola, soy la asistente virtual de ${businessName}. ¿En qué puedo ayudarte hoy?`,
    }),
    starterKnowledge: [
      {
        title: "Política de cancelación",
        content:
          "Las citas pueden cancelarse o reprogramarse hasta 24 horas antes sin costo adicional. Edita este contenido con la política real de tu clínica.",
        category: "Políticas",
      },
      {
        title: "Antes de tu cita",
        content:
          "Te recomendamos llegar 10 minutos antes de tu cita e informar cualquier condición de salud relevante. Edita este contenido con las indicaciones reales de tu clínica.",
        category: "Antes de tu cita",
      },
    ],
    offeringCategories: [
      "Tratamientos faciales",
      "Tratamientos corporales",
      "Masajes",
      "Estética",
    ],
  },
};
