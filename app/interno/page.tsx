import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { internalEnabled, isAuthorized } from "@/lib/auth";
import * as d from "@/lib/internal-data";

export const dynamic = "force-dynamic";
export const metadata = { title: "Interno · Entre Cracks", robots: { index: false, follow: false } };

const fmt = (n: number | null) => (n == null ? "— por definir" : new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(n));

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-white/10 py-10">
      <h2 className="mb-5 font-display text-3xl uppercase tracking-wide text-ember">{title}</h2>
      {children}
    </section>
  );
}
const Empty = ({ what }: { what: string }) => <p className="text-sm text-white/40">Sin datos en <code>{what}</code>.</p>;

export default function Interno() {
  // Defensa en profundidad: el middleware ya validó, aquí se vuelve a validar.
  if (!internalEnabled()) notFound();
  if (!isAuthorized(headers().get("authorization"))) notFound();

  return (
    <main className="mx-auto max-w-6xl px-6 py-14 text-bone">
      <p className="text-xs uppercase tracking-[0.3em] text-white/40">Confidencial · uso del equipo organizador</p>
      <h1 className="mt-2 font-display text-6xl uppercase">Entre Cracks 2027 · Interno</h1>

      <Block title="Presupuesto">
        {d.budget.lines.length ? (
          <table className="w-full text-sm"><tbody>
            {d.budget.lines.map((l) => (<tr key={l.concept} className="border-b border-white/10"><td className="py-2">{l.concept}</td><td className="py-2 text-right">{fmt(l.amount)}</td></tr>))}
          </tbody></table>
        ) : <Empty what="budget.lines" />}
        <p className="mt-4 text-sm">Total proyectado: {fmt(d.budget.totalProjected)}</p>
      </Block>

      <Block title="Ingresos y punto de equilibrio">
        <ul className="grid gap-2 text-sm sm:grid-cols-2">
          <li>Boletos etapa 1: {fmt(d.ticketPrices.stage1)} × {d.revenueProjection.tickets.quantityPerStage}</li>
          <li>Boletos etapa 2: {fmt(d.ticketPrices.stage2)} × {d.revenueProjection.tickets.quantityPerStage}</li>
          <li>Patrocinios: {fmt(d.revenueProjection.sponsorships)}</li>
          <li>Stands: {fmt(d.revenueProjection.stands)}</li>
          <li>Otros: {fmt(d.revenueProjection.other)}</li>
          <li>Punto de equilibrio: {fmt(d.revenueProjection.breakEven)}</li>
        </ul>
      </Block>

      <Block title="Tarifas y paquetes">
        {d.standRates.length ? d.standRates.map((s) => <p key={s.type}>{s.type}: {fmt(s.price)}</p>) : <Empty what="standRates" />}
        <div className="mt-4">{d.sponsorshipPackages.length ? d.sponsorshipPackages.map((p) => (
          <div key={p.name} className="mb-3"><b>{p.name}</b> · {fmt(p.price)}<ul className="list-disc pl-5 text-sm text-white/70">{p.benefits.map((b) => <li key={b}>{b}</li>)}</ul></div>
        )) : <Empty what="sponsorshipPackages" />}</div>
      </Block>

      <Block title="Prospectos de panelistas">
        {d.panelistProspects.length ? d.panelistProspects.map((p) => <p key={p.name}>{p.name} · {p.industry} · {p.stage} · {fmt(p.fee)} · {p.owner ?? "sin responsable"}</p>) : <Empty what="panelistProspects" />}
      </Block>
      <Block title="Prospectos comerciales">
        {d.commercialProspects.length ? d.commercialProspects.map((p) => <p key={p.organization}>{p.organization} · {p.type} · {p.stage} · {p.owner ?? "sin responsable"}</p>) : <Empty what="commercialProspects" />}
      </Block>
      <Block title="Comparativa de sedes">
        <div className="grid gap-4 sm:grid-cols-2">{d.venueComparison.map((v) => (
          <div key={v.venue} className="border border-white/10 p-4"><b>{v.venue}</b><p className="text-sm text-white/60">Negociación: {v.negotiation ?? "—"} · Costo: {fmt(v.cost)}</p></div>
        ))}</div>
      </Block>

      <Block title="Calendario de planeación">
        <div className="grid gap-6 md:grid-cols-2">{d.planningCalendar.map((m) => (
          <div key={m.month}><h3 className="mb-2 text-sm uppercase tracking-widest text-white/50">{m.month}</h3>
            <ul className="space-y-1 text-sm">{m.items.map((i) => <li key={i.task} className="flex justify-between gap-4 border-b border-white/5 py-1"><span>{i.task}</span><span className="text-white/40">{i.status} · {i.owner ?? "sin responsable"}</span></li>)}</ul></div>
        ))}</div>
      </Block>

      <Block title="Producción día del evento">
        <ul className="text-sm">{d.productionRundown.map((r) => <li key={r.time} className="flex gap-4 border-b border-white/5 py-1"><span className="w-28 text-ember">{r.time}</span>{r.task}</li>)}</ul>
      </Block>

      <Block title="Riesgos y tareas pendientes">
        {d.risks.length ? d.risks.map((r) => <p key={r.risk}>{r.risk} · {r.impact} · {r.mitigation}</p>) : <Empty what="risks" />}
        <div className="mt-4">{d.pendingTasks.length ? d.pendingTasks.map((t) => <p key={t.task}>{t.task} · {t.owner ?? "—"} · {t.due ?? "—"} · {t.status}</p>) : <Empty what="pendingTasks" />}</div>
      </Block>
    </main>
  );
}
