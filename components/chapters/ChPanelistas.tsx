"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Check, Mic, Wine, Plane, Wrench, Users, DoorOpen, Utensils, Flag, MessageSquare, CalendarClock, Mail, Share2, Star, Linkedin, Instagram, MessageCircleQuestion } from "lucide-react";
import { contact, event, gallery, pastPanelists } from "@/data/site";
import {
  panelistPitch, participationFormat, featuredGuest, hospitality, hospitalityDisclaimer,
  panelistAgenda, panelistAgendaNote, pastVoices, panelistCta, type PanelistAgendaItem,
} from "@/data/panelist-program";
import { Chapter, Eyebrow, MaskTitle, Reveal, Photo, Tag } from "../ui";
import Safe3D from "../three/Safe3D";
import type { StageView } from "../three/StageScene";
import { usePresentation } from "../PresentationProvider";

const StageScene = dynamic(() => import("../three/StageScene"), { ssr: false });
const T = "text-[clamp(1.56rem,5.04vw,4.8rem)]";

/* ───────── TU HISTORIA + ¿POR QUÉ PARTICIPAR? ───────── */
export function ChTuHistoria() {
  return (
    <Chapter id="para-panelistas">
      <Eyebrow n="03">Para panelistas</Eyebrow>
      <MaskTitle lines={panelistPitch.title} className={`mt-8 ${T}`} />
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          {panelistPitch.paragraphs.map((p, i) => <Reveal key={i} delay={i * 0.08}><p className={i === 0 ? "text-xl leading-relaxed text-white/90" : "text-white/65"}>{p}</p></Reveal>)}
        </div>
        <div className="lg:col-span-7">
          <p className="eyebrow">{panelistPitch.whyTitle}</p>
          <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
            {panelistPitch.benefits.map((b, i) => (
              <Reveal as="li" key={b} delay={(i % 4) * 0.05} className="flex gap-3 border-b border-white/10 py-3 text-sm text-white/80">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-ember" aria-hidden /><span>{b}</span>
              </Reveal>
            ))}
          </ul>
          <p className="mt-5 text-xs text-white/45">{panelistPitch.disclaimer}</p>
        </div>
      </div>
    </Chapter>
  );
}

