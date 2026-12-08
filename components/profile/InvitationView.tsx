"use client";

import { useEffect, useState } from "react";
import { CalendarClock, Mail, MessageCircle, Share2, Mic } from "lucide-react";
import { contact, event, founder } from "@/data/site";
import { participationFormat, panelistAgenda, panelistAgendaNote } from "@/data/panelist-program";
import { MaskTitle, Reveal } from "../ui";
import type { Invitation } from "@/lib/invitations";

type Inv = Omit<Invitation, "tokenHash">;

export default function InvitationView({ inv }: { inv: Inv }) {
  const [msg, setMsg] = useState<string | null>(null);
  const [canShare, setCanShare] = useState(false);
  useEffect(() => { setCanShare(typeof navigator !== "undefined" && "share" in navigator); }, []);
  const first = inv.name.split(" ")[0];
  const sched = inv.schedulingUrl ?? contact.schedulingUrl;
  const email = inv.contactEmail ?? contact.email;
  const wa = (inv.whatsapp ?? contact.whatsapp)?.replace(/\D/g, "");
  const panel = inv.proposal.panel;
  const showPhoto = inv.photoAuthorized === true && !!inv.photo;

  const viaRep = () => {
    const subject = encodeURIComponent(`Entre Cracks 2027 · Invitación para ${inv.name}`);
    const body = encodeURIComponent(`Hola${inv.representative ? ` ${inv.representative.name}` : ""},\n\nTe comparto la invitación para participar como panelista en Entre Cracks 2027:\n${window.location.href}\n`);
    window.location.href = `mailto:${inv.representative?.email ?? ""}?subject=${subject}&body=${body}`;
    setMsg(inv.representative ? `Se abrió tu correo dirigido a ${inv.representative.name}.` : "Se abrió tu correo para que elijas a quién enviarla.");
  };
  const share = async () => { try { await navigator.share?.({ title: `Entre Cracks 2027 · ${inv.name}`, url: window.location.href }); } catch { /* cancelado */ } };
  const btn = "flex w-full items-center justify-between gap-4 border border-white/25 px-6 py-5 text-left transition hover:border-white hover:bg-white/5";

  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-10 sm:py-24">
      <p className="display text-sm tracking-[.14em]">Entre Cracks</p>
      <p className="eyebrow mt-3">Invitación personal · {event.edition} · {event.theme}</p>

      <div className="mt-16 grid items-end gap-8 sm:grid-cols-[auto_1fr]">
        {showPhoto && /* eslint-disable-next-line @next/next/no-img-element */ <img src={inv.photo!} alt={inv.name} className="h-40 w-40 rounded-full object-cover sm:h-52 sm:w-52" />}
        <div>
          <MaskTitle as="h1" lines={[first.toUpperCase() + ","]} className="text-[clamp(2.4rem,9vw,7rem)]" />
          <p className="display mt-3 text-[clamp(1rem,2.4vw,2rem)] text-white/80">Nos gustaría conocer tu historia.</p>
        </div>
      </div>

      <section className="mt-16 grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow">Mensaje de {founder.name}</p>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-white/85">
            {inv.founderMessage.split(/\n\n+/).map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <p className="mt-6 text-sm text-white/55">{founder.role}</p>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5">
          <p className="eyebrow">Tu trayectoria</p>
          <p className="mt-4 text-white/75">{inv.trajectory}</p>
        </Reveal>
      </section>

      {inv.reasons.length > 0 && (
        <section className="mt-14">
          <p className="eyebrow">Por qué nos interesa tu participación</p>
          <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
            {inv.reasons.map((r) => <li key={r} className="border-b border-white/10 py-3 text-white/80">{r}</li>)}
          </ul>
        </section>
      )}

      <section className="mt-14 border border-white/20 p-8">
        <p className="flex items-center gap-2 text-[.7rem] uppercase tracking-[.3em]"><Mic className="h-3.5 w-3.5" aria-hidden /> Conversación propuesta · {panel === 1 ? "Primera" : "Segunda"} conversación</p>
        <h2 className="display mt-4 text-2xl sm:text-4xl">{inv.proposal.title}</h2>
        {(inv.proposal.topics.length > 0 || (inv.relatedTopics?.length ?? 0) > 0) && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {[...inv.proposal.topics, ...(inv.relatedTopics ?? [])].map((t) => <li key={t} className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/75">{t}</li>)}
          </ul>
        )}
      </section>

      <section className="mt-14 grid gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Fecha y lugar</p>
          <p className="display mt-3 text-2xl">{event.dateLabel}</p>
          <p className="text-white/70">{event.city}, {event.country}</p>
          <p className="mt-1 text-xs uppercase tracking-[.2em] text-white/40">{event.dateStatus}</p>
          <p className="eyebrow mt-8">Formato</p>
          <p className="mt-3 text-white/75">{participationFormat.lead}</p>
          <p className="mt-3 text-white/75">{participationFormat.noNeed}</p>
        </div>
        <div>
          <p className="eyebrow">Agenda preliminar</p>
          {panelistAgenda.map((d) => (
            <div key={d.day} className="mt-4">
              <p className="display text-lg">{d.day} <span className="text-white/45">· {d.date}</span></p>
              <ul className="mt-2">
                {d.items.filter((i) => i.panel === 0 || i.panel === panel).map((i) => (
                  <li key={i.time + i.title} className="grid grid-cols-[110px_1fr] gap-3 border-b border-white/10 py-2 text-sm"><span className={i.panel === panel ? "text-white" : "text-white/50"}>{i.time}</span><span className="text-white/80">{i.title}</span></li>
                ))}
              </ul>
            </div>
          ))}
          <p className="mt-4 text-xs text-white/45">{panelistAgendaNote}</p>
        </div>
      </section>

      <section className="mt-16">
        <p className="display text-[clamp(1.3rem,3.4vw,2.8rem)]">Hay historias que merecen ser escuchadas.</p>
        <div className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-2">
          {sched ? <a href={sched} target="_blank" rel="noopener noreferrer" className={btn}><span>Agendar una reunión</span><CalendarClock className="h-4 w-4" /></a>
            : <div className={`${btn} cursor-default opacity-50`}><span>Agendar una reunión · enlace por definir</span><CalendarClock className="h-4 w-4" /></div>}
          {email ? <a href={`mailto:${email}?subject=${encodeURIComponent(`Entre Cracks 2027 · ${inv.name}`)}`} className={btn}><span>Escribir al equipo organizador</span><Mail className="h-4 w-4" /></a> : null}
          {wa ? <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className={btn}><span>WhatsApp directo</span><MessageCircle className="h-4 w-4" /></a> : null}
          <button onClick={viaRep} className={btn}><span>Contactar mediante mi representante</span><Share2 className="h-4 w-4" /></button>
        </div>
        {canShare && <button onClick={share} className="mt-4 text-xs uppercase tracking-[.2em] text-white/50 underline underline-offset-4 hover:text-white">Compartir esta invitación</button>}
        {msg && <p role="status" className="mt-4 text-sm text-white/60">{msg}</p>}
        <p className="mt-10 text-xs text-white/40">Esta invitación es personal y privada. Honorarios, viáticos y condiciones se conversan de forma individual; nada aquí constituye un compromiso hasta que exista un acuerdo.</p>
      </section>
    </main>
  );
}
