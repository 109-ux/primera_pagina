import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import {
  Scale, Gift, Palmtree, Clock, Award, Calculator, ArrowLeft,
  MessageCircle, Info,
} from "lucide-react";
import {
  calcFiniquito, calcAguinaldo, calcVacaciones, calcHorasExtra, calcPrimaAntiguedad,
  fmtMXN, UMA_DIARIA, type CalcResult,
} from "@/lib/lft-calc";
import { AIChat } from "@/components/AIChat";

const WA = `https://wa.me/523300000000?text=Hola,%20usé%20la%20calculadora%20laboral%20y%20me%20gustaría%20consulta`;

export const Route = createFileRoute("/calculadoras")({
  head: () => ({
    meta: [
      { title: "Calculadoras Laborales LFT 2025 | Espaza & Monteón Abogados" },
      { name: "description", content: "Calcula finiquito, aguinaldo, vacaciones, horas extra y prima de antigüedad conforme a la LFT 2025. Gratis, sin registro." },
      { property: "og:title", content: "Calculadoras Laborales LFT 2025" },
      { property: "og:description", content: "5 calculadoras oficiales bajo la Ley Federal del Trabajo, actualizadas 2025." },
    ],
  }),
  component: CalculadorasPage,
});

type TabId = "finiquito" | "aguinaldo" | "vacaciones" | "horas" | "prima";

const TABS: { id: TabId; label: string; icon: typeof Scale }[] = [
  { id: "finiquito", label: "Finiquito", icon: Scale },
  { id: "aguinaldo", label: "Aguinaldo", icon: Gift },
  { id: "vacaciones", label: "Vacaciones", icon: Palmtree },
  { id: "horas", label: "Horas Extra", icon: Clock },
  { id: "prima", label: "Prima Antigüedad", icon: Award },
];

function CalculadorasPage() {
  const [tab, setTab] = useState<TabId>("finiquito");

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/70 border-b border-border">
        <div className="max-w-[1200px] mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <ArrowLeft className="size-4 text-muted-foreground group-hover:text-gold transition-colors" />
            <div className="flex size-10 items-center justify-center rounded-full bg-gradient-gold">
              <Scale className="size-5 text-black" />
            </div>
            <div className="leading-tight hidden sm:block">
              <div className="font-display text-lg">Espaza & Monteón</div>
              <div className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase">Abogados</div>
            </div>
          </Link>
          <a href={WA} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-gradient-gold text-black px-5 py-2.5 text-sm font-semibold hover:scale-105 transition-transform">
            <MessageCircle className="size-4" /> Consulta gratis
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-12">
        <div className="absolute inset-0 hero-radial pointer-events-none" />
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="relative max-w-[1200px] mx-auto px-6 text-center animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-border glass-panel px-4 py-1.5 text-xs tracking-widest uppercase text-gold mb-6">
            <Calculator className="size-3.5" /> LFT 2025 · UMA {fmtMXN(UMA_DIARIA)}
          </div>
          <h1 className="font-display text-4xl md:text-6xl leading-[0.95] mb-4">
            Calculadoras <span className="text-gradient-gold-animated">Laborales</span>
          </h1>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Cinco herramientas oficiales bajo la Ley Federal del Trabajo. Cifras actualizadas 2025.
            Sin registro. Confidenciales.
          </p>
        </div>
      </section>

      {/* Tabs */}
      <div className="sticky top-20 z-30 backdrop-blur-xl bg-background/80 border-y border-border">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex overflow-x-auto scrollbar-none -mx-2">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={
                  "flex items-center gap-2 px-4 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-all mx-2 " +
                  (tab === t.id
                    ? "border-gold text-gold"
                    : "border-transparent text-muted-foreground hover:text-foreground")
                }
              >
                <t.icon className="size-4" /> {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Calc */}
      <section className="py-16">
        <div className="max-w-[1100px] mx-auto px-6">
          <div key={tab} className="animate-fade-up">
            {tab === "finiquito" && <FiniquitoCalc />}
            {tab === "aguinaldo" && <AguinaldoCalc />}
            {tab === "vacaciones" && <VacacionesCalc />}
            {tab === "horas" && <HorasCalc />}
            {tab === "prima" && <PrimaCalc />}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-border bg-card/20">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="font-display text-3xl md:text-4xl mb-4">
            ¿Tu caso es más complejo? <span className="text-gradient-gold">Hablemos.</span>
          </h2>
          <p className="text-muted-foreground mb-8">
            Estas son estimaciones informativas. Un análisis técnico con abogado especializado te dará números exactos y estrategia legal.
          </p>
          <a href={WA} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-gradient-gold text-black px-8 py-4 font-semibold shadow-gold hover:scale-105 transition-transform">
            <MessageCircle className="size-5" /> Consulta con abogado
          </a>
        </div>
      </section>

      <AIChat />
    </div>
  );
}