/* ───────── FORMATO + INVITADO PRINCIPAL ───────── */
export function ChFormato() {
  const f = participationFormat;
  return (
    <Chapter id="formato">
      <Eyebrow n="04">Formato de participación</Eyebrow>
      <MaskTitle lines={["UNA CONVERSACIÓN,", "NO UNA CONFERENCIA."]} className={`mt-8 ${T}`} />
      <p className="mt-8 max-w-2xl text-lg text-white/75">{f.lead}</p>

      <dl className="mt-10 grid grid-cols-2 gap-px border border-white/10 bg-white/10 lg:grid-cols-4">
        {f.stats.map((s) => (
          <div key={s.label} className="bg-ink/90 p-6">
            <dt className="display text-5xl sm:text-6xl">{s.value}</dt>
            <dd className="eyebrow mt-2">{s.label}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="eyebrow">Cada conversación incluye</p>
          <ul className="mt-4">
            {f.perConversation.map((x) => <li key={x} className="flex gap-3 border-b border-white/10 py-3 text-white/80"><Check className="mt-1 h-4 w-4 shrink-0 text-ember" aria-hidden />{x}</li>)}
          </ul>
          <p className="mt-6 border-l-2 border-ember pl-4 text-lg text-white">{f.noNeed}</p>
          <p className="mt-4 text-sm text-white/60">{f.natural}</p>
        </div>

        {/* Invitado principal — presentación diferenciada */}
        <Reveal className="lg:col-span-6">
          <div className="relative overflow-hidden border border-white/25 bg-gradient-to-b from-white/[.07] to-transparent p-8 sm:p-10">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-white/20 blur-3xl" aria-hidden />
            <div className="relative">
              <p className="flex items-center gap-2 text-[.7rem] uppercase tracking-[.3em] text-white"><Star className="h-3.5 w-3.5" aria-hidden /> {featuredGuest.label}</p>
              <div className="mx-auto mt-6 grid h-40 w-40 place-items-center rounded-full border border-dashed border-white/30" aria-hidden>
                <span className="display text-6xl text-white/25">?</span>
              </div>
              <h3 className="display mt-6 text-center text-2xl leading-tight sm:text-3xl">{featuredGuest.title}</h3>
              <p className="mt-4 text-center text-white/70">{featuredGuest.body}</p>
              <p className="mt-4 text-center"><Tag>{featuredGuest.note}</Tag></p>
            </div>
          </div>
        </Reveal>
      </div>
    </Chapter>
  );
}

/* ───────── ESCENARIO 3D ───────── */
const viewTabs: { id: StageView; label: string; hint: string }[] = [
  { id: "general", label: "Vista general", hint: "Arrastra para girar el recinto." },
  { id: "panelista", label: "Perspectiva del panelista", hint: "Lo que ve quien está en el escenario. Mueve el cursor para mirar." },
  { id: "publico", label: "Perspectiva del público", hint: "Lo que ve la audiencia. Mueve el cursor para mirar." },
];
function StagePlan() {
  // Fallback sin WebGL: esquema cenital
  return (
    <div className="absolute inset-0 grid place-items-center p-6" aria-hidden>
      <div className="relative h-full max-h-[420px] w-full max-w-xl border border-white/15 bg-white/[.02] p-4">
        <div className="mx-auto h-8 w-3/4 bg-white/10 text-center text-[10px] uppercase leading-8 tracking-[.2em] text-white/50">Pantalla</div>
        <div className="mx-auto mt-3 flex h-16 w-full items-center justify-around border border-white/20 bg-white/5">
          <span className="h-5 w-5 rounded-full bg-white" />{[0, 1, 2, 3, 4].map((i) => <span key={i} className="h-5 w-5 rounded-full bg-white/40" />)}
        </div>
        <div className="mt-6 grid grid-cols-10 gap-1 opacity-60">{Array.from({ length: 60 }).map((_, i) => <span key={i} className="h-3 bg-white/20" />)}</div>
        <p className="mt-4 text-center text-[10px] uppercase tracking-[.25em] text-white/40">Público</p>
      </div>
    </div>
  );
}
export function ChEscenario() {
  const [view, setView] = useState<StageView>("general");
  const v = viewTabs.find((t) => t.id === view)!;
  return (
    <Chapter id="escenario">
      <Eyebrow n="05">Producción y escenario</Eyebrow>
      <MaskTitle lines={["ASÍ IMAGINAMOS", "EL ESCENARIO."]} className={`mt-8 ${T}`} />
      <p className="mt-6 max-w-2xl text-white/70">Cinco posiciones para panelistas, una para el moderador, pantalla principal, iluminación, cámaras, acceso a escenario y backstage.</p>
      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Perspectiva del escenario">
        {viewTabs.map((t) => (
          <button key={t.id} role="tab" aria-selected={view === t.id} onClick={() => setView(t.id)} className={`border px-5 py-3 text-sm transition ${view === t.id ? "border-white bg-white/10" : "border-white/15 text-white/70 hover:border-white/40"}`}>{t.label}</button>
        ))}
      </div>
      <div className="relative mt-6 h-[46vh] min-h-[320px] w-full overflow-hidden border border-white/10 bg-[#070b17]">
        <Safe3D className="absolute inset-0" fallback={<StagePlan />}>
          {(active) => <StageScene active={active} view={view} />}
        </Safe3D>
      </div>
      <p className="mt-3 text-sm text-white/55">{v.hint}</p>
      <p className="mt-1 text-xs uppercase tracking-[.2em] text-white/35">Propuesta conceptual de producción. No representa el diseño final ni una sede confirmada.</p>
    </Chapter>
  );
}

/* ───────── HOSPITALIDAD + AGENDA DEL PANELISTA ───────── */
const kindIcon: Record<PanelistAgendaItem["kind"], React.ComponentType<{ className?: string }>> = {
  dinner: Wine, arrival: Plane, prep: Wrench, networking: Users, welcome: DoorOpen, panel: Mic, qa: MessageCircleQuestion, catering: Utensils, close: Flag,
};
export function ChHospitalidad() {
  const [sel, setSel] = useState<0 | 1 | 2>(0);
  const tabs: { id: 0 | 1 | 2; label: string }[] = [{ id: 0, label: "Toda la agenda" }, { id: 1, label: "Primera conversación" }, { id: 2, label: "Segunda conversación" }];
  return (
    <Chapter id="hospitalidad">
      <Eyebrow n="06">Hospitalidad y agenda</Eyebrow>
      <MaskTitle lines={["ACOMPAÑAMIENTO", "DESDE ANTES DEL ESCENARIO."]} className={`mt-8 ${T}`} />
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">Lo que buscamos ofrecer</p>
          <ul className="mt-4">
            {hospitality.map((h) => (
              <li key={h.label} className="border-b border-white/10 py-3">
                <span className="text-white/85">{h.label}</span>{h.note && <span className="ml-2 text-xs text-white/45">· {h.note}</span>}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs leading-relaxed text-white/50">{hospitalityDisclaimer}</p>
        </div>

        <div className="lg:col-span-7">
          <p className="eyebrow">Agenda del panelista</p>
          <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Filtrar agenda por conversación">
            {tabs.map((t) => (
              <button key={t.id} role="tab" aria-selected={sel === t.id} onClick={() => setSel(t.id)} className={`border px-4 py-2 text-xs uppercase tracking-[.15em] transition ${sel === t.id ? "border-white bg-white/10" : "border-white/15 text-white/60 hover:border-white/40"}`}>{t.label}</button>
            ))}
          </div>
          <div className="mt-6 space-y-8" role="tabpanel">
            {panelistAgenda.map((d) => {
              const items = d.items.filter((i) => sel === 0 || i.panel === 0 || i.panel === sel);
              return (
                <div key={d.day}>
                  <p className="display text-xl">{d.day} <span className="text-white/45">· {d.date}</span></p>
                  <ol className="mt-3 border-l border-white/15">
                    {items.map((it) => {
                      const Icon = kindIcon[it.kind];
                      const mine = it.panel !== 0 && sel !== 0;
                      return (
                        <li key={it.time + it.title} className="relative grid gap-1 border-b border-white/10 py-3 pl-6 sm:grid-cols-[130px_1fr] sm:gap-5">
                          <span className={`absolute -left-3 top-4 grid h-6 w-6 place-items-center rounded-full border bg-ink ${it.kind === "panel" ? "border-white text-white" : "border-white/30 text-white/55"}`}><Icon className="h-3 w-3" /></span>
                          <span className={`display text-lg ${it.kind === "panel" || mine ? "text-white" : "text-white/55"}`}>{it.time}</span>
                          <span className="text-sm text-white/85">{it.title}{it.optional && <span className="ml-2 text-xs text-white/45">(opcional para invitados)</span>}</span>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              );
            })}
          </div>
          <p className="mt-5 text-xs text-white/45">{panelistAgendaNote}</p>
        </div>
      </div>
    </Chapter>
  );
}

/* ───────── EXPERIENCIAS DE PANELISTAS ANTERIORES ───────── */
export function ChVoces() {
  const voices = pastVoices.filter((v) => v.authorized);
  const people = pastPanelists.filter((p) => p.authorized);
  const photos = gallery.filter((m) => m.src).slice(0, 6);
  return (
    <Chapter id="voces">
      <Eyebrow n="08">Experiencias de panelistas anteriores</Eyebrow>
      <MaskTitle lines={["EVIDENCIA REAL,", "NO PROMESAS."]} className={`mt-8 ${T}`} />
      <p className="mt-6 max-w-2xl text-white/70">Aquí aparecen fotografías, fragmentos, testimonios y publicaciones de quienes ya participaron, siempre con su autorización.</p>

      {(voices.length > 0 || people.length > 0) ? (
        <div className="mt-10 grid gap-px border border-white/10 bg-white/10 md:grid-cols-2">
          {[...people.map((p) => ({ name: p.name, role: p.role, company: p.company, photo: p.photo, edition: p.editions?.[0], quote: undefined as string | undefined, videoUrl: null as string | null, linkedinUrl: p.social?.linkedin ?? null, instagramUrl: p.social?.instagram ?? null })), ...voices].map((v) => (
            <article key={v.name} className="bg-ink/90 p-6">
              <div className="flex items-center gap-4">
                {v.photo ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={v.photo} alt={v.name} className="h-16 w-16 rounded-full object-cover" /> : <span className="grid h-16 w-16 place-items-center rounded-full border border-white/20 text-xl" aria-hidden>{v.name[0]}</span>}
                <div><p className="display text-lg">{v.name}</p><p className="text-xs text-white/55">{[v.role, v.company].filter(Boolean).join(" · ")}{v.edition ? ` · Edición ${v.edition}` : ""}</p></div>
              </div>
              {v.quote && <blockquote className="serif mt-4 text-white/80">“{v.quote}”</blockquote>}
              {v.videoUrl && <video className="mt-4 w-full" src={v.videoUrl} controls preload="none" />}
              <div className="mt-4 flex gap-3 text-white/60">
                {v.linkedinUrl && <a href={v.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn de ${v.name}`} className="hover:text-white"><Linkedin className="h-4 w-4" /></a>}
                {v.instagramUrl && <a href={v.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label={`Instagram de ${v.name}`} className="hover:text-white"><Instagram className="h-4 w-4" /></a>}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-10 max-w-2xl border-l-2 border-white/30 pl-4 text-sm text-white/60">Estamos reuniendo los testimonios y fragmentos de panelistas anteriores con su autorización. Mientras tanto, estas son imágenes reales de las dos primeras ediciones.</p>
      )}

      {photos.length > 0 && (
        <div className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {photos.map((m, i) => <Photo key={m.src ?? i} media={m} label={m.alt} className="aspect-[4/3]" />)}
        </div>
      )}
    </Chapter>
  );
}

/* ───────── LLAMADO A LA ACCIÓN ───────── */
export function ChCtaPanelistas() {
  const { goToId } = usePresentation();
  const [msg, setMsg] = useState<string | null>(null);
  const toForm = () => { window.dispatchEvent(new CustomEvent("ec:select-modality", { detail: "panelista" })); goToId("contacto"); };
  const share = async () => {
    const url = `${window.location.origin}/panelistas`;
    const title = `Entre Cracks 2027 · Invitación para panelistas`;
    try {
      if (navigator.share) { await navigator.share({ title, text: "Una invitación para participar como panelista en Entre Cracks 2027.", url }); return; }
    } catch { return; }
    const body = encodeURIComponent(`Te comparto esta invitación para participar como panelista en Entre Cracks 2027:\n${url}`);
    window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${body}`;
    setMsg("Se abrió tu correo con el enlace listo para enviar a tu representante.");
  };
  const mail = contact.email ? `mailto:${contact.email}?subject=${encodeURIComponent("Entre Cracks 2027 · Panelista")}` : null;
  const btn = "flex w-full items-center justify-between gap-4 border border-white/25 px-6 py-5 text-left transition hover:border-white hover:bg-white/5";
  return (
    <Chapter id="cta-panelistas" className="flex flex-col justify-center">
      <Eyebrow n="12">Para cerrar</Eyebrow>
      <MaskTitle lines={panelistCta.title} className="mt-8 text-[clamp(1.9rem,6vw,5.6rem)]" />
      <p className="display mt-6 text-[clamp(1.2rem,3vw,2.6rem)] text-white/80">{panelistCta.line}</p>
      <p className="mt-4 max-w-xl text-sm text-white/55">{panelistCta.note}</p>
      <div className="mt-10 grid max-w-3xl gap-3 sm:grid-cols-2">
        <button onClick={toForm} className={btn}><span>Conversemos sobre tu participación</span><MessageSquare className="h-4 w-4" /></button>
        {contact.schedulingUrl
          ? <a href={contact.schedulingUrl} target="_blank" rel="noopener noreferrer" className={btn}><span>Agendar una reunión</span><CalendarClock className="h-4 w-4" /></a>
          : <button onClick={toForm} className={btn} title="El enlace de agenda aún no está configurado: te llevamos al formulario."><span>Agendar una reunión</span><CalendarClock className="h-4 w-4" /></button>}
        {mail ? <a href={mail} className={btn}><span>Contactar al equipo organizador</span><Mail className="h-4 w-4" /></a> : <button onClick={() => goToId("contacto")} className={btn}><span>Contactar al equipo organizador</span><Mail className="h-4 w-4" /></button>}
        <button onClick={share} className={btn}><span>Compartir con mi representante</span><Share2 className="h-4 w-4" /></button>
      </div>
      {msg && <p role="status" className="mt-4 text-sm text-white/60">{msg}</p>}
      <p className="mt-10 text-xs text-white/40">{event.name} {event.edition.toLowerCase()} · {event.dateLabel} · {event.city} · {event.dateStatus.toLowerCase()}</p>
    </Chapter>
  );
}
