import type { ComponentType } from "react";
import PresentationProvider from "../PresentationProvider";
import Navigation from "../Navigation";
import { profiles, type ProfileId } from "@/data/profiles";
import Ch01Portada from "../chapters/Ch01Portada";
import Ch02QueEs from "../chapters/Ch02QueEs";
import Ch03Trayectoria from "../chapters/Ch03Trayectoria";
import Ch04Edicion from "../chapters/Ch04Edicion";
import Ch05Panelistas from "../chapters/Ch05Panelistas";
import Ch06Experiencia from "../chapters/Ch06Experiencia";
import Ch07Programa from "../chapters/Ch07Programa";
import Ch08Audiencia from "../chapters/Ch08Audiencia";
import Ch09Alianzas from "../chapters/Ch09Alianzas";
import Ch10Contacto from "../chapters/Ch10Contacto";
import { ChTuHistoria, ChFormato, ChEscenario, ChHospitalidad, ChVoces, ChCtaPanelistas } from "../chapters/ChPanelistas";

const registry: Record<string, ComponentType> = {
  portada: Ch01Portada, "que-es": Ch02QueEs, trayectoria: Ch03Trayectoria, "tercera-edicion": Ch04Edicion,
  panelistas: Ch05Panelistas, experiencia: Ch06Experiencia, programa: Ch07Programa, audiencia: Ch08Audiencia,
  alianzas: Ch09Alianzas, contacto: Ch10Contacto,
  "para-panelistas": ChTuHistoria, formato: ChFormato, escenario: ChEscenario, hospitalidad: ChHospitalidad,
  voces: ChVoces, "cta-panelistas": ChCtaPanelistas,
};

export default function ProfilePage({ profile }: { profile: ProfileId }) {
  return (
    <PresentationProvider profile={profile}>
      <Navigation />
      <main>
        {profiles[profile].order.map((id) => { const C = registry[id]; return <C key={id} />; })}
      </main>
    </PresentationProvider>
  );
}
