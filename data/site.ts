/**
 * FUENTE CENTRAL DE INFORMACIÓN PÚBLICA — Entre Cracks 2027
 * ------------------------------------------------------------------
 * Todo lo que ve un visitante sale de este archivo. Para actualizar una
 * cifra, una fecha, un panelista o un logotipo, edita SOLO aquí.
 *
 * REGLA: nada se muestra como "confirmado" salvo que cambies su estado
 * manualmente. Los valores `null` o listas vacías muestran placeholders.
 *
 * ⚠ No pongas aquí información confidencial (precios, presupuesto,
 * prospectos, honorarios). Eso vive en /lib/internal-data.ts y solo se
 * entrega desde el servidor tras autenticación.
 */

import assets from "./assets.generated.json";

export type Confirmation = "pendiente" | "confirmado";

export interface Media {
  src: string | null; // ruta en /public o URL; null = placeholder
  alt: string;
  caption?: string;
  tags?: string[];
}

/* ─────────────── EVENTO ─────────────── */
export const event = {
  name: "Entre Cracks",
  edition: "Tercera edición",
  theme: "EL COSTO DE CRECER",
  tagline: "Las decisiones detrás del crecimiento.",
  quote: "No se trata solo de llegar lejos. Se trata de todo lo que cuesta llegar.",
  motto: "Menos discursos. Más verdades.",
  organizer: "Demon Trail",
  dateLabel: "28 de mayo de 2027",
  dateShort: "28.05.2027",
  dateISO: "2027-05-28",
  city: "Guadalajara, Jalisco",
  country: "México",
  hours: "4:00 p. m. a 10:00 p. m.",
  dateStatus: "Fecha tentativa" as const,
  scheduleDisclaimer: "Programa preliminar sujeto a ajustes.",
  proposalUpdated: "5 de diciembre de 2026",
};

export const founder = {
  name: "José Eduardo Ortiz Rojas",
  role: "Fundador y moderador de Entre Cracks",
  role2: "Cofundador de Demon Trail",
};

/* ─────────────── ASSETS DE MARCA ─────────────── */
export const brand = {
  logoEntreCracks: null as string | null, // el logotipo es tipográfico (texto); versiones PNG en /logos/brand/
  logoDemonTrail: "/logos/brand/demon-trail.png" as string | null,
  heroVideo: null as string | null, // p. ej. "/videos/hero.mp4" (preferible .mp4 ligero + poster)
  heroPoster: "/images/events/second-edition/01-sala-panel-azul.jpg" as string | null,
};

/* ─────────────── NAVEGACIÓN / CAPÍTULOS ─────────────── */
export const chapters = [
  { id: "portada", n: "01", label: "Portada" },
  { id: "que-es", n: "02", label: "¿Qué es?" },
  { id: "trayectoria", n: "03", label: "Trayectoria" },
  { id: "tercera-edicion", n: "04", label: "La tercera edición" },
  { id: "panelistas", n: "05", label: "Panelistas" },
  { id: "experiencia", n: "06", label: "La experiencia" },
  { id: "programa", n: "07", label: "Programa" },
  { id: "audiencia", n: "08", label: "Audiencia y modelo" },
  { id: "alianzas", n: "09", label: "Alianzas" },
  { id: "contacto", n: "10", label: "Contacto" },
] as const;

/* ─────────────── CONTACTO ─────────────── */
// Deja en null lo que aún no exista; se mostrará como “por definir”.
export const contact = {
  email: null as string | null,
  whatsapp: null as string | null, // solo dígitos con lada, ej. "5213312345678"
  instagram: null as string | null, // URL completa
  facebook: null as string | null,
  linkedin: null as string | null,
  tiktok: null as string | null,
  website: null as string | null,
  schedulingUrl: null as string | null, // Calendly, Cal.com, etc.
  qrImage: null as string | null, // PNG/SVG del QR en /public
};

