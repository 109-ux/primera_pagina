import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import {
  Scale, ArrowLeft, MessageCircle, Info, Wrench, Calculator,
  Gavel, HeartHandshake, Landmark, ClipboardCheck, Clock, ShieldCheck, ChevronRight, AlertCircle,
} from "lucide-react";
import { AIChat } from "@/components/AIChat";
import {
  calcDespidoInjustificado, calcPensionAlimenticia, calcISRMensual,
  DIAG_DESPIDO, PLAZOS, fmtMXN, UMA_DIARIA,
} from "@/lib/legal-tools";

const WA = `https://wa.me/523300000000?text=Hola,%20usé%20las%20herramientas%20y%20necesito%20consulta`;

export const Route = createFileRoute("/herramientas")({
  head: () => ({
    meta: [
      { title: "Herramientas Legales Gratuitas | Espaza & Monteón Abogados" },
      { name: "description", content: "Diagnósticos, calculadoras y guías de plazos legales en materia laboral, fiscal y penal. Sin registro, actualizadas 2025." },
      { property: "og:title", content: "Herramientas Legales — Espaza & Monteón" },
      { property: "og:description", content: "Diagnóstico de despido, pensión alimenticia, ISR, plazos legales y más." },
    ],
  }),
  component: HerramientasPage,
});

type ToolId = "diag" | "despido" | "pension" | "isr" | "plazos" | "riesgo";

const TOOLS: { id: ToolId; icon: typeof Wrench; label: string; blurb: string }[] = [
  { id: "diag",    icon: ClipboardCheck, label: "Diagnóstico Despido", blurb: "¿Tienes caso? Test rápido." },
  { id: "despido", icon: Gavel,          label: "Indemnización",       blurb: "3 meses + 20 días + prima + caídos." },
  { id: "pension", icon: HeartHandshake, label: "Pensión Alimenticia", blurb: "Porcentaje sugerido por acreedor." },
  { id: "isr",     icon: Landmark,       label: "ISR Mensual",         blurb: "Tarifa Art. 96 LISR 2025." },
  { id: "plazos",  icon: Clock,          label: "Plazos Legales",      blurb: "Prescripción y recursos." },
  { id: "riesgo",  icon: ShieldCheck,    label: "Riesgo Fiscal SAT",   blurb: "Autoevaluación 69-B." },
];

