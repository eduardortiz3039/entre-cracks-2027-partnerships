"use client";

import { useEffect, useState } from "react";
import { collabOptions, contact } from "@/data/site";

type State = "idle" | "sending" | "sent" | "unavailable" | "error";

export default function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [msg, setMsg] = useState("");
  const [modality, setModality] = useState("");

  useEffect(() => {
    const h = (e: Event) => setModality(((e as CustomEvent).detail as string) || "");
    window.addEventListener("ec:select-modality", h);
    return () => window.removeEventListener("ec:select-modality", h);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const body = Object.fromEntries(fd.entries());
    setState("sending"); setMsg("");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      if (r.status === 503) { setState("unavailable"); return; }
      if (!r.ok) { const j = await r.json().catch(() => ({})); setMsg(j.message || "Revisa los campos e inténtalo de nuevo."); setState("error"); return; }
      setState("sent");
      (e.target as HTMLFormElement).reset(); setModality("");
    } catch { setMsg("No pudimos conectar. Inténtalo de nuevo."); setState("error"); }
  }

  const field = "w-full border-b border-white/25 bg-transparent py-3 text-base outline-none transition placeholder:text-white/30 focus:border-ember";
  const label = "eyebrow mb-1 block";

  if (state === "sent") {
    return <div role="status" className="border border-ember/50 p-8"><p className="display text-4xl">Mensaje recibido.</p><p className="mt-3 text-white/70">Gracias. Nos pondremos en contacto contigo.</p></div>;
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2" noValidate={false}>
      <div><label className={label} htmlFor="f-nombre">Nombre</label><input id="f-nombre" name="nombre" required autoComplete="name" className={field} /></div>
      <div><label className={label} htmlFor="f-empresa">Empresa u organización</label><input id="f-empresa" name="empresa" required autoComplete="organization" className={field} /></div>
      <div><label className={label} htmlFor="f-cargo">Cargo</label><input id="f-cargo" name="cargo" autoComplete="organization-title" className={field} /></div>
      <div><label className={label} htmlFor="f-correo">Correo electrónico</label><input id="f-correo" name="correo" type="email" required autoComplete="email" className={field} /></div>
      <div className="sm:col-span-2">
        <label className={label} htmlFor="f-modalidad">Modalidad de interés</label>
        <select id="f-modalidad" name="modalidad" required value={modality} onChange={(e) => setModality(e.target.value)} className={`${field} bg-ink`}>
          <option value="" disabled>Selecciona una opción</option>
          {collabOptions.map((c) => <option key={c.id} value={c.label}>{c.label.replace(/^Quiero |^Represento |^Me interesa /, (m) => m)}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2"><label className={label} htmlFor="f-mensaje">Mensaje</label><textarea id="f-mensaje" name="mensaje" rows={3} className={field} /></div>
      {/* honeypot anti-spam */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <label className="flex items-start gap-3 text-sm text-white/65 sm:col-span-2">
        <input type="checkbox" name="consentimiento" required className="mt-1 h-4 w-4 accent-[#ffffff]" />
        <span>Acepto el tratamiento de mis datos personales para que Entre Cracks / Demon Trail me contacte sobre esta propuesta, conforme al aviso de privacidad correspondiente.</span>
      </label>
      <div className="sm:col-span-2">
        <button disabled={state === "sending"} className="bg-ember px-8 py-4 text-xs font-semibold uppercase tracking-[.22em] text-ink transition hover:bg-ember-soft disabled:opacity-50">
          {state === "sending" ? "Enviando…" : "Hablemos de una alianza"}
        </button>
        <div aria-live="polite" className="mt-4 text-sm">
          {state === "unavailable" && (
            <p className="border border-white/20 p-4 text-white/75">El formulario aún no está conectado a un servicio de envío, así que <b>tu mensaje no se envió</b>.{" "}
              {contact.email ? <>Escríbenos a <a className="text-ember underline" href={`mailto:${contact.email}`}>{contact.email}</a>.</> : "Los datos de contacto directo estarán disponibles próximamente."}</p>
          )}
          {state === "error" && <p className="text-red-300">{msg}</p>}
        </div>
      </div>
    </form>
  );
}