/* ─────────────── MÉTRICAS ─────────────── */
// `validated:false` => se muestran con la etiqueta “por validar”.
export const historicMetrics = [
  { key: "editions", value: 2, suffix: "", label: "ediciones principales", validated: false },
  { key: "registrations", value: 500, suffix: "", label: "registros reportados", validated: false },
  { key: "attendees", value: 300, suffix: "", label: "asistentes reportados", validated: false },
  { key: "guests", value: 40, suffix: "+", label: "invitados especiales reportados", validated: false },
];
/** Cambia a true cuando el organizador confirme las cifras definitivas. */
export const showHistoricMetricsAsValidated = false;
/** Cambia a true para mostrar las métricas históricas públicamente. */
export const showHistoricMetrics = true;

export const editionGoals = [
  { value: 600, suffix: "", label: "asistentes objetivo" },
  { value: 10, suffix: "", label: "panelistas" },
  { value: 2, suffix: "", label: "conversaciones principales" },
  { value: 6, suffix: "", label: "horas de experiencia" },
  { value: 15, prefix: "12–", suffix: "", label: "espacios comerciales proyectados", countTo: 15 },
];

/* ─────────────── TRAYECTORIA ─────────────── */
export const pastEditions = [
  {
    n: "I",
    date: "26 de febrero de 2026",
    venue: "Ciudad Creativa Digital",
    city: "Guadalajara",
    photos: assets.editions.I as Media[], // automático: carpeta public/images/events/first-edition/
    video: null as string | null,
  },
  {
    n: "II",
    date: "29 de agosto de 2026",
    venue: "JAPI Paseo Interactivo",
    city: "Zapopan",
    photos: assets.editions.II as Media[], // automático: carpeta public/images/events/second-edition/
    video: null as string | null,
  },
];

/* Panelistas de ediciones anteriores. Solo se muestran los que tengan authorized:true. */
export interface PastPanelist {
  name: string;
  role: string;
  company: string;
  industry?: string;
  photo: string | null; // ej. "/images/panelists/nombre.jpg"
  editions: ("I" | "II")[];
  bio?: string;
  social?: { instagram?: string; linkedin?: string; x?: string; web?: string };
  authorized: boolean; // true SOLO con permiso de la persona
}
export const pastPanelists: PastPanelist[] = [
  // { name: "Nombre Apellido", role: "Cargo", company: "Empresa", industry: "Industria", photo: "/images/panelists/nombre.jpg", editions: ["II"], bio: "…", social: { linkedin: "https://…" }, authorized: true },
];

export const specialParticipations: { title: string; description: string; media?: Media }[] = [
  // { title: "Jalisco Tech Week", description: "…", media: {src:"/images/…", alt:"…"} }
];

/** Galería general (se abre a pantalla completa): ambas ediciones intercaladas, automática. */
export const gallery: Media[] = (() => {
  const a = assets.editions.I, b = assets.editions.II, out: Media[] = [];
  for (let i = 0; i < Math.max(a.length, b.length); i++) { if (a[i]) out.push(a[i]); if (b[i]) out.push(b[i]); }
  return out;
})();
/** Foto por etiqueta (público, networking, panel…) con respaldo. */
export const photoByTag = (tag: string, nth = 0): Media | undefined => gallery.filter((m) => m.tags?.includes(tag))[nth];

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  photo: string | null;
  quote: string;
  edition: "I" | "II";
  video?: string | null;
  link?: string | null;
}
/** Solo testimonios reales y autorizados. Vacío = no se muestra la sección. */
export const testimonials: Testimonial[] = [];

export const socialPosts: { platform: "instagram" | "linkedin"; url: string; label?: string }[] = [];

export type LogoGroup = "historicos" | "participantes" | "confirmados2027";
export interface Logo {
  name: string;
  src: string; // ruta real del logotipo
  url?: string;
  group: LogoGroup;
  authorized: boolean; // debe ser true para mostrarse públicamente
}
/** Automático: coloca archivos en public/logos/participants|historical-partners|confirmed-sponsors (ver README). */
export const logos: Logo[] = (assets.logos as { name: string; src: string; group: LogoGroup }[]).map((l) => ({ ...l, authorized: true }));
export const logoGroups: { id: LogoGroup; label: string }[] = [
  { id: "historicos", label: "Aliados históricos" },
  { id: "participantes", label: "Empresas participantes en ediciones anteriores" },
  { id: "confirmados2027", label: "Aliados confirmados 2027" },
];