/* --- Shared UI --- */

function CalcShell({ title, subtitle, form, result }: {
  title: string; subtitle: string; form: React.ReactNode; result: CalcResult;
}) {
  return (
    <div className="grid md:grid-cols-5 gap-6">
      <div className="md:col-span-3 glass-panel rounded-2xl p-6 md:p-8">
        <h2 className="font-display text-2xl mb-1">{title}</h2>
        <p className="text-sm text-muted-foreground mb-6">{subtitle}</p>
        <div className="space-y-5">{form}</div>
      </div>
      <ResultCard result={result} />
    </div>
  );
}

function ResultCard({ result }: { result: CalcResult }) {
  const hasValue = result.total > 0;
  return (
    <div className="md:col-span-2">
      <div className="glass-panel rounded-2xl p-6 md:p-8 sticky top-44 shimmer">
        <div className="text-[10px] tracking-[0.2em] uppercase text-gold mb-3">Resultado estimado</div>
        <div className={"font-display text-4xl md:text-5xl mb-6 " + (hasValue ? "text-gradient-gold-animated" : "text-muted-foreground/40")}>
          {fmtMXN(result.total)}
        </div>
        <div className="space-y-3 mb-5">
          {result.items.map((it, i) => (
            <div key={i} className="flex items-start justify-between gap-3 pb-3 border-b border-border/50 last:border-0">
              <div className="min-w-0">
                <div className="text-sm font-medium">{it.name}</div>
                {it.meta && <div className="text-[11px] text-muted-foreground mt-0.5 truncate">{it.meta}</div>}
              </div>
              <div className="text-sm font-mono text-gold whitespace-nowrap">{fmtMXN(it.value)}</div>
            </div>
          ))}
        </div>
        {result.note && (
          <div className="flex gap-2 rounded-lg bg-secondary/50 p-3 text-[11px] text-muted-foreground mb-3">
            <Info className="size-3.5 text-gold flex-shrink-0 mt-0.5" />
            <span>{result.note}</span>
          </div>
        )}
        <div className="flex items-start gap-2 text-[11px] text-gold/80">
          <Scale className="size-3.5 flex-shrink-0 mt-0.5" />
          <span className="font-semibold">{result.legal}</span>
        </div>
      </div>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="flex items-baseline justify-between mb-2">
        <span className="text-sm font-medium">{label}</span>
        {hint && <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{hint}</span>}
      </div>
      {children}
    </label>
  );
}

function MoneyInput({ value, onChange, placeholder }: { value: number; onChange: (n: number) => void; placeholder?: string }) {
  return (
    <div className="relative">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gold font-semibold">$</span>
      <input
        type="number"
        inputMode="decimal"
        min={0}
        step="0.01"
        value={value || ""}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        placeholder={placeholder}
        className="w-full bg-input border border-border rounded-lg pl-9 pr-4 py-3 text-lg font-mono outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
      />
    </div>
  );
}

function NumInput({ value, onChange, placeholder }: { value: number; onChange: (n: number) => void; placeholder?: string }) {
  return (
    <input
      type="number"
      inputMode="numeric"
      min={0}
      value={value || ""}
      onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
      placeholder={placeholder}
      className="w-full bg-input border border-border rounded-lg px-4 py-3 text-lg font-mono outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
    />
  );
}

