"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { editionGoals, event, venues, venueFields } from "@/data/site";
import { Chapter, CountUp, Eyebrow, Lightbox, MaskTitle, Photo, Reveal, Tag } from "../ui";
import Safe3D from "../three/Safe3D";
import { usePresentation } from "../PresentationProvider";

const ScaleBlocks = dynamic(() => import("../three/ScaleBlocks"), { ssr: false });

export default function Ch04Edicion() {
  const { reduced } = usePresentation();
  const [v, setV] = useState(0);
  const venue = venues[v];
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);

  return (
    <Chapter id="tercera-edicion" className="overflow-hidden">
      <Eyebrow n="04">La tercera edición</Eyebrow>
      <div className="mt-8 grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <MaskTitle lines={["EL COSTO", "DE CRECER."]} className="text-[clamp(2.04rem,7.2vw,6.6rem)]" />
          <p className="serif mt-4 text-2xl text-ember">{event.tagline}</p>
        </div>
        <div className="space-y-4 text-white/70 lg:col-span-5">
          <Reveal><p className="text-lg text-white/85">Crecer implica mucho más que alcanzar resultados. Significa enfrentar riesgos, asumir responsabilidades, tomar decisiones difíciles y aprender a reinventarse.</p></Reveal>
          <Reveal delay={0.1}><p>Esta edición explorará aquello que pocas veces se cuenta detrás de una trayectoria exitosa.</p></Reveal>
        </div>
      </div>

      {/* Cifras + estructura 3D */}
      <div className="relative mt-16 grid gap-8 lg:grid-cols-12">
        <div className="grid grid-cols-2 gap-px bg-white/10 lg:col-span-7">
          {editionGoals.map((g, i) => (
            <div key={g.label} className={`bg-navy-900/80 p-6 sm:p-8 ${i === 0 ? "col-span-2" : ""}`}>
              <div className={`display ${i === 0 ? "text-8xl sm:text-9xl text-ember" : "text-6xl sm:text-7xl"}`}>
                <CountUp to={g.countTo ?? g.value} prefix={g.prefix} suffix={g.suffix} />
              </div>
              <p className="mt-2 text-sm text-white/65">{g.label}</p>
            </div>
          ))}
        </div>
        <div className="relative min-h-[320px] lg:col-span-5">
          <Safe3D className="absolute inset-0" fallback={<div className="placeholder-bg h-full w-full" />}>
            {(active) => <ScaleBlocks active={active} reduced={reduced} />}
          </Safe3D>
          <p className="absolute bottom-2 left-2 text-[.62rem] uppercase tracking-[.22em] text-white/45">600 accesos · dos bloques de 300</p>
        </div>
      </div>
      <p className="mt-8 text-sm text-white/55">{event.dateLabel} · {event.city} · <span className="text-ember">{event.dateStatus}</span>. Cifras de producción: objetivos de planeación, no compromisos confirmados.</p>

      <Lightbox items={venue.photos} index={photoIndex} onClose={() => setPhotoIndex(null)} onIndex={setPhotoIndex} />
      {/* Sedes en evaluación */}
      <div className="mt-24">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <h3 className="display text-4xl">Posibles sedes</h3>
          <Tag tone="violet">En evaluación · no confirmadas</Tag>
        </div>
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2" role="tablist">
          {venues.map((x, i) => (
            <button key={x.id} role="tab" aria-selected={v === i} onClick={() => { setPhotoIndex(null); setV(i); }} className={`shrink-0 rounded-full border px-5 py-2 text-xs uppercase tracking-[.18em] ${v === i ? "border-ember bg-ember text-ink" : "border-white/20 text-white/60 hover:border-white/50"}`}>{x.label}</button>
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-12" key={venue.id}>
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-2">
              {venue.photos.map((media, i) => <Photo key={media.src ?? i} media={media} label={media.alt} onOpen={() => setPhotoIndex(i)} className={i === 0 ? "col-span-2 aspect-video" : "aspect-[4/3]"} />)}
            </div>
            <p className="mt-2 text-xs text-white/50">Fotografías de referencia · Haz clic para ampliar.</p>
          </div>
          <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:col-span-6">
            {venueFields.map((f) => {
              const val = venue[f.key] as string | null;
              return (
                <div key={f.key} className="border-b border-white/10 pb-3">
                  <dt className="eyebrow">{f.label}</dt>
                  <dd className={val ? "mt-1" : "mt-1 text-white/30"}>{val ?? "Por definir"}</dd>
                </div>
              );
            })}
          </dl>
        </div>
        <p className="mt-5 text-xs text-white/50">Información preliminar: aforos, disponibilidad, fotografías y condiciones sujetos a validación con cada recinto. Ninguna sede está confirmada.</p>
        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-10">
          <p className="eyebrow text-ember">Propuesta de colaboración</p>
          <h3 className="display mt-3 text-4xl">Más que una sede. Un aliado estratégico.</h3>
          <p className="mt-4 max-w-3xl text-white/70">Buscamos construir una experiencia empresarial junto a un recinto que comparta nuestra visión de conectar líderes, empresas y nuevas generaciones.</p>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div><h4 className="text-lg font-semibold">Entre Cracks ofrece</h4><ul className="mt-3 list-disc space-y-2 pl-5 text-white/70"><li>Reconocimiento como sede oficial, sujeto a acuerdo.</li><li>Visibilidad de marca y difusión conjunta.</li><li>Vinculación con asistentes, empresas y panelistas.</li><li>Presencia audiovisual y oportunidades de activación.</li></ul></div>
            <div><h4 className="text-lg font-semibold">Buscamos del recinto</h4><ul className="mt-3 list-disc space-y-2 pl-5 text-white/70"><li>Infraestructura y facilidades de montaje.</li><li>Colaboración comercial y condiciones preferenciales.</li><li>Apoyo en difusión, catering y atención a invitados.</li><li>Flexibilidad para proveedores y experiencias de marca.</li></ul></div>
          </div>
          <a href="#contacto" className="mt-8 inline-block rounded-full bg-ember px-6 py-3 text-sm font-semibold text-ink">Explorar una alianza</a>
          <p className="mt-4 text-xs text-white/50">Propuesta sujeta a negociación y acuerdo entre ambas partes.</p>
        </div>
      </div>
    </Chapter>
  );
}