/* ─────────────── SEDES (en evaluación) ─────────────── */
export interface Venue {
  id: string;
  label: string;
  status: "En evaluación" | "Confirmada";
  name: string | null;
  photos: Media[];
  video: string | null;
  location: string | null;
  capacity: string | null;
  layout: string | null;
  accessibility: string | null;
  parking: string | null;
  av: string | null;
  standSpaces: string | null;
  cateringSpaces: string | null;
  negotiation: string | null; // etiqueta pública opcional; el detalle real es interno
}
const emptyVenue = {
  name: null, photos: [], video: null, location: null, capacity: null, layout: null,
  accessibility: null, parking: null, av: null, standSpaces: null, cateringSpaces: null, negotiation: null,
};
export const venues: Venue[] = [
  { ...emptyVenue, id: "andares", photos: [{"src": "/images/venues/andares/foto-1.webp", "alt": "Terraza Andares · Montaje con pantalla", "caption": "Montaje con pantalla · Fotografía de referencia"}, {"src": "/images/venues/andares/foto-2.webp", "alt": "Terraza Andares · Terraza exterior", "caption": "Terraza exterior · Fotografía de referencia"}, {"src": "/images/venues/andares/foto-3.webp", "alt": "Terraza Andares · Fachada", "caption": "Fachada · Fotografía de referencia"}], name: "Terraza Andares", location: "Centro Comercial Andares, Zapopan", capacity: "Hasta 1,000 personas; montaje por validar", layout: "2,350 m²; distribución por validar", accessibility: "Elevadores; rutas por validar", parking: "Estacionamiento del centro comercial; condiciones por validar", av: "Instalación eléctrica; producción por cotizar", standSpaces: "Superficie adaptable; plano por validar", cateringSpaces: "Área para proveedores; condiciones por validar", label: "Terraza Andares", status: "En evaluación" },
  { ...emptyVenue, id: "hardrock", photos: [{"src": "/images/venues/hardrock/foto-1.webp", "alt": "Hard Rock Hotel : Iconia Convention Center · Salón de eventos", "caption": "Salón de eventos · Fotografía de referencia"}, {"src": "/images/venues/hardrock/foto-2.webp", "alt": "Hard Rock Hotel : Iconia Convention Center · Vestíbulo", "caption": "Vestíbulo · Fotografía de referencia"}, {"src": "/images/venues/hardrock/foto-3.webp", "alt": "Hard Rock Hotel : Iconia Convention Center · Exterior", "caption": "Exterior · Fotografía de referencia"}], name: "Hard Rock / Iconia", location: "Av. Vallarta, Zapopan", capacity: "Hasta 1,200 personas; montaje por validar", layout: "Centro de convenciones modular", standSpaces: "Espacios de exposición; plano por validar", cateringSpaces: "Servicio de alimentos; condiciones por validar", label: "Hard Rock / Iconia", status: "En evaluación" },
  { ...emptyVenue, id: "hyatt", photos: [{"src": "/images/venues/hyatt/foto-1.webp", "alt": "Hyatt Regency Andares · Auditorio", "caption": "Auditorio · Fotografía de referencia"}, {"src": "/images/venues/hyatt/foto-2.webp", "alt": "Hyatt Regency Andares · Vestíbulo", "caption": "Vestíbulo · Fotografía de referencia"}, {"src": "/images/venues/hyatt/foto-3.webp", "alt": "Hyatt Regency Andares · Área de circulación", "caption": "Área de circulación · Fotografía de referencia"}], name: "Hyatt Regency Andares", location: "Puerta de Hierro, Zapopan", capacity: "700 personas en auditorio", layout: "Regency Ballroom · 734 m²", parking: "Valet parking; condiciones por validar", standSpaces: "Salones complementarios; plano por validar", cateringSpaces: "Banquetes y terraza", label: "Hyatt Regency Andares", status: "En evaluación" },
  { ...emptyVenue, id: "intercontinental", photos: [{"src": "/images/venues/intercontinental/foto-1.webp", "alt": "Presidente InterContinental Guadalajara · Salón Tequila", "caption": "Salón Tequila · Fotografía de referencia"}], name: "Presidente InterContinental", location: "Ciudad del Sol, Zapopan", capacity: "819 personas en auditorio; por reconfirmar", layout: "Gran Salón Tequila · 1,062 m²", standSpaces: "Salones divisibles; plano por validar", cateringSpaces: "Servicio de banquetes", label: "Presidente InterContinental", status: "En evaluación" },
  { ...emptyVenue, id: "hilton", photos: [{"src": "/images/venues/hilton/foto-1.webp", "alt": "Hilton Guadalajara Midtown · Auditorio", "caption": "Auditorio · Fotografía de referencia"}, {"src": "/images/venues/hilton/foto-2.webp", "alt": "Hilton Guadalajara Midtown · Vestíbulo", "caption": "Vestíbulo · Fotografía de referencia"}, {"src": "/images/venues/hilton/foto-3.webp", "alt": "Hilton Guadalajara Midtown · Exterior", "caption": "Exterior · Fotografía de referencia"}], name: "Hilton Guadalajara Midtown", location: "Providencia, Guadalajara", capacity: "600 personas en auditorio", layout: "Midtown Grand · 572 m²", standSpaces: "Vestíbulo; montaje por validar", cateringSpaces: "Servicio de banquetes", label: "Hilton Guadalajara Midtown", status: "En evaluación" },
  { ...emptyVenue, id: "holiday", photos: [{"src": "/images/venues/holiday/foto-1.webp", "alt": "Holiday Inn Guadalajara Expo · Auditorio", "caption": "Auditorio · Fotografía de referencia"}, {"src": "/images/venues/holiday/foto-2.webp", "alt": "Holiday Inn Guadalajara Expo · Montaje empresarial", "caption": "Montaje empresarial · Fotografía de referencia"}, {"src": "/images/venues/holiday/foto-3.webp", "alt": "Holiday Inn Guadalajara Expo · Exterior", "caption": "Exterior · Fotografía de referencia"}], name: "Holiday Inn Guadalajara Expo", location: "Ciudad del Sol, Zapopan", capacity: "700 personas en auditorio", label: "Holiday Inn Guadalajara Expo", status: "En evaluación" },
  { ...emptyVenue, id: "barcelo", photos: [{"src": "/images/venues/barcelo/foto-1.webp", "alt": "Barceloó Guadalajara · Salón principal", "caption": "Salón principal · Fotografía de referencia"}, {"src": "/images/venues/barcelo/foto-2.webp", "alt": "Barceloó Guadalajara · Montaje de conferencia", "caption": "Montaje de conferencia · Fotografía de referencia"}, {"src": "/images/venues/barcelo/foto-3.webp", "alt": "Barceloó Guadalajara · Exterior", "caption": "Exterior · Fotografía de referencia"}], name: "Barceló Guadalajara", location: "Zona Expo, Guadalajara", capacity: "1,700 personas en auditorio", layout: "Salón divisible · 1,428 m²", standSpaces: "Salones divisibles; plano por validar", label: "Barceló Guadalajara", status: "En evaluación" },
];
export const venueFields: { key: keyof Venue; label: string }[] = [
  { key: "name", label: "Nombre" },
  { key: "location", label: "Ubicación" },
  { key: "capacity", label: "Capacidad" },
  { key: "layout", label: "Distribución" },
  { key: "accessibility", label: "Accesibilidad" },
  { key: "parking", label: "Estacionamiento" },
  { key: "av", label: "Infraestructura audiovisual" },
  { key: "standSpaces", label: "Espacios para stands" },
  { key: "cateringSpaces", label: "Espacios de catering" },
];

