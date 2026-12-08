"use client";

import { useState } from "react";
import { Mic, Users, Utensils, DoorOpen, Wrench, Plane, Wine, Flag, ChevronDown } from "lucide-react";
import { agenda, event, type AgendaItem } from "@/data/site";
import { Chapter, Eyebrow, MaskTitle } from "../ui";

const icons: Record<AgendaItem["kind"], React.ComponentType<{ className?: string }>> = {
  welcome: DoorOpen, panel: Mic, networking: Users, catering: Utensils, close: Flag, arrival: Plane, dinner: Wine, prep: Wrench,
};
const tabs = [
  { id: "asistente", label: "Experiencia del asistente", sub: "Viernes 28 de mayo" },
  { id: "produccion", label: "Producción y logística", sub: "Resumen público" },
  { id: "hospitalidad", label: "Hospitalidad de panelistas", sub: "27 y 28 de mayo" },
] as const;

export default function Ch07Programa() {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("asistente");
  const [open, setOpen] = useState<number | null>(null);
  const items = agenda[tab];
  const max = Math.max(...items.map((i) => i.duration), 1);

  return (
    <Chapter id="programa">
      <Eyebrow n="07">Orden del día y minuto a minuto</Eyebrow>
      <MaskTitle lines={["UNA EXPERIENCIA", "DISEÑADA DE PRINCIPIO", "A FIN."]} className="mt-8 text-[clamp(1.56rem,5.04vw,4.8rem)]" />
      <p className="mt-6 text-[.7rem] uppercase tracking-[.25em] text-ember">{event.scheduleDisclaimer} Fecha tentativa.</p>

      <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="Vista del programa">
        {tabs.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => { setTab(t.id); setOpen(null); }} className={`border px-5 py-3 text-left transition ${tab === t.id ? "border-ember bg-ember/10" : "border-white/15 hover:border-white/40"}`}>
            <span className="block text-sm">{t.label}</span><span className="eyebrow">{t.sub}</span>
          </button>
        ))}
      </div>

      {tab === "hospitalidad" && (
        <p className="mt-6 max-w-2xl text-sm text-white/55">La cena privada del jueves 27 de mayo (20:00–22:00) está sujeta a confirmación y podrá desarrollarse mediante una alianza con un restaurante.</p>
      )}

      <ol className="relative mt-10 space-y-0 border-l border-white/15 pl-6 sm:pl-10" role="tabpanel">
        {items.map((it, i) => {
          const Icon = icons[it.kind];
          const isOpen = open === i;
          return (
            <li key={tab + i} className="relative">
              <span className={`absolute -left-[33px] top-6 grid h-6 w-6 place-items-center rounded-full border bg-ink sm:-left-[49px] ${it.kind === "panel" ? "border-ember text-ember" : "border-white/30 text-white/60"}`}><Icon className="h-3 w-3" /></span>
              <button onClick={() => it.detail ? setOpen(isOpen ? null : i) : undefined} aria-expanded={it.detail ? isOpen : undefined} className={`grid w-full gap-2 border-b border-white/10 py-5 text-left sm:grid-cols-[170px_1fr_auto] sm:items-center sm:gap-6 ${it.detail ? "cursor-pointer" : "cursor-default"}`}>
                <span className={`display text-2xl ${it.kind === "panel" ? "text-ember" : "text-white/60"}`}>{it.time}</span>
                <span>
                  <span className={`block text-lg ${it.kind === "panel" ? "display text-3xl" : ""}`}>{it.title}</span>
                  {it.duration > 0 && (
                    <span className="mt-2 block h-[3px] w-full max-w-sm bg-white/10"><span className={`block h-full ${it.kind === "panel" ? "bg-ember" : "bg-white/40"}`} style={{ width: `${(it.duration / max) * 100}%` }} /></span>
                  )}
                  {isOpen && it.detail && <span className="mt-3 block text-sm text-white/65">{it.detail}</span>}
                </span>
                {it.duration > 0 ? <span className="eyebrow">{it.duration} min</span> : <span />}
                {it.detail && <ChevronDown className={`hidden h-4 w-4 text-white/40 transition sm:block ${isOpen ? "rotate-180" : ""}`} />}
              </button>
            </li>
          );
        })}
      </ol>
      <p className="mt-6 text-xs text-white/40">Horario del evento: {event.hours}. Los detalles técnicos de montaje, proveedores y logística se comparten en la propuesta privada.</p>
    </Chapter>
  );
}
