"use client";

import { Mail, MessageCircle, Instagram, Facebook, Linkedin, Globe, CalendarDays } from "lucide-react";
import { contact, event, expansion, founder } from "@/data/site";
import { Chapter, Eyebrow, MaskTitle, Reveal, Tag, useInView } from "../ui";
import ContactForm from "../ContactForm";
import { usePresentation } from "../PresentationProvider";

function TikTok({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M16.6 2h-3.2v13.2a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.1 6.1 0 1 0 5.2 6V8.6a7.8 7.8 0 0 0 4.5 1.4V6.8a4.6 4.6 0 0 1-4.5-4.8z" />
    </svg>
  );
}

function Channel({ icon: Icon, label, href, text }: { icon: React.ComponentType<{ className?: string }>; label: string; href: string | null; text: string | null }) {
  const body = (
    <span className="flex items-center gap-4 border-b border-white/10 py-3">
      <Icon className={`h-4 w-4 ${href ? "text-ember" : "text-white/30"}`} />
      <span className="eyebrow w-24">{label}</span>
      <span className={href ? "text-sm" : "text-sm text-white/30"}>{href ? text : "Por definir"}</span>
    </span>
  );
  return href ? <a href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer" className="block transition hover:translate-x-1">{body}</a> : <div>{body}</div>;
}

export default function Ch10Contacto() {
  const { goToId, chapters } = usePresentation();
  const logo = useInView<HTMLDivElement>(0.3);
  const wa = contact.whatsapp ? `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}` : null;
  return (
    <Chapter id="contacto" className="overflow-hidden">
      <Eyebrow n="10">Cierre, visión y contacto</Eyebrow>
      <MaskTitle lines={["CONSTRUYAMOS ALGO", "QUE TRASCIENDA", "EL ESCENARIO."]} className="mt-8 text-[clamp(1.56rem,5.04vw,4.8rem)]" />

      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        <Reveal className="space-y-4 lg:col-span-6">
          <p className="text-lg text-white/80">Entre Cracks busca convertirse en una plataforma de conversaciones, experiencias y conexiones que pueda crecer más allá de una sola ciudad.</p>
          <p className="text-white/60">La tercera edición representa un paso importante en esa visión.</p>
        </Reveal>
        <ul className="grid gap-px bg-white/10 sm:grid-cols-2 lg:col-span-6">
          {expansion.map((x) => (
            <li key={x.city} className={`p-5 ${x.primary ? "bg-ember/10" : "bg-navy-900"}`}>
              <p className={`display text-3xl ${x.primary ? "text-ember" : "text-white/70"}`}>{x.city}</p>
              <p className="mt-1 text-sm text-white/60">{x.state}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-24 grid gap-14 lg:grid-cols-12">
        {/* Datos */}
        <div className="lg:col-span-5">
          <p className="display text-5xl text-ember">{event.theme}.</p>
          <p className="mt-3 text-lg">{event.dateLabel}</p>
          <p className="text-white/70">{event.city}.</p>
          <div className="mt-2"><Tag tone="ember">{event.dateStatus}</Tag></div>

          <div className="mt-10">
            <p className="display text-3xl">{founder.name}</p>
            <p className="text-sm text-white/65">{founder.role}</p>
            <p className="text-sm text-white/65">{founder.role2}</p>
          </div>

          <div className="mt-8">
            <Channel icon={Mail} label="Correo" href={contact.email ? `mailto:${contact.email}` : null} text={contact.email} />
            <Channel icon={MessageCircle} label="WhatsApp" href={wa} text={contact.whatsapp} />
            <Channel icon={Instagram} label="Instagram" href={contact.instagram} text="Instagram" />
            <Channel icon={Facebook} label="Facebook" href={contact.facebook} text="Facebook" />
            <Channel icon={Linkedin} label="LinkedIn" href={contact.linkedin} text="LinkedIn" />
            <Channel icon={TikTok} label="TikTok" href={contact.tiktok} text="TikTok" />
            <Channel icon={Globe} label="Sitio web" href={contact.website} text={contact.website?.replace(/^https?:\/\//, "") ?? null} />
            <Channel icon={CalendarDays} label="Agenda" href={contact.schedulingUrl} text="Agendar una reunión" />
          </div>

          <div className="mt-8 flex h-32 w-32 items-center justify-center border border-white/15 bg-white/5 p-2" aria-label="Código QR">
            {contact.qrImage /* eslint-disable-next-line @next/next/no-img-element */ ? <img src={contact.qrImage} alt="Código QR de contacto" className="h-full w-full object-contain" /> : <span className="text-center text-[.6rem] uppercase tracking-[.2em] text-white/30">QR por definir</span>}
          </div>
        </div>

        {/* Formulario */}
        <div className="lg:col-span-7">
          <h3 className="display text-5xl">Hablemos de una alianza.</h3>
          <div className="mt-8"><ContactForm /></div>
          {chapters.some((c) => c.id === "alianzas") && <button onClick={() => { goToId("alianzas"); setTimeout(() => document.getElementById("modalidades")?.scrollIntoView({ behavior: "smooth" }), 900); }} className="mt-8 text-sm uppercase tracking-[.2em] text-white/60 underline decoration-ember underline-offset-8 hover:text-white">Conoce las modalidades de participación</button>}
        </div>
      </div>

      {/* Cierre: logotipo animado */}
      <div ref={logo.ref} className={`relative mt-32 text-center ${logo.seen ? "in-view" : ""}`} aria-label="Entre Cracks">
        <svg viewBox="0 0 1000 120" className="mx-auto w-full max-w-5xl" aria-hidden>
          <path d="M0 62 L180 62 L215 40 L262 84 L305 52 L352 62 L1000 62" fill="none" stroke="#ffffff" strokeWidth="2" pathLength={1} strokeDasharray="1" className="crack-line" />
        </svg>
        <p className="display -mt-6 text-[clamp(2.04rem,8.4vw,7.8rem)]" aria-hidden>
          {"ENTRE CRACKS".split("").map((ch, i) => <span key={i} className="logo-letter inline-block" style={{ animationDelay: `${i * 0.06}s` }}>{ch === " " ? " " : ch}</span>)}
        </p>
        <p className="serif mt-4 text-3xl text-white/70">{event.motto}</p>
        <p className="mt-16 text-[.65rem] uppercase tracking-[.25em] text-white/30">Propuesta actualizada el {event.proposalUpdated} · Elementos de planeación, no compromisos confirmados · {event.organizer}</p>
      </div>
    </Chapter>
  );
}