/* ─────────────── PANELISTAS ─────────────── */
export interface Panelist {
  id: string;
  panel: 1 | 2;
  featured?: boolean; // invitado principal
  status: Confirmation; // "pendiente" => “Por anunciar”
  name?: string;
  photo?: string | null;
  role?: string;
  company?: string;
  industry?: string;
  bio?: string;
  social?: { instagram?: string; linkedin?: string; x?: string; web?: string };
}
export const panelists: Panelist[] = [
  { id: "p1-1", panel: 1, featured: true, status: "pendiente" },
  { id: "p1-2", panel: 1, status: "pendiente" },
  { id: "p1-3", panel: 1, status: "pendiente" },
  { id: "p1-4", panel: 1, status: "pendiente" },
  { id: "p1-5", panel: 1, status: "pendiente" },
  { id: "p2-1", panel: 2, status: "pendiente" },
  { id: "p2-2", panel: 2, status: "pendiente" },
  { id: "p2-3", panel: 2, status: "pendiente" },
  { id: "p2-4", panel: 2, status: "pendiente" },
  { id: "p2-5", panel: 2, status: "pendiente" },
];

export const panels = [
  {
    n: 1 as const,
    title: "EL PRECIO DE LLEGAR.",
    subtitle: "Las decisiones que cambiaron el rumbo.",
    seats: 5,
    minutes: 60,
    topics: ["Comienzos", "Fracasos", "Riesgos", "Sacrificios", "Decisiones que transformaron una trayectoria"],
  },
  {
    n: 2 as const,
    title: "EL PRECIO DE MANTENERSE.",
    subtitle: "Llegar es difícil. Mantenerse también.",
    seats: 5,
    minutes: 60,
    topics: ["Liderazgo", "Expansión", "Presión", "Reinvención", "Responsabilidades", "Sostener el crecimiento"],
  },
];
export const panelPerspectives = [
  "Negocios", "Emprendimiento", "Tecnología", "Entretenimiento", "Creación de contenido",
  "Gastronomía", "Arquitectura", "Deportes", "Cultura", "Industrias creativas",
];

