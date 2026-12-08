"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import {
  fundingDestinations, inKindItems, commercialBenefits, institutionalTargets, institutionalModes,
  collabOptions, prospectExamplesNote, type CollabId,
} from "@/data/site";
import { Chapter, Eyebrow, MaskTitle, Reveal, Tag } from "../ui";
import { usePresentation } from "../PresentationProvider";

export default function Ch09Alianzas() {
  const { goToId } = usePresentation();
  const [comp, setComp] = useState<string | null>(null);
  const [collab, setCollab] = useState<CollabId | null>(null);

  const groups = useMemo(() => {
    const m = new Map<string, typeof fundingDestinations>();
    fundingDestinations.forEach((d) => m.set(d.component, [...(m.get(d.component) ?? []), d]));
    return Array.from(m.entries());
  }, []);
  const sel = collabOptions.find((c) => c.id === collab);

  const requestMeeting = () => {
    window.dispatchEvent(new CustomEvent("ec:select-modality", { detail: collab }));
    goToId("contacto");
  };

  return (
    <Chapter id="alianzas">
      <Eyebrow n="09">Patrocinios y alianzas estratégicas</Eyebrow>
      <MaskTitle lines={["NO BUSCAMOS SOLO", "LOGOTIPOS. BUSCAMOS", "SOCIOS ESTRATÉGICOS."]} className="mt-8 text-[clamp(1.56rem,4.8vw,4.56rem)]" />
      <Reveal className="mt-8 max-w-2xl"><p className="text-lg text-white/80">Las marcas pueden formar parte de una experiencia diseñada para generar posicionamiento, relaciones comerciales y oportunidades de conexión.</p></Reveal>

      {/* Patrocinio económico */}
      <div className="mt-24">
        <h3 className="display text-5xl">Patrocinio económico</h3>
        <p className="mt-3 max-w-2xl text-white/65">Los recursos permiten financiar componentes esenciales de producción. Explora en qué se convierte una aportación:</p>
        <div className="mt-8 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map(([name, items]) => {
            const on = comp === name; const dim = comp && !on;
            return (
              <button key={name} onClick={() => setComp(on ? null : name)} aria-pressed={on} className={`p-6 text-left transition ${on ? "bg-ember/15 ring-1 ring-inset ring-ember" : "bg-navy-900 hover:bg-navy-800"} ${dim ? "opacity-40" : ""}`}>
                <span className="eyebrow">Componente del evento</span>
                <span className="display mt-2 block text-3xl">{name}</span>
                <ul className="mt-4 space-y-1 text-sm text-white/65">
                  {items.map((d) => <li key={d.id} className="flex gap-2"><Check className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${on ? "text-ember" : "text-white/30"}`} />{d.label}</li>)}
                </ul>
              </button>
            );
          })}
        </div>
        <p className="mt-4 max-w-3xl text-xs text-white/40">Visualización ilustrativa. No representa porcentajes de distribución presupuestal; el destino de cada aportación se define en un acuerdo específico con cada aliado.</p>
      </div>

      {/* En especie */}
      <div className="mt-24 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h3 className="display text-5xl">Patrocinio en especie</h3>
          <p className="mt-3 text-white/65">Las contraprestaciones se definen según el valor real de la aportación y los objetivos de cada aliado.</p>
        </div>
        <ul className="flex flex-wrap content-start gap-2 lg:col-span-7">
          {inKindItems.map((i) => <li key={i} className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/75 transition hover:border-ember hover:text-white">{i}</li>)}
        </ul>
      </div>

      {/* Beneficios */}
      <div className="mt-24">
        <h3 className="display text-5xl">Beneficios comerciales</h3>
        <p className="mt-3 text-white/55">Según la modalidad contratada.</p>
        <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {commercialBenefits.map((b, i) => <li key={b} className="flex gap-4 border-b border-white/10 py-3 text-sm"><span className="text-ember">{String(i + 1).padStart(2, "0")}</span>{b}</li>)}
        </ul>
        <p className="mt-4 text-xs text-white/40">No se garantizan ventas, prospectos, alcance ni retorno de inversión.</p>
      </div>

      {/* Instituciones */}
      <div className="mt-24 border border-white/10 p-6 sm:p-10">
        <Tag tone="violet">Alianzas institucionales</Tag>
        <h3 className="display mt-4 text-5xl">Cámaras de comercio y organismos empresariales</h3>
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <div><p className="eyebrow mb-3">Buscamos colaborar con</p><ul className="flex flex-wrap gap-2">{institutionalTargets.map((t) => <li key={t} className="rounded-full border border-white/15 px-3 py-1 text-sm text-white/75">{t}</li>)}</ul></div>
          <div><p className="eyebrow mb-3">Posibles modalidades</p><ul className="flex flex-wrap gap-2">{institutionalModes.map((t) => <li key={t} className="rounded-full border border-ember/40 px-3 py-1 text-sm text-ember">{t}</li>)}</ul></div>
        </div>
        <p className="mt-6 text-xs text-white/40">{prospectExamplesNote}</p>
      </div>

      {/* Selector */}
      <div className="mt-24" id="modalidades">
        <h3 className="display text-5xl">¿Cómo te gustaría colaborar?</h3>
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <ul className="grid gap-2 lg:col-span-5" role="radiogroup" aria-label="Modalidad de colaboración">
            {collabOptions.map((c) => (
              <li key={c.id}>
                <button role="radio" aria-checked={collab === c.id} onClick={() => setCollab(c.id)} className={`flex w-full items-center justify-between gap-4 border px-5 py-4 text-left transition ${collab === c.id ? "border-ember bg-ember/10" : "border-white/15 hover:border-white/40"}`}>
                  <span>{c.label}</span><ArrowRight className={`h-4 w-4 shrink-0 transition ${collab === c.id ? "translate-x-1 text-ember" : "text-white/30"}`} />
                </button>
              </li>
            ))}
          </ul>
          <div className="min-h-[18rem] border border-white/10 bg-navy-900/70 p-6 sm:p-8 lg:col-span-7" aria-live="polite">
            {sel ? (
              <>
                <p className="eyebrow text-ember">Modalidad</p>
                <p className="display mt-2 text-4xl">{sel.label}</p>
                <p className="mt-3 text-white/70">{sel.summary}</p>
                <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  {sel.benefits.map((b) => <li key={b} className="flex gap-2 text-sm text-white/80"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember" />{b}</li>)}
                </ul>
                <button onClick={requestMeeting} className="mt-8 inline-flex items-center gap-3 bg-ember px-6 py-3 text-xs font-semibold uppercase tracking-[.2em] text-ink transition hover:bg-ember-soft">Solicitar una reunión <ArrowRight className="h-4 w-4" /></button>
              </>
            ) : <p className="text-white/40">Elige una modalidad para ver sus beneficios.</p>}
          </div>
        </div>
        <p className="mt-4 text-xs text-white/40">Los paquetes y condiciones comerciales se comparten en una propuesta privada tras una primera reunión.</p>
      </div>
    </Chapter>
  );
}
