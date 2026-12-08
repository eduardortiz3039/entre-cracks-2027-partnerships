/**
 * CONTENIDO PÚBLICO PARA PANELISTAS (/panelistas).
 * ⚠ Nada de honorarios, negociaciones ni candidatos aquí: eso vive en lib/internal-data.ts.
 * Los elementos de hospitalidad se muestran como "sujetos a acuerdo individual":
 * no son beneficios garantizados hasta que exista un acuerdo.
 */
export const panelistPitch = {
  title: ["TU HISTORIA PUEDE CAMBIAR", "LA FORMA EN QUE", "ALGUIEN DECIDE."],
  paragraphs: [
    "No buscamos discursos perfectos. Buscamos personas dispuestas a compartir las decisiones, errores, riesgos y aprendizajes que han marcado su trayectoria.",
    "Entre Cracks reúne perspectivas de diferentes industrias para generar conversaciones que difícilmente suceden en otros escenarios.",
    "Queremos conocer lo que existe detrás de los resultados, los reconocimientos y las historias de éxito.",
  ],
  whyTitle: "¿Por qué participar?",
  benefits: [
    "Compartir escenario con líderes de diferentes industrias.",
    "Conectar con una audiencia objetivo de 600 asistentes.",
    "Fortalecer su posicionamiento profesional.",
    "Participar en conversaciones auténticas.",
    "Generar contenido audiovisual de su participación, sujeto a autorización.",
    "Conectar con empresarios, marcas y comunidades.",
    "Participar en una experiencia privada de networking con otros invitados.",
    "Compartir conocimientos con nuevas generaciones.",
    "Formar parte de una plataforma con visión de crecimiento nacional.",
  ],
  disclaimer: "Presentamos lo que buscamos construir. No garantizamos alcance mediático ni resultados comerciales, ni se ofrecen beneficios que todavía no estén acordados.",
};

export const participationFormat = {
  lead: "La tercera edición contará con 10 panelistas distribuidos en dos conversaciones de cinco integrantes.",
  stats: [
    { value: "10", label: "panelistas" },
    { value: "2", label: "conversaciones" },
    { value: "5", label: "integrantes por conversación" },
    { value: "60", label: "minutos de diálogo moderado" },
  ],
  perConversation: [
    "60 minutos de diálogo moderado.",
    "Espacio posterior de preguntas y respuestas.",
    "Entrega de reconocimientos.",
    "Producción audiovisual.",
    "Moderación profesional.",
    "Preparación previa con preguntas y ejes temáticos.",
  ],
  noNeed: "No se requiere preparar una conferencia, presentación de PowerPoint ni discurso individual.",
  natural: "El formato está diseñado para generar una conversación natural entre personas con trayectorias y perspectivas diferentes. Las preguntas y temas podrán compartirse previamente con los invitados.",
};

/** Invitado principal: presentación diferenciada, sin revelar candidatos. */
export const featuredGuest = {
  label: "Invitado principal",
  title: "UNA VOZ DE ALTO RECONOCIMIENTO PÚBLICO.",
  body: "Uno de los 10 panelistas será una personalidad de alto reconocimiento público, seleccionada por su trayectoria, su relevancia y su capacidad de conectar con la audiencia.",
  note: "Anunciado una vez confirmado y autorizado.",
};

export interface HospitalityItem { label: string; note?: string }
export const hospitality: HospitalityItem[] = [
  { label: "Contacto directo con el equipo organizador" },
  { label: "Coordinación previa de su participación" },
  { label: "Coordinación con representantes y agencias" },
  { label: "Recepción y atención personalizada" },
  { label: "Espacio privado de preparación" },
  { label: "Catering" },
  { label: "Cena privada de bienvenida", note: "Jueves 27 de mayo · sujeta a confirmación" },
  { label: "Traslados locales", note: "cuando corresponda" },
  { label: "Vuelos y hospedaje", note: "según acuerdos individuales" },
  { label: "Reconocimiento por su participación" },
  { label: "Entrega de material audiovisual", note: "según los acuerdos establecidos" },
];
export const hospitalityDisclaimer =
  "Honorarios, viáticos, hospedaje y condiciones especiales se negocian de forma individual. Ninguno de estos elementos es un beneficio garantizado hasta que exista un acuerdo.";

/** panel: 0 = todos · 1 = primera conversación · 2 = segunda conversación */
export interface PanelistAgendaItem { time: string; title: string; panel: 0 | 1 | 2; kind: "dinner" | "arrival" | "prep" | "networking" | "welcome" | "panel" | "qa" | "catering" | "close"; optional?: boolean }
export const panelistAgenda: { day: string; date: string; items: PanelistAgendaItem[] }[] = [
  { day: "Jueves", date: "27 de mayo de 2027", items: [
    { time: "20:00–22:00", title: "Cena privada de bienvenida con panelistas y equipo organizador", panel: 0, kind: "dinner" },
  ] },
  { day: "Viernes", date: "28 de mayo de 2027", items: [
    { time: "15:00–15:45", title: "Recepción de panelistas", panel: 0, kind: "arrival" },
    { time: "15:45–16:00", title: "Coordinación y preparación previa", panel: 0, kind: "prep" },
    { time: "16:00–17:15", title: "Networking y recepción de asistentes", panel: 0, kind: "networking", optional: true },
    { time: "17:15–17:30", title: "Bienvenida oficial", panel: 0, kind: "welcome" },
    { time: "17:30–18:30", title: "Primera conversación", panel: 1, kind: "panel" },
    { time: "18:30–18:45", title: "Preguntas y reconocimientos", panel: 1, kind: "qa" },
    { time: "18:45–19:30", title: "Catering y networking", panel: 0, kind: "catering" },
    { time: "19:30–20:30", title: "Segunda conversación", panel: 2, kind: "panel" },
    { time: "20:30–20:45", title: "Preguntas y reconocimientos", panel: 2, kind: "qa" },
    { time: "20:45–21:00", title: "Cierre oficial", panel: 0, kind: "close" },
    { time: "21:00–22:00", title: "Networking y convivencia final", panel: 0, kind: "networking" },
  ] },
];
export const panelistAgendaNote = "La agenda es preliminar y podrá adaptarse a las necesidades de cada invitado. El networking de las 16:00 es de participación opcional para invitados.";

/**
 * VOCES DE PANELISTAS ANTERIORES — solo evidencia real y autorizada.
 * Agrega aquí fragmentos, testimonios o publicaciones. Si `authorized` no es true, no se muestra.
 */
export interface PastVoice {
  authorized: boolean;
  name: string;
  role?: string;
  company?: string;
  edition?: "I" | "II";
  photo?: string | null;
  quote?: string; // fragmento textual real de su participación
  videoUrl?: string | null; // testimonio en video (mp4 en /public o URL)
  linkedinUrl?: string | null;
  instagramUrl?: string | null;
}
export const pastVoices: PastVoice[] = [
  // { authorized: true, name: "Nombre Apellido", role: "Cargo", company: "Empresa que representaba", edition: "II", photo: "/images/panelists/nombre.jpg", quote: "…", linkedinUrl: "https://…", instagramUrl: "https://…" },
];

export const panelistCta = {
  title: ["HAY HISTORIAS QUE", "MERECEN SER", "ESCUCHADAS."],
  line: "Nos gustaría conocer la tuya.",
  note: "No esperamos una confirmación inmediata. Queremos iniciar una conversación profesional.",
};