/* ─────────────── EXPERIENCIA / ZONAS ─────────────── */
export interface Zone {
  id: string;
  title: string;
  short: string;
  description: string;
  items?: string[];
}
export const zones: Zone[] = [
  { id: "entrada", title: "Entrada", short: "Acceso", description: "Punto de llegada y control de acceso con validación digital de boletos." },
  { id: "registro", title: "Registro", short: "Registro", description: "Recepción de asistentes, acreditación y orientación al recinto." },
  { id: "escenario", title: "Main Stage", short: "Escenario", description: "Escenario principal para las dos conversaciones, preguntas del público y reconocimientos." },
  { id: "asistentes", title: "Área de asistentes", short: "Asistentes", description: "Zona de butacas y recorrido para presenciar las conversaciones." },
  { id: "stands", title: "Business & Brand Zone", short: "Stands", description: "Entre 12 y 15 espacios comerciales proyectados para marcas alineadas con la audiencia y la experiencia." },
  { id: "catering", title: "Catering & Hospitality", short: "Catering", description: "Experiencia de catering y espacios de descanso. Menú sujeto a proveedor confirmado." },
  { id: "networking", title: "Networking", short: "Networking", description: "Espacio para conectar con empresarios, profesionales, emprendedores y organizaciones." },
  { id: "demontrail", title: "Demon Trail Experience", short: "Demon Trail", description: "Zona de experiencias interactivas desarrolladas por Demon Trail." },
  { id: "backstage", title: "Backstage", short: "Backstage", description: "Atención y hospitalidad para panelistas e invitados." },
];