function HerramientasPage() {
  const [active, setActive] = useState<ToolId>("diag");
  return (
    <div className="min-h-dvh text-foreground">
      <a href="#tool-main" className="skip-link">Saltar al contenido</a>
      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-grid" />
        <div className="ambient-scan" />
      </div>

      <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/70 border-b border-border">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group min-w-0" aria-label="Ir al inicio">
            <ArrowLeft className="size-4 text-muted-foreground group-hover:text-gold transition-colors shrink-0" />
            <div className="flex size-9 sm:size-10 items-center justify-center rounded-full bg-gradient-gold shrink-0">
              <Scale className="size-4 sm:size-5 text-black" aria-hidden="true" />
            </div>
            <div className="leading-tight hidden sm:block min-w-0">
              <div className="font-display text-lg truncate">Espaza & Monteón</div>
              <div className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase">Herramientas</div>
            </div>
          </Link>
          <a
            href={WA} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-gold text-black px-3 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold hover:scale-105 transition-transform shrink-0"
            aria-label="Consulta gratis por WhatsApp"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Consulta gratis</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>
        </div>
      </header>

      <section className="relative pt-12 sm:pt-20 pb-8 sm:pb-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-border glass-panel px-4 py-1.5 text-xs tracking-widest uppercase text-gold mb-6">
            <Wrench className="size-3.5" aria-hidden="true" /> Suite de herramientas · 2025
          </div>
          <h1 className="font-display text-3xl sm:text-5xl md:text-6xl leading-[0.95] mb-4">
            Aclara tu caso <span className="text-gradient-gold-animated">en minutos</span>
          </h1>
          <p className="mx-auto max-w-2xl text-sm sm:text-base text-muted-foreground px-2">
            Seis módulos gratuitos: diagnóstico, cálculos e información legal actualizada.
            Confidencial. Sin registro.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3 flex-wrap">
            <Link to="/calculadoras" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm hover:border-gold hover:text-gold transition-colors">
              <Calculator className="size-4" aria-hidden="true" /> Calculadoras LFT
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid lg:grid-cols-[260px_1fr] gap-6 pb-16 lg:pb-24">
        {/* Sidebar / horizontal tabs */}
        <aside aria-label="Selector de herramienta">
          <div role="tablist" aria-orientation="vertical" className="lg:sticky lg:top-24 flex lg:flex-col gap-2 overflow-x-auto scrollbar-none -mx-4 px-4 lg:mx-0 lg:px-0 pb-2 lg:pb-0">
            {TOOLS.map(t => {
              const on = active === t.id;
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={on}
                  aria-controls={`panel-${t.id}`}
                  id={`tab-${t.id}`}
                  onClick={() => setActive(t.id)}
                  className={
                    "flex items-center gap-3 rounded-xl px-4 py-3 text-left transition-all whitespace-nowrap lg:whitespace-normal min-h-11 " +
                    (on ? "glass-panel border-gold/50 shadow-gold" : "border border-border hover:border-gold/40 hover:bg-card/40")
                  }
                >
                  <t.icon className={"size-5 shrink-0 " + (on ? "text-gold" : "text-muted-foreground")} aria-hidden="true" />
                  <div className="min-w-0">
                    <div className={"text-sm font-semibold " + (on ? "text-foreground" : "text-muted-foreground")}>{t.label}</div>
                    <div className="text-[11px] text-muted-foreground hidden lg:block">{t.blurb}</div>
                  </div>
                  <ChevronRight className={"size-4 ml-auto shrink-0 hidden lg:block transition-transform " + (on ? "text-gold translate-x-0.5" : "text-muted-foreground/50")} aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </aside>

        <main id="tool-main" role="tabpanel" aria-labelledby={`tab-${active}`} className="min-w-0">
          <div key={active} className="animate-fade-up">
            {active === "diag" && <DiagDespido />}
            {active === "despido" && <DespidoCalc />}
            {active === "pension" && <PensionCalc />}
            {active === "isr" && <ISRCalc />}
            {active === "plazos" && <PlazosTable />}
            {active === "riesgo" && <RiesgoFiscal />}
          </div>
        </main>
      </div>

      <section className="py-16 sm:py-20 border-t border-border bg-card/20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-2xl sm:text-4xl mb-4">
            ¿Tu caso es real? <span className="text-gradient-gold">Actúa hoy.</span>
          </h2>
          <p className="text-muted-foreground mb-8 text-sm sm:text-base">
            Estas herramientas son informativas. Un abogado revisará tu expediente sin costo y te dará estrategia concreta.
          </p>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-gold text-black px-6 sm:px-8 py-3 sm:py-4 font-semibold shadow-gold hover:scale-105 transition-transform min-h-11">
            <MessageCircle className="size-5" aria-hidden="true" /> Consulta con abogado
          </a>
        </div>
      </section>

      <AIChat />
    </div>
  );
}

/* ============== Shared UI ============== */

function Shell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="glass-panel rounded-2xl p-5 sm:p-8">
      <h2 className="font-display text-xl sm:text-2xl mb-1">{title}</h2>
      <p className="text-sm text-muted-foreground mb-6">{subtitle}</p>
      {children}
    </div>
  );
}

function Field({ label, hint, htmlFor, children }: { label: string; hint?: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-2">
        <label htmlFor={htmlFor} className="text-sm font-medium">{label}</label>
        {hint && <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

function MoneyInput({ id, value, onChange, label }: { id: string; value: number; onChange: (n: number) => void; label: string }) {
  return (
    <div className="relative">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gold font-semibold" aria-hidden="true">$</span>
      <input
        id={id}
        aria-label={label}
        type="number" inputMode="decimal" min={0} step="0.01"
        value={value || ""}
        onChange={e => onChange(parseFloat(e.target.value) || 0)}
        className="w-full bg-input border border-border rounded-lg pl-9 pr-4 py-3 text-base sm:text-lg font-mono outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors min-h-11"
      />
    </div>
  );
}

function NumInput({ id, value, onChange, label, max }: { id: string; value: number; onChange: (n: number) => void; label: string; max?: number }) {
  return (
    <input
      id={id}
      aria-label={label}
      type="number" inputMode="numeric" min={0} max={max}
      value={value || ""}
      onChange={e => onChange(parseFloat(e.target.value) || 0)}
      className="w-full bg-input border border-border rounded-lg px-4 py-3 text-base sm:text-lg font-mono outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors min-h-11"
    />
  );
}

function ResultBox({ total, items, legal, note }: { total: number; items: { name: string; meta?: string; value: number }[]; legal: string; note?: string }) {
  return (
    <div className="mt-6 rounded-xl border border-gold/30 bg-gradient-to-br from-gold/5 to-transparent p-5">
      <div className="text-[10px] tracking-[0.2em] uppercase text-gold mb-2">Resultado estimado</div>
      <div className="font-display text-3xl sm:text-5xl mb-5 text-gradient-gold-animated" aria-live="polite">
        {fmtMXN(total)}
      </div>
      <ul className="space-y-3 mb-4">
        {items.map((it, i) => (
          <li key={i} className="flex items-start justify-between gap-3 pb-3 border-b border-border/50 last:border-0">
            <div className="min-w-0">
              <div className="text-sm font-medium">{it.name}</div>
              {it.meta && <div className="text-[11px] text-muted-foreground mt-0.5">{it.meta}</div>}
            </div>
            <div className="text-sm font-mono text-gold whitespace-nowrap">{fmtMXN(it.value)}</div>
          </li>
        ))}
      </ul>
      {note && (
        <div className="flex gap-2 rounded-lg bg-secondary/50 p-3 text-[11px] text-muted-foreground mb-3">
          <Info className="size-3.5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
          <span>{note}</span>
        </div>
      )}
      <div className="flex items-start gap-2 text-[11px] text-gold/80">
        <Scale className="size-3.5 shrink-0 mt-0.5" aria-hidden="true" />
        <span className="font-semibold">{legal}</span>
      </div>
    </div>
  );
}

/* ============== Tools ============== */

function DespidoCalc() {
  const [S, setS] = useState(500);
  const [Y, setY] = useState(5);
  const [M, setM] = useState(6);
  const r = useMemo(() => calcDespidoInjustificado({ salarioDiario: S, antiguedadAnios: Y, mesesSalariosCaidos: M }), [S, Y, M]);
  return (
    <Shell title="Indemnización por despido injustificado" subtitle="Cálculo estimado conforme a los Arts. 48 y 50 LFT.">
      <div className="grid sm:grid-cols-3 gap-4">
        <Field label="Salario diario" hint="Bruto" htmlFor="dsp-s"><MoneyInput id="dsp-s" value={S} onChange={setS} label="Salario diario" /></Field>
        <Field label="Antigüedad" hint="Años" htmlFor="dsp-y"><NumInput id="dsp-y" value={Y} onChange={setY} label="Años de antigüedad" /></Field>
        <Field label="Salarios caídos" hint="Máx. 12 meses" htmlFor="dsp-m"><NumInput id="dsp-m" value={M} onChange={setM} label="Meses de salarios caídos" max={12} /></Field>
      </div>
      <ResultBox total={r.total} items={r.items} legal={r.legal} note={r.note} />
    </Shell>
  );
}

function PensionCalc() {
  const [S, setS] = useState(15000);
  const [n, setN] = useState(1);
  const r = useMemo(() => calcPensionAlimenticia({ salarioMensual: S, acreedores: n }), [S, n]);
  return (
    <Shell title="Pensión alimenticia sugerida" subtitle="Estimación con criterio jurisprudencial (15% por acreedor, tope 50%).">
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Ingreso mensual neto" htmlFor="pen-s"><MoneyInput id="pen-s" value={S} onChange={setS} label="Ingreso mensual neto" /></Field>
        <Field label="Número de acreedores" hint="1 a 5" htmlFor="pen-n"><NumInput id="pen-n" value={n} onChange={setN} label="Número de acreedores" max={5} /></Field>
      </div>
      <ResultBox total={r.total} items={r.items} legal={r.legal} note={r.note} />
    </Shell>
  );
}

function ISRCalc() {
  const [S, setS] = useState(20000);
  const r = useMemo(() => calcISRMensual(S), [S]);
  return (
    <Shell title="ISR mensual estimado" subtitle="Retención según tarifa Art. 96 LISR vigente 2025.">
      <Field label="Sueldo bruto mensual" htmlFor="isr-s"><MoneyInput id="isr-s" value={S} onChange={setS} label="Sueldo bruto mensual" /></Field>
      <ResultBox total={r.total} items={r.items} legal={r.legal} note={r.note} />
      <div className="mt-4 rounded-lg bg-secondary/40 p-3 text-xs text-muted-foreground flex gap-2">
        <Info className="size-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
        <span>Sueldo neto estimado: <strong className="text-gold">{fmtMXN(r.neto)}</strong>. UMA diaria referencia: {fmtMXN(UMA_DIARIA)}.</span>
      </div>
    </Shell>
  );
}

function DiagDespido() {
  const [answers, setAnswers] = useState<Record<string, "y" | "n" | null>>(() => Object.fromEntries(DIAG_DESPIDO.map(q => [q.id, null])));
  const answered = DIAG_DESPIDO.filter(q => answers[q.id] !== null).length;
  const score = DIAG_DESPIDO.reduce((acc, q) => {
    const a = answers[q.id];
    if (a === "y") return acc + q.scoreYes;
    if (a === "n") return acc + (q.scoreNo ?? 0);
    return acc;
  }, 0);
  const done = answered === DIAG_DESPIDO.length;
  const veredicto = score >= 6 ? { t: "Muy probable ganar", c: "text-emerald", d: "Los indicios apuntan a despido injustificado. Actúa dentro de los 2 meses." }
                  : score >= 2 ? { t: "Caso viable", c: "text-gold", d: "Existen elementos, pero necesitas reforzar pruebas." }
                  : { t: "Requiere estrategia", c: "text-crimson", d: "Los elementos son débiles. Un abogado puede reencuadrar la situación." };
  return (
    <Shell title="¿Tienes caso de despido injustificado?" subtitle="Test de 6 preguntas. 100% orientativo, 100% confidencial.">
      <ol className="space-y-4">
        {DIAG_DESPIDO.map((q, idx) => (
          <li key={q.id} className="rounded-xl border border-border p-4">
            <div className="flex items-start gap-3 mb-3">
              <span className="flex size-7 items-center justify-center rounded-full bg-gold/10 text-gold text-xs font-bold shrink-0" aria-hidden="true">{idx + 1}</span>
              <p className="text-sm">{q.text}</p>
            </div>
            <div role="radiogroup" aria-label={q.text} className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-input border border-border">
              {(["y", "n"] as const).map(v => (
                <button
                  key={v}
                  role="radio"
                  aria-checked={answers[q.id] === v}
                  onClick={() => setAnswers(a => ({ ...a, [q.id]: v }))}
                  className={
                    "px-3 py-2 rounded-md text-sm font-medium transition-all min-h-11 " +
                    (answers[q.id] === v ? "bg-gradient-gold text-black shadow-gold" : "text-muted-foreground hover:text-foreground")
                  }
                >{v === "y" ? "Sí" : "No"}</button>
              ))}
            </div>
          </li>
        ))}
      </ol>
      {done && (
        <div className="mt-6 rounded-xl border border-gold/30 bg-gradient-to-br from-gold/5 to-transparent p-5" aria-live="polite">
          <div className="text-[10px] tracking-[0.2em] uppercase text-gold mb-2">Veredicto</div>
          <div className={`font-display text-2xl sm:text-3xl mb-2 ${veredicto.c}`}>{veredicto.t}</div>
          <p className="text-sm text-muted-foreground">{veredicto.d}</p>
          <div className="text-[11px] text-gold/80 mt-3">Puntaje: {score}</div>
        </div>
      )}
    </Shell>
  );
}

function PlazosTable() {
  const [filter, setFilter] = useState<"all" | "Laboral" | "Fiscal" | "Penal">("all");
  const rows = PLAZOS.filter(p => filter === "all" || p.area === filter);
  return (
    <Shell title="Plazos legales clave" subtitle="Prescripción y recursos por materia. Los plazos vencidos son irrecuperables.">
      <div role="tablist" aria-label="Filtrar por materia" className="flex gap-2 mb-5 overflow-x-auto scrollbar-none">
        {(["all", "Laboral", "Fiscal", "Penal"] as const).map(f => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={
              "px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors min-h-9 " +
              (filter === f ? "bg-gradient-gold text-black" : "border border-border text-muted-foreground hover:text-foreground")
            }
          >{f === "all" ? "Todos" : f}</button>
        ))}
      </div>
      <div className="overflow-x-auto -mx-5 sm:mx-0">
        <table className="w-full text-sm min-w-[560px]">
          <caption className="sr-only">Tabla de plazos legales por materia</caption>
          <thead>
            <tr className="text-left text-[10px] uppercase tracking-widest text-muted-foreground border-b border-border">
              <th scope="col" className="py-3 px-5 sm:px-2">Materia</th>
              <th scope="col" className="py-3 px-2">Supuesto</th>
              <th scope="col" className="py-3 px-2">Plazo</th>
              <th scope="col" className="py-3 px-5 sm:px-2">Fundamento</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p, i) => (
              <tr key={i} className="border-b border-border/40 hover:bg-card/40 transition-colors">
                <td className="py-3 px-5 sm:px-2"><span className="text-[10px] uppercase tracking-widest text-gold">{p.area}</span></td>
                <td className="py-3 px-2 text-foreground">{p.regla}</td>
                <td className="py-3 px-2 font-mono text-gold whitespace-nowrap">{p.plazo}</td>
                <td className="py-3 px-5 sm:px-2 text-[11px] text-muted-foreground">{p.art}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Shell>
  );
}

const RIESGO_Q = [
  { id: "efos", text: "¿Has recibido notificación 69-B del SAT (proveedor en lista)?", score: 5 },
  { id: "cfdi", text: "¿Facturas mensuales por más de $1M MXN?", score: 2 },
  { id: "dev",  text: "¿Solicitas devoluciones IVA superiores a $500K?", score: 3 },
  { id: "cuenta", text: "¿Han cancelado tu sello digital (CSD)?", score: 5 },
  { id: "audit", text: "¿Tienes una revisión de gabinete o visita domiciliaria activa?", score: 4 },
  { id: "part", text: "¿Facturas a partes relacionadas sin estudio de precios de transferencia?", score: 3 },
];
function RiesgoFiscal() {
  const [state, setState] = useState<Record<string, boolean>>({});
  const total = RIESGO_Q.reduce((a, q) => a + (state[q.id] ? q.score : 0), 0);
  const max = RIESGO_Q.reduce((a, q) => a + q.score, 0);
  const pct = Math.round((total / max) * 100);
  const nivel = pct >= 60 ? { t: "ALTO", c: "text-crimson", d: "Requieres estrategia inmediata: amparo, defensa técnica y blindaje contable." }
              : pct >= 30 ? { t: "MEDIO", c: "text-gold", d: "Riesgo latente. Recomendable auditoría preventiva y revisión de expediente." }
              : { t: "BAJO", c: "text-emerald", d: "Perfil de contribuyente estable. Mantén controles y respaldo documental." };
  return (
    <Shell title="Autoevaluación de riesgo fiscal" subtitle="6 indicadores de exposición ante el SAT (EFOS/EDOS, cancelación CSD, auditorías).">
      <ul className="space-y-3">
        {RIESGO_Q.map(q => (
          <li key={q.id}>
            <label className="flex items-start gap-3 rounded-xl border border-border p-4 cursor-pointer hover:border-gold/40 transition-colors">
              <input
                type="checkbox"
                checked={!!state[q.id]}
                onChange={e => setState(s => ({ ...s, [q.id]: e.target.checked }))}
                className="mt-1 size-4 accent-[oklch(0.78_0.13_85)] shrink-0"
                aria-describedby={`rq-${q.id}`}
              />
              <span id={`rq-${q.id}`} className="text-sm">{q.text}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="mt-6 rounded-xl border border-gold/30 bg-gradient-to-br from-gold/5 to-transparent p-5" aria-live="polite">
        <div className="flex items-center justify-between mb-3">
          <div className="text-[10px] tracking-[0.2em] uppercase text-gold">Nivel de riesgo</div>
          <AlertCircle className={`size-5 ${nivel.c}`} aria-hidden="true" />
        </div>
        <div className={`font-display text-3xl sm:text-4xl mb-2 ${nivel.c}`}>{nivel.t} · {pct}%</div>
        <div className="h-2 w-full rounded-full bg-input overflow-hidden mb-3">
          <div className="h-full bg-gradient-gold transition-all" style={{ width: `${pct}%` }} />
        </div>
        <p className="text-sm text-muted-foreground">{nivel.d}</p>
      </div>
    </Shell>
  );
}