function Toggle<T extends string>({ value, onChange, options }: { value: T; onChange: (v: T) => void; options: { value: T; label: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-input border border-border">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={
            "px-3 py-2 rounded-md text-sm font-medium transition-all " +
            (value === o.value ? "bg-gradient-gold text-black shadow-gold" : "text-muted-foreground hover:text-foreground")
          }
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/* --- Individual calculators --- */

function FiniquitoCalc() {
  const [salario, setSalario] = useState(350);
  const [ant, setAnt] = useState(3);
  const [dias, setDias] = useState(180);
  const [tiene15, setTiene15] = useState<"si" | "no">("no");
  const result = useMemo(() => calcFiniquito({ salarioDiario: salario, antiguedad: ant, diasUltimoAnio: dias, tiene15: tiene15 === "si" }), [salario, ant, dias, tiene15]);
  return (
    <CalcShell
      title="Finiquito por renuncia"
      subtitle="Calcula lo que legalmente te corresponde al terminar la relación laboral por renuncia voluntaria."
      result={result}
      form={
        <>
          <Field label="Salario diario" hint="Bruto"><MoneyInput value={salario} onChange={setSalario} placeholder="350.00" /></Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Antigüedad" hint="Años"><NumInput value={ant} onChange={setAnt} placeholder="3" /></Field>
            <Field label="Días trabajados último año"><NumInput value={dias} onChange={setDias} placeholder="180" /></Field>
          </div>
          <Field label="¿Tienes 15+ años de antigüedad?" hint="Art. 162">
            <Toggle value={tiene15} onChange={setTiene15} options={[{ value: "no", label: "No" }, { value: "si", label: "Sí" }]} />
          </Field>
        </>
      }
    />
  );
}

function AguinaldoCalc() {
  const [salario, setSalario] = useState(350);
  const [dias, setDias] = useState(15);
  const [trab, setTrab] = useState(200);
  const [modo, setModo] = useState<"c" | "p">("c");
  const result = useMemo(() => calcAguinaldo({ salarioDiario: salario, diasAguinaldo: dias, diasTrabajados: trab, completo: modo === "c" }), [salario, dias, trab, modo]);
  return (
    <CalcShell
      title="Aguinaldo"
      subtitle="Mínimo 15 días de salario. Pago obligatorio antes del 20 de diciembre."
      result={result}
      form={
        <>
          <Field label="Modalidad">
            <Toggle value={modo} onChange={setModo} options={[{ value: "c", label: "Año completo" }, { value: "p", label: "Proporcional" }]} />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Salario diario"><MoneyInput value={salario} onChange={setSalario} /></Field>
            <Field label="Días de aguinaldo" hint="Mín. 15"><NumInput value={dias} onChange={setDias} /></Field>
          </div>
          {modo === "p" && (
            <Field label="Días trabajados en el año"><NumInput value={trab} onChange={setTrab} placeholder="200" /></Field>
          )}
        </>
      }
    />
  );
}

function VacacionesCalc() {
  const [salario, setSalario] = useState(350);
  const [ant, setAnt] = useState(1);
  const result = useMemo(() => calcVacaciones({ salarioDiario: salario, antiguedad: ant }), [salario, ant]);
  return (
    <CalcShell
      title="Vacaciones + Prima vacacional"
      subtitle="Reforma 2023: 12 días desde el primer año, escalando cada año."
      result={result}
      form={
        <>
          <Field label="Antigüedad" hint="Años completos"><NumInput value={ant} onChange={setAnt} placeholder="1" /></Field>
          <Field label="Salario diario"><MoneyInput value={salario} onChange={setSalario} /></Field>
          <div className="rounded-lg bg-secondary/40 p-4 text-xs text-muted-foreground">
            <div className="font-semibold text-foreground mb-2 flex items-center gap-2"><Info className="size-4 text-gold" /> Tabla oficial LFT 2023</div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 font-mono">
              <span>1 año → <span className="text-gold">12 d</span></span>
              <span>2 años → <span className="text-gold">14 d</span></span>
              <span>3 años → <span className="text-gold">16 d</span></span>
              <span>4 años → <span className="text-gold">18 d</span></span>
              <span>5 años → <span className="text-gold">20 d</span></span>
              <span>6-10 → <span className="text-gold">22 d</span></span>
              <span>11-15 → <span className="text-gold">24 d</span></span>
              <span>16-20 → <span className="text-gold">26 d</span></span>
            </div>
          </div>
        </>
      }
    />
  );
}

function HorasCalc() {
  const [salario, setSalario] = useState(250);
  const [horas, setHoras] = useState(6);
  const result = useMemo(() => calcHorasExtra({ salarioDiario: salario, horasSemana: horas }), [salario, horas]);
  return (
    <CalcShell
      title="Horas extra"
      subtitle="Dobles hasta 9 h/semana. Triples a partir de la décima. Jornada máxima 48 h/semana."
      result={result}
      form={
        <>
          <Field label="Salario diario" hint="Jornada de 8 horas"><MoneyInput value={salario} onChange={setSalario} /></Field>
          <Field label="Horas extra en la semana" hint="Máx. recomendado 9"><NumInput value={horas} onChange={setHoras} placeholder="6" /></Field>
        </>
      }
    />
  );
}

function PrimaCalc() {
  const [salario, setSalario] = useState(500);
  const [ant, setAnt] = useState(16);
  const result = useMemo(() => calcPrimaAntiguedad({ salarioDiario: salario, antiguedad: ant }), [salario, ant]);
  return (
    <CalcShell
      title="Prima de antigüedad"
      subtitle="12 días de salario por cada año de servicio. Aplica al retiro con 15+ años o al despido/rescisión."
      result={result}
      form={
        <>
          <Field label="Salario diario"><MoneyInput value={salario} onChange={setSalario} /></Field>
          <Field label="Antigüedad" hint="Años completos"><NumInput value={ant} onChange={setAnt} placeholder="16" /></Field>
          <div className="rounded-lg bg-secondary/40 p-3 text-xs text-muted-foreground flex gap-2">
            <Info className="size-4 text-gold flex-shrink-0 mt-0.5" />
            <span>Tope legal: 2 UMA diarias = <strong className="text-gold">{fmtMXN(UMA_DIARIA * 2)}</strong>. Si tu salario excede, se aplica el tope.</span>
          </div>
        </>
      }
    />
  );
}