export const experienceAreas = [
  {
    n: "01", title: "Main Stage",
    body: "Escenario principal para las dos conversaciones, preguntas del público y reconocimientos.",
  },
  {
    n: "02", title: "Networking",
    body: "Espacio para conectar con empresarios, profesionales, emprendedores y representantes de organizaciones.",
  },
  {
    n: "03", title: "Business & Brand Zone",
    body: "Entre 12 y 15 espacios comerciales proyectados, dirigidos a negocios que aporten valor real a los asistentes. Marcas alineadas, no exposición sin criterio.",
    items: [
      "Soluciones financieras", "Tecnología empresarial", "Recursos humanos", "Educación",
      "Servicios profesionales", "Productos innovadores", "Gastronomía", "Marcas locales", "Soluciones para emprendedores",
    ],
    can: ["Exhibir productos", "Realizar demostraciones", "Generar prospectos con consentimiento", "Ofrecer promociones", "Comercializar productos cuando corresponda", "Construir relaciones comerciales"],
  },
  {
    n: "04", title: "Catering & Hospitality",
    body: "Una experiencia de catering durante el evento, abierta a alianzas con restaurantes, cafeterías, hoteles y empresas gastronómicas. Sin menú definitivo hasta contar con proveedor confirmado.",
    items: ["Bocadillos", "Bebidas", "Estaciones de café", "Espacios de descanso", "Atención a panelistas", "Hospitalidad para invitados"],
  },
  {
    n: "05", title: "Demon Trail Experience",
    body: "Experiencias interactivas desarrolladas por Demon Trail. La tecnología conecta al público con las marcas; no es decoración.",
    items: [
      "Videojuego exclusivo basado en decisiones empresariales", "Sistema de puntuaciones y leaderboard", "Retos interactivos",
      "Experiencias gamificadas para patrocinadores", "Demostraciones de videojuegos y proyectos del estudio", "Premios de marcas aliadas",
    ],
  },
];

/* ─────────────── PROGRAMA (solo público) ─────────────── */
export interface AgendaItem {
  time: string;
  title: string;
  detail?: string;
  duration: number; // minutos, para el indicador visual
  kind: "welcome" | "panel" | "networking" | "catering" | "close" | "arrival" | "dinner" | "prep";
}
export const agenda = {
  asistente: [
    { time: "16:00–17:15", title: "Registro, recepción y activaciones", detail: "Stands, networking y experiencias interactivas.", duration: 75, kind: "networking" },
    { time: "17:15–17:30", title: "Bienvenida oficial", detail: "Presentación del evento.", duration: 15, kind: "welcome" },
    { time: "17:30–18:30", title: "Panel 01 · El precio de llegar", detail: "Las decisiones que cambiaron el rumbo.", duration: 60, kind: "panel" },
    { time: "18:30–18:45", title: "Preguntas del público y reconocimientos", duration: 15, kind: "welcome" },
    { time: "18:45–19:30", title: "Catering, networking y experiencias comerciales", duration: 45, kind: "catering" },
    { time: "19:30–20:30", title: "Panel 02 · El precio de mantenerse", detail: "Llegar es difícil. Mantenerse también.", duration: 60, kind: "panel" },
    { time: "20:30–20:45", title: "Preguntas del público y reconocimientos", duration: 15, kind: "welcome" },
    { time: "20:45–21:00", title: "Cierre oficial y agradecimientos", duration: 15, kind: "close" },
    { time: "21:00–22:00", title: "Networking, stands y activaciones finales", duration: 60, kind: "networking" },
    { time: "22:00", title: "Cierre al público", duration: 0, kind: "close" },
  ] as AgendaItem[],
  // Versión pública resumida. El detalle técnico (proveedores, montaje) vive en el modo interno.
  produccion: [
    { time: "Mañana", title: "Montaje de escenario, stands e infraestructura", detail: "Detalle técnico y proveedores disponibles en la propuesta privada.", duration: 240, kind: "prep" },
    { time: "Mediodía", title: "Pruebas de audio, iluminación, pantallas y experiencias interactivas", duration: 150, kind: "prep" },
    { time: "Tarde", title: "Reunión general de staff", duration: 30, kind: "prep" },
    { time: "16:00", title: "Apertura de puertas", duration: 0, kind: "welcome" },
  ] as AgendaItem[],
  hospitalidad: [
    { time: "Jue 27 · 20:00–22:00", title: "Cena privada de bienvenida", detail: "Para panelistas y equipo organizador. Sujeta a confirmación; podrá desarrollarse mediante una alianza con un restaurante.", duration: 120, kind: "dinner" },
    { time: "Vie 28 · 15:00–15:45", title: "Llegada y recepción de panelistas", duration: 45, kind: "arrival" },
    { time: "Vie 28 · 17:30 y 19:30", title: "Participación en Panel 01 y Panel 02", duration: 60, kind: "panel" },
    { time: "Vie 28 · 21:00–22:00", title: "Networking final con asistentes", duration: 60, kind: "networking" },
  ] as AgendaItem[],
};

