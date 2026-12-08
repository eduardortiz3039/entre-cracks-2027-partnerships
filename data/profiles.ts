/**
 * RUTAS POR PERFIL — misma identidad y capítulos institucionales; cambia el orden
 * y lo que se destaca. Editar aquí para reordenar o quitar capítulos de una ruta.
 * Información pública únicamente.
 */
export type ProfileId = "general" | "panelistas" | "patrocinadores" | "alianzas" | "expositores";

export const chapterLabels: Record<string, string> = {
  portada: "Portada",
  "que-es": "¿Qué es?",
  trayectoria: "Trayectoria",
  "tercera-edicion": "La tercera edición",
  panelistas: "Panelistas",
  experiencia: "La experiencia",
  programa: "Programa",
  audiencia: "Audiencia y modelo",
  alianzas: "Alianzas",
  contacto: "Contacto",
  // exclusivos de la ruta de panelistas
  "para-panelistas": "Tu historia",
  formato: "Formato",
  escenario: "El escenario",
  hospitalidad: "Hospitalidad",
  voces: "Voces anteriores",
  "cta-panelistas": "Conversemos",
};

export interface Profile {
  id: ProfileId;
  path: string;
  label: string;
  /** etiqueta corta para el selector */
  short: string;
  /** línea sobre el título de portada */
  lead: string;
  /** modalidad que se preselecciona en el formulario de contacto */
  modality: string | null;
  description: string;
  order: string[];
}

export const profiles: Record<ProfileId, Profile> = {
  general: {
    id: "general", path: "/", label: "Presentación general", short: "General", lead: "", modality: null,
    description: "Presentación institucional de Entre Cracks 2027.",
    order: ["portada", "que-es", "trayectoria", "tercera-edicion", "panelistas", "experiencia", "programa", "audiencia", "alianzas", "contacto"],
  },
  panelistas: {
    id: "panelistas", path: "/panelistas", label: "Panelistas", short: "Panelistas", lead: "Invitación para panelistas", modality: "panelista",
    description: "Una invitación para compartir decisiones, errores, riesgos y aprendizajes en Entre Cracks 2027.",
    order: ["portada", "que-es", "para-panelistas", "formato", "escenario", "hospitalidad", "trayectoria", "voces", "tercera-edicion", "panelistas", "audiencia", "cta-panelistas", "contacto"],
  },
  patrocinadores: {
    id: "patrocinadores", path: "/patrocinadores", label: "Patrocinadores", short: "Patrocinadores", lead: "Ruta para patrocinadores", modality: "patrocinador",
    description: "Entre Cracks 2027 para marcas que quieren formar parte de la conversación.",
    order: ["portada", "que-es", "trayectoria", "tercera-edicion", "audiencia", "experiencia", "programa", "alianzas", "panelistas", "contacto"],
  },
  alianzas: {
    id: "alianzas", path: "/alianzas", label: "Aliados estratégicos", short: "Aliados", lead: "Ruta para aliados estratégicos", modality: "comunidad",
    description: "Cámaras, universidades, comunidades y organizaciones aliadas de Entre Cracks 2027.",
    order: ["portada", "que-es", "trayectoria", "alianzas", "tercera-edicion", "audiencia", "experiencia", "contacto"],
  },
  expositores: {
    id: "expositores", path: "/expositores", label: "Marcas expositoras", short: "Expositores", lead: "Ruta para marcas expositoras", modality: "stand",
    description: "Business & Brand Zone de Entre Cracks 2027 para marcas que quieren exhibir y conectar.",
    order: ["portada", "que-es", "experiencia", "audiencia", "tercera-edicion", "alianzas", "programa", "contacto"],
  },
};
export const profileList = [profiles.general, profiles.panelistas, profiles.patrocinadores, profiles.alianzas, profiles.expositores];

export const chaptersFor = (id: ProfileId) =>
  profiles[id].order.map((cid, i) => ({ id: cid, n: String(i + 1).padStart(2, "0"), label: chapterLabels[cid] }));
export type ChapterItem = ReturnType<typeof chaptersFor>[number];
