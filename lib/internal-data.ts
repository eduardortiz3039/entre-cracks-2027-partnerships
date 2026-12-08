import "server-only";

/**
 * DATOS INTERNOS — SOLO SERVIDOR
 * -----------------------------------------------------------------
 * Este archivo importa "server-only": si algún componente cliente intenta
 * importarlo, la compilación falla. Nunca llega al navegador de visitantes.
 *
 * Todo viene en blanco (null / []) a propósito: no se inventan cifras.
 * Llena los campos aquí o conecta una base de datos/CMS privado.
 */

export type Status = "pendiente" | "en-curso" | "hecho";

export const budget = {
  currency: "MXN",
  lines: [] as { concept: string; amount: number | null; notes?: string }[],
  totalProjected: null as number | null,
};

export const revenueProjection = {
  tickets: { stage1: null as number | null, stage2: null as number | null, quantityPerStage: 300 },
  sponsorships: null as number | null,
  stands: null as number | null,
  other: null as number | null,
  breakEven: null as number | null,
};

export const ticketPrices = { stage1: null as number | null, stage2: null as number | null, note: "Sin aprobar" };
export const standRates: { type: string; price: number | null }[] = [];
export const sponsorshipPackages: { name: string; price: number | null; benefits: string[]; exclusivity?: string }[] = [];

export type PipelineStage = "prospecto" | "contactado" | "reunion" | "negociacion" | "confirmado" | "descartado";
export const panelistProspects: { name: string; industry: string; stage: PipelineStage; fee: number | null; owner: string | null; notes?: string }[] = [];
export const commercialProspects: { organization: string; type: string; stage: PipelineStage; owner: string | null; notes?: string }[] = [];
export const venueComparison: { venue: string; negotiation: string | null; cost: number | null; pros: string[]; cons: string[] }[] = [
  { venue: "Sede candidata A", negotiation: null, cost: null, pros: [], cons: [] },
  { venue: "Sede candidata B", negotiation: null, cost: null, pros: [], cons: [] },
];
export const risks: { risk: string; impact: "bajo" | "medio" | "alto"; mitigation: string; owner: string | null }[] = [];
export const pendingTasks: { task: string; owner: string | null; due: string | null; status: Status }[] = [];

/** Calendario de planeación (fechas preliminares, editables). */
export const planningCalendar: { month: string; items: { task: string; status: Status; owner: string | null }[] }[] = [
  { month: "Diciembre 2026", items: [
    "Selección de perfiles de panelistas", "Convocatoria", "Contacto con invitados de alto reconocimiento",
    "Identificación de posibles patrocinadores", "Contacto con cámaras y comunidades", "Evaluación de las dos sedes", "Desarrollo de propuesta comercial",
  ].map((task) => ({ task, status: "en-curso" as Status, owner: null })) },
  { month: "Enero 2027", items: [
    "Reuniones comerciales", "Cotizaciones", "Selección de sede", "Negociación con invitados", "Confirmación de primeras alianzas",
  ].map((task) => ({ task, status: "pendiente" as Status, owner: null })) },
  { month: "Febrero 2027", items: [
    "Confirmación de los 10 panelistas", "Producción de materiales gráficos", "Revelación progresiva de invitados", "Preparación de campaña comercial",
  ].map((task) => ({ task, status: "pendiente" as Status, owner: null })) },
  { month: "Marzo 2027", items: [
    "Lanzamiento del póster oficial", "Primera etapa de venta de boletos", "Anuncios de patrocinadores", "Campañas digitales",
  ].map((task) => ({ task, status: "pendiente" as Status, owner: null })) },
  { month: "Abril 2027", items: [
    "Segunda etapa de boletaje", "Confirmación de expositores", "Activaciones comerciales", "Consolidación de proveedores",
  ].map((task) => ({ task, status: "pendiente" as Status, owner: null })) },
  { month: "Mayo 2027", items: [
    "Cierre de producción", "Confirmación de logística", "Viajes y hospedaje", "Pruebas de experiencias interactivas",
    "Programa definitivo", "Cena privada · 27 de mayo", "Evento · 28 de mayo",
  ].map((task) => ({ task, status: "pendiente" as Status, owner: null })) },
  { month: "Junio 2027", items: [
    "Aftermovie", "Agradecimientos", "Reportes para patrocinadores", "Evaluación de resultados",
  ].map((task) => ({ task, status: "pendiente" as Status, owner: null })) },
];

/** Producción y logística detallada del día del evento (restringida). */
export const productionRundown = [
  { time: "08:00–12:00", task: "Montaje de escenario, stands e infraestructura" },
  { time: "12:00–13:30", task: "Pruebas de audio, iluminación y pantallas" },
  { time: "13:30–14:30", task: "Pruebas de experiencias interactivas" },
  { time: "14:30–15:00", task: "Reunión general de staff" },
  { time: "15:00–15:45", task: "Llegada y recepción de panelistas" },
];

/**
 * Criterios internos para el invitado principal (NO publicar).
 * Incluye potencial de amplificación mediática; en la versión pública solo se mencionan
 * trayectoria, relevancia y capacidad de conectar con la audiencia.
 */
export const featuredGuestCriteria = {
  publicCriteria: ["Trayectoria", "Relevancia", "Capacidad de conectar con la audiencia"],
  internalCriteria: ["Potencial de amplificación mediática", "Alineación con el tema EL COSTO DE CRECER", "Disponibilidad y condiciones"],
  candidates: [] as { name: string; status: string; notes: string }[],
};