/* ─────────────── AUDIENCIA Y MODELO ─────────────── */
export const audience = [
  "Empresarios", "Fundadores", "Directivos", "Profesionales", "Emprendedores", "Creadores",
  "Líderes de comunidades", "Estudiantes universitarios", "Talento emergente", "Personas interesadas en negocios e innovación",
];
export const ticketing = {
  total: 600,
  stages: 2,
  perStage: 300,
  bullets: [
    "Acceso mediante boleto de pago",
    "Cupo limitado",
    "Dos etapas de venta · 300 boletos proyectados por etapa",
    "Registro y validación digital",
    "Conversaciones, networking, catering y experiencias incluidas según las condiciones finales del boleto",
  ],
  note: "Precios por definir. El boletaje de pago forma parte de un modelo de sostenibilidad, profesionalización y calidad de producción.",
};
export const revenueStreams = [
  { id: "boletos", label: "Venta de boletos", body: "Acceso de pago con cupo limitado, en dos etapas." },
  { id: "patrocinio-eco", label: "Patrocinios económicos", body: "Aportaciones que financian componentes de producción." },
  { id: "patrocinio-esp", label: "Patrocinios en especie", body: "Sede, hospedaje, tecnología, catering y más, según su valor real." },
  { id: "espacios", label: "Espacios comerciales", body: "12–15 stands proyectados en la Business & Brand Zone." },
  { id: "activaciones", label: "Activaciones especiales", body: "Experiencias de marca diseñadas a la medida." },
  { id: "alianzas", label: "Alianzas estratégicas", body: "Cámaras, universidades, comunidades y medios." },
];

/* ─────────────── PATROCINIOS ─────────────── */
export const fundingDestinations = [
  { id: "sede", label: "Renta y adecuación de la sede", component: "El recinto" },
  { id: "audiovisual", label: "Producción audiovisual", component: "Pantallas y transmisión" },
  { id: "escenario", label: "Escenario", component: "Main Stage" },
  { id: "audio", label: "Audio", component: "Main Stage" },
  { id: "iluminacion", label: "Iluminación", component: "Main Stage" },
  { id: "pantallas", label: "Pantallas", component: "Pantallas y transmisión" },
  { id: "invitados", label: "Contratación de invitados", component: "Las conversaciones" },
  { id: "honorarios", label: "Honorarios de panelistas cuando corresponda", component: "Las conversaciones" },
  { id: "traslados", label: "Traslados y hospedaje", component: "Las conversaciones" },
  { id: "catering", label: "Catering", component: "Hospitalidad" },
  { id: "hospitalidad", label: "Hospitalidad", component: "Hospitalidad" },
  { id: "marketing", label: "Marketing y difusión", component: "Alcance" },
  { id: "foto-video", label: "Fotografía y video", component: "Alcance" },
  { id: "comercial", label: "Infraestructura comercial", component: "Business & Brand Zone" },
  { id: "personal", label: "Personal operativo", component: "Operación" },
  { id: "seguridad", label: "Seguridad", component: "Operación" },
  { id: "experiencias", label: "Experiencias interactivas", component: "Demon Trail Experience" },
];
export const inKindItems = [
  "Sede", "Hospedaje", "Transporte", "Catering", "Café y bebidas", "Equipamiento audiovisual", "Mobiliario",
  "Materiales impresos", "Reconocimientos", "Regalos", "Premios", "Tecnología", "Producción audiovisual", "Servicios de difusión",
];
export const commercialBenefits = [
  "Presencia de marca", "Espacios comerciales", "Activaciones personalizadas", "Demostraciones de productos",
  "Presencia en pantallas", "Menciones durante el evento", "Publicaciones en redes sociales", "Contenido audiovisual",
  "Generación de prospectos con consentimiento", "Networking", "Accesos corporativos", "Reporte de resultados posterior",
  "Posible exclusividad por categoría",
];
export const institutionalTargets = [
  "Cámaras de comercio", "Organismos empresariales", "Asociaciones industriales", "Clústeres tecnológicos", "Universidades",
  "Incubadoras", "Aceleradoras", "Comunidades de emprendimiento", "Comunidades profesionales", "Medios de comunicación",
];
export const institutionalModes = [
  "Difusión cruzada", "Beneficios para afiliados", "Convocatoria de empresarios", "Vinculación con patrocinadores",
  "Participación institucional", "Contenido colaborativo", "Activaciones conjuntas", "Accesos corporativos",
];

