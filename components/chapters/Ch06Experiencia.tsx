"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { experienceAreas, zones } from "@/data/site";
import { Chapter, Eyebrow, MaskTitle, Tag } from "../ui";
import Safe3D from "../three/Safe3D";

const VenueScene = dynamic(() => import("../three/VenueScene"), { ssr: false });

export default function Ch06Experiencia() {
  const [area, setArea] = useState(0);
  const [zone, setZone] = useState<string | null>(null);
  const a = experienceAreas[area] as (typeof experienceAreas)[number] & { items?: string[]; can?: string[] };
  const z = zones.find((x) => x.id === zone);

  return (
    <Chapter id="experiencia">
      <Eyebrow n="06">La experiencia Entre Cracks</Eyebrow>
      <MaskTitle lines={["LO QUE SUCEDE FUERA", "DEL ESCENARIO", "TAMBIÉN IMPORTA."]} className="mt-8 text-[clamp(1.56rem,5.04vw,4.8rem)]" />
      <p className="mt-8 max-w-2xl text-lg text-white/75">El evento no se limita a las conversaciones principales. Funciona como un punto de encuentro entre personas, empresas, comunidades y nuevas oportunidades.</p>

      {/* Cinco áreas */}
      <div className="mt-16 grid gap-10 lg:grid-cols-12">
        <ol className="lg:col-span-5" role="tablist" aria-label="Áreas de la experiencia">
          {experienceAreas.map((x, i) => (
            <li key={x.n} className="border-b border-white/10">
              <button role="tab" aria-selected={area === i} onClick={() => setArea(i)} className="group flex w-full items-baseline gap-5 py-5 text-left">
                <span className={`text-xs ${area === i ? "text-ember" : "text-white/35"}`}>{x.n}</span>
                <span className={`display text-3xl transition sm:text-4xl ${area === i ? "translate-x-2 text-white" : "text-white/40 group-hover:text-white/70"}`}>{x.title}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="lg:col-span-7" key={area} role="tabpanel">
          <p className="text-xl leading-relaxed text-white/85">{a.body}</p>
          {a.items && (
            <ul className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {a.items.map((i) => <li key={i} className="border-b border-white/10 py-2 text-sm text-white/65">{i}</li>)}
            </ul>
          )}
          {a.can && (
            <div className="mt-8">
              <p className="eyebrow mb-3">Los negocios podrán</p>
              <ul className="flex flex-wrap gap-2">{a.can.map((c) => <li key={c} className="rounded-full border border-ember/40 px-3 py-1 text-xs text-ember">{c}</li>)}</ul>
            </div>
          )}
          {area === 3 && <p className="mt-6 text-sm text-white/45">Abierto a alianzas con restaurantes, cafeterías, hoteles y empresas gastronómicas. No se muestra menú definitivo hasta contar con proveedor confirmado.</p>}
          {area === 4 && <p className="mt-6 text-sm text-white/45">Premios proporcionados por marcas aliadas, sujetos a confirmación.</p>}
        </div>
      </div>

      {/* Visualización 3D */}
      <div className="mt-28">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <h3 className="display text-4xl">Visualización del evento</h3>
          <Tag tone="violet">Conceptual · no es el plano de una sede</Tag>
        </div>
        <div className="grid gap-px bg-white/10 lg:grid-cols-12">
          <div className="relative h-[420px] bg-navy-900 sm:h-[540px] lg:col-span-8">
            <Safe3D className="absolute inset-0" fallback={<div className="placeholder-bg grid h-full place-items-center text-sm text-white/40">Vista 3D no disponible en este dispositivo</div>}>
              {(active) => <VenueScene active={active} selected={zone} onSelect={setZone} />}
            </Safe3D>
            <p className="pointer-events-none absolute bottom-3 left-4 text-[.62rem] uppercase tracking-[.22em] text-white/40">Arrastra para rotar · rueda/pellizco para acercar · toca una zona</p>
          </div>
          <aside className="bg-navy-900 p-6 lg:col-span-4" aria-live="polite">
            {z ? (
              <>
                <p className="eyebrow text-ember">Zona</p>
                <h4 className="display mt-2 text-4xl">{z.title}</h4>
                <p className="mt-4 text-white/75">{z.description}</p>
              </>
            ) : <p className="text-white/45">Selecciona una zona del modelo —o de la lista— para ver su función.</p>}
            <ul className="mt-6 flex flex-wrap gap-2">
              {zones.map((x) => (
                <li key={x.id}><button onClick={() => setZone(x.id)} aria-pressed={zone === x.id} className={`rounded-full border px-3 py-1 text-[.65rem] uppercase tracking-[.16em] ${zone === x.id ? "border-ember bg-ember text-ink" : "border-white/20 text-white/60 hover:border-white/50"}`}>{x.short}</button></li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </Chapter>
  );
}