export type CollabId =
  | "patrocinador" | "especie" | "stand" | "camara" | "comunidad" | "panelista" | "difusion";
export const collabOptions: { id: CollabId; label: string; summary: string; benefits: string[] }[] = [
  {
    id: "patrocinador", label: "Quiero ser patrocinador",
    summary: "Formar parte de la experiencia como socio estratégico con aportación económica.",
    benefits: ["Presencia de marca", "Presencia en pantallas y menciones", "Activaciones personalizadas", "Contenido audiovisual y redes", "Accesos corporativos", "Reporte de resultados posterior", "Posible exclusividad por categoría"],
  },
  {
    id: "especie", label: "Quiero ofrecer un patrocinio en especie",
    summary: "Aportar producto, servicio o infraestructura. La contraprestación se define según el valor real de la aportación.",
    benefits: ["Reconocimiento acorde al valor aportado", "Presencia de marca", "Menciones y contenido", "Networking con la audiencia", "Posibilidad de demostraciones de producto"],
  },
  {
    id: "stand", label: "Quiero participar con un stand",
    summary: "Un espacio en la Business & Brand Zone para exhibir, demostrar y conectar.",
    benefits: ["Exhibición y demostración de productos", "Generación de prospectos con consentimiento", "Promociones y venta cuando corresponda", "Networking directo con asistentes", "Posible exclusividad por categoría"],
  },
  {
    id: "camara", label: "Represento una cámara u organismo",
    summary: "Colaboración institucional para fortalecer el ecosistema empresarial.",
    benefits: ["Difusión cruzada", "Beneficios para afiliados", "Convocatoria de empresarios", "Vinculación con patrocinadores", "Participación institucional", "Accesos corporativos"],
  },
  {
    id: "comunidad", label: "Represento una comunidad",
    summary: "Sumar a tu comunidad a una plataforma de conversaciones y conexiones.",
    benefits: ["Beneficios para integrantes", "Contenido colaborativo", "Activaciones conjuntas", "Presencia como comunidad aliada", "Accesos preferentes"],
  },
  {
    id: "panelista", label: "Me interesa participar como panelista",
    summary: "Compartir decisiones reales detrás de una trayectoria. La selección busca diversidad, experiencia y relevancia.",
    benefits: ["Participación en una de las dos conversaciones", "Hospitalidad para panelistas", "Cena privada de bienvenida (sujeta a confirmación)", "Visibilidad ante una audiencia de negocios y comunidad"],
  },
  {
    id: "difusion", label: "Quiero ser aliado de difusión",
    summary: "Medios, creadores y comunidades que amplifiquen la convocatoria.",
    benefits: ["Reconocimiento como aliado de difusión", "Contenido colaborativo", "Accesos para tu audiencia según condiciones", "Cobertura del evento"],
  },
];

/** Organizaciones prospecto: SOLO ejemplos de tipo de aliado; no son alianzas confirmadas. */
export const prospectExamplesNote =
  "Entre las organizaciones con las que buscamos conversar hay cámaras, organismos empresariales, clústeres y comunidades locales. Ninguna se presenta como alianza confirmada.";

/* ─────────────── EXPANSIÓN ─────────────── */
export const expansion = [
  { city: "Guadalajara 2027", state: "Tercera edición en planeación", primary: true },
  { city: "Culiacán 2027", state: "Expansión proyectada", primary: false }, // ajusta a “anunciada” cuando corresponda
];
