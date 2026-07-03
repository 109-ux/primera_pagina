import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Scale, Shield, Gavel, ArrowRight, Phone, Mail, MapPin,
  Check, Award, Clock, Users, FileText, TrendingUp, AlertTriangle,
  Briefcase, Landmark, Calculator, Sparkles, Wrench,
} from "lucide-react";
import { AIChat } from "@/components/AIChat";
import { useReveal } from "@/hooks/use-reveal";

const WHATSAPP = "523300000000";
const WA_URL = `https://wa.me/${WHATSAPP}?text=Hola,%20necesito%20una%20consulta%20legal`;

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  useReveal();
  return (
    <div className="min-h-dvh text-foreground">
      <a href="#main" className="skip-link">Saltar al contenido</a>
      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-grid" />
        <div className="ambient-scan" />
      </div>
      <Header />
      <main id="main">
        <Hero />
        <TrustBar />
        <Practice />
        <Results />
        <Process />
        <About />
        <CalculatorsTeaser />
        <CTA />
      </main>
      <Footer />
      <AIChat />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/70 border-b border-border">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2 sm:gap-3 min-w-0" aria-label="Inicio Espaza & Monteón">
          <div className="flex size-9 sm:size-10 items-center justify-center rounded-full bg-gradient-gold shrink-0">
            <Scale className="size-4 sm:size-5 text-black" aria-hidden="true" />
          </div>
          <div className="leading-tight min-w-0">
            <div className="font-display text-base sm:text-lg truncate">Espaza & Monteón</div>
            <div className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase">Abogados</div>
          </div>
        </Link>
        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#practica" className="hover:text-gold transition-colors">Práctica</a>
          <a href="#resultados" className="hover:text-gold transition-colors">Resultados</a>
          <a href="#proceso" className="hover:text-gold transition-colors">Proceso</a>
          <a href="#firma" className="hover:text-gold transition-colors">Firma</a>
          <Link to="/herramientas" className="hover:text-gold transition-colors">Herramientas</Link>
          <Link to="/calculadoras" className="hover:text-gold transition-colors">Calculadoras</Link>
        </nav>
        <a href={WA_URL} target="_blank" rel="noopener noreferrer" aria-label="Consulta 24/7 por WhatsApp" className="inline-flex items-center gap-2 rounded-full bg-gradient-gold text-black px-3 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold hover:scale-105 transition-transform shrink-0 min-h-11">
          <Phone className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">Consulta 24/7</span>
          <span className="sm:hidden">Llamar</span>
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 sm:pt-24 pb-20 sm:pb-32">
      <div className="absolute inset-0 hero-radial pointer-events-none" />
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,oklch(0.78_0.13_85/0.08),transparent_40%)] pointer-events-none" />
      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-border glass-panel px-4 py-1.5 text-xs tracking-widest uppercase text-gold mb-8 animate-fade-up">
          <span className="size-1.5 rounded-full bg-emerald animate-pulse" />
          Atención inmediata · Consulta gratuita
        </div>
        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-[0.95] mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
          Defensa legal <br />
          <span className="text-gradient-gold-animated">sin concesiones.</span>
        </h1>
        <p className="mx-auto max-w-2xl text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          Despacho boutique especializado en <strong className="text-foreground">defensa fiscal ante el SAT</strong>, <strong className="text-foreground">litigio penal estratégico</strong> y <strong className="text-foreground">derecho laboral</strong> bajo la LFT. Cada caso, tratado con la agresividad y precisión de un cirujano.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-gold text-black px-6 sm:px-8 py-3 sm:py-4 font-semibold shadow-gold hover:scale-105 transition-transform min-h-11 w-full sm:w-auto justify-center">
            Agendar consulta <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <Link to="/herramientas" className="inline-flex items-center gap-2 rounded-full border border-border px-6 sm:px-8 py-3 sm:py-4 text-sm font-medium hover:border-gold hover:text-gold transition-colors min-h-11 w-full sm:w-auto justify-center">
            <Wrench className="size-4" aria-hidden="true" /> Herramientas gratis
          </Link>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            { n: "$850M+", l: "MXN recuperados" },
            { n: "1,200+", l: "Casos ganados" },
            { n: "18", l: "Años de trayectoria" },
            { n: "24/7", l: "Atención inmediata" },
          ].map((s, i) => (
            <div key={s.l} className="reveal" style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="font-display text-3xl md:text-4xl text-gradient-gold-animated">{s.n}</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground mt-2">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  return (
    <section className="border-y border-border bg-card/30">
      <div className="max-w-[1200px] mx-auto px-6 py-6 flex flex-wrap items-center justify-around gap-6 text-xs uppercase tracking-widest text-muted-foreground">
        <span className="flex items-center gap-2"><Shield className="size-4 text-gold" /> Confidencialidad Absoluta</span>
        <span className="flex items-center gap-2"><Award className="size-4 text-gold" /> Certificación SCJN</span>
        <span className="flex items-center gap-2"><Clock className="size-4 text-gold" /> Respuesta &lt; 30 min</span>
        <span className="flex items-center gap-2"><Users className="size-4 text-gold" /> Equipo Multidisciplinario</span>
      </div>
    </section>
  );
}

const AREAS = [
  {
    icon: Briefcase,
    tag: "Derecho Laboral",
    title: "LFT & Conflictos Individuales",
    desc: "Defensa de trabajadores y patrones. Finiquitos, indemnizaciones, despidos injustificados, rescisiones y juicios ante Tribunales Laborales.",
    points: ["Finiquito e indemnización constitucional", "Despido injustificado (Art. 47/50 LFT)", "Prima de antigüedad y PTU", "Negociación pre-litigiosa"],
  },
  {
    icon: Landmark,
    tag: "Defensa Fiscal",
    title: "Litigio ante SAT & Amparo Fiscal",
    desc: "Impugnación de créditos fiscales, embargos, cancelación de sellos digitales, EFOS/EDOS y estrategia integral ante auditorías del SAT.",
    points: ["Amparo indirecto contra actos del SAT", "PAMA y Recurso de Revocación", "Defensa EFOS / 69-B CFF", "Devolución de saldos a favor"],
  },
  {
    icon: Gavel,
    tag: "Derecho Penal",
    title: "Litigio Penal Estratégico",
    desc: "Defensa técnica en el Sistema Acusatorio. Delitos fiscales, patrimoniales, de cuello blanco y libertad bajo caución con criterio de oportunidad.",
    points: ["Audiencias iniciales y de control", "Amparo penal y libertades", "Delitos fiscales (Art. 108 CFF)", "Suspensión condicional del proceso"],
  },
];

function Practice() {
  return (
    <section id="practica" className="py-32 relative">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="reveal">
          <SectionHead
            eyebrow="Áreas de Práctica"
            title={<>Tres frentes.<br /><span className="text-gradient-gold">Una sola estrategia.</span></>}
            sub="Especialización profunda en las materias donde el error cuesta libertad, patrimonio o empleo."
          />
        </div>
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {AREAS.map((a, i) => (
            <article key={a.tag} className={`reveal reveal-delay-${i + 1} glass-panel rounded-2xl p-8 hover:border-gold/40 hover:shadow-gold transition-all duration-500 group hover:-translate-y-2`}>
              <div className="flex size-14 items-center justify-center rounded-xl bg-gradient-gold mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                <a.icon className="size-6 text-black" />
              </div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-gold mb-2">{a.tag}</div>
              <h3 className="font-display text-2xl mb-3">{a.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">{a.desc}</p>
              <ul className="space-y-2.5">
                {a.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm">
                    <Check className="size-4 text-gold flex-shrink-0 mt-0.5" /> <span>{p}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Results() {
  const cases = [
    { area: "Fiscal", n: "$142M", d: "Crédito fiscal anulado vía amparo indirecto por violación al Art. 16 constitucional." },
    { area: "Penal", n: "Libertad", d: "Sobreseimiento en delito fiscal Art. 108 CFF tras impugnar la cuantificación." },
    { area: "Laboral", n: "$8.4M", d: "Indemnización constitucional y prima de antigüedad para grupo de 34 trabajadores." },
  ];
  return (
    <section id="resultados" className="py-32 bg-card/20 border-y border-border">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="reveal">
          <SectionHead
            eyebrow="Resultados"
            title={<>Casos que <span className="text-gradient-gold">hablan.</span></>}
            sub="Números auditables, no promesas. Selección representativa de sentencias firmes."
          />
        </div>
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {cases.map((c, i) => (
            <div key={i} className={`reveal reveal-delay-${i + 1} glass-panel rounded-2xl p-8 relative overflow-hidden hover:border-gold/40 transition-all group`}>
              <TrendingUp className="absolute -right-4 -top-4 size-24 text-gold/5" />
              <div className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-3">{c.area}</div>
              <div className="font-display text-5xl text-gradient-gold-animated mb-4 group-hover:scale-105 origin-left transition-transform">{c.n}</div>
              <p className="text-sm text-muted-foreground leading-relaxed">{c.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { n: "01", t: "Diagnóstico", d: "Análisis técnico gratuito de tu caso en menos de 24 horas." },
    { n: "02", t: "Estrategia", d: "Plan de defensa por escrito con escenarios, plazos y riesgos claros." },
    { n: "03", t: "Ejecución", d: "Litigio agresivo, técnico y documentado en cada etapa procesal." },
    { n: "04", t: "Resolución", d: "Sentencia favorable o negociación estratégica. Sin sorpresas." },
  ];
  return (
    <section id="proceso" className="py-32">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="reveal">
          <SectionHead
            eyebrow="Metodología"
            title={<>Un proceso <span className="text-gradient-gold">quirúrgico.</span></>}
            sub="Sin ambigüedades. Sin cuentas sorpresa. Sin tiempos muertos."
          />
        </div>
        <div className="grid md:grid-cols-4 gap-6 mt-16">
          {steps.map((s, i) => (
            <div key={s.n} className={`reveal reveal-delay-${i + 1} relative group`}>
              <div className="font-display text-6xl text-gold/20 mb-2 group-hover:text-gold/40 transition-colors">{s.n}</div>
              <h3 className="font-display text-xl mb-2">{s.t}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="firma" className="py-32 bg-card/20 border-y border-border">
      <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div className="reveal">
          <div className="text-[10px] tracking-[0.2em] uppercase text-gold mb-4">La Firma</div>
          <h2 className="font-display text-4xl md:text-5xl leading-tight mb-6">
            Boutique jurídica.<br /><span className="text-gradient-gold">Estándar de guante blanco.</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Fundado por Espaza & Monteón, este despacho opera con un modelo boutique: pocos casos, dedicación completa, socios titulares al frente de cada expediente.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            No somos un call center legal. Somos abogados litigantes con más de <strong className="text-foreground">18 años</strong> defendiendo lo que importa: patrimonio, libertad y trabajo.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <FeatureItem icon={FileText} title="Contrato claro" desc="Honorarios fijos o por éxito, documentados." />
            <FeatureItem icon={AlertTriangle} title="Sin promesas falsas" desc="Diagnóstico honesto de probabilidades reales." />
          </div>
        </div>
        <div className="reveal reveal-delay-2 relative aspect-[4/5] rounded-2xl overflow-hidden glass-panel shimmer">
          <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-crimson/10" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Scale className="size-48 text-gold/20 animate-float" strokeWidth={0.5} />
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black to-transparent">
            <div className="font-display text-2xl mb-2">Espaza & Monteón</div>
            <div className="text-sm text-muted-foreground">Ciudad de México · Guadalajara · Monterrey</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CalculatorsTeaser() {
  return (
    <section className="py-20 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,oklch(0.78_0.13_85/0.1),transparent_50%)] pointer-events-none" />
      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="reveal grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-gold mb-4">
              <Sparkles className="size-3.5" aria-hidden="true" /> Herramientas gratuitas
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight mb-6">
              Suite <span className="text-gradient-gold-animated">de herramientas</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Once herramientas: calculadoras LFT 2025, diagnóstico de despido, pensión alimenticia, ISR mensual, plazos legales y autoevaluación de riesgo fiscal SAT.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              {["Finiquito", "Aguinaldo", "Vacaciones", "Despido", "Pensión", "ISR mensual", "Plazos", "Riesgo SAT"].map((c) => (
                <span key={c} className="glass-panel rounded-full px-4 py-2 text-xs text-center hover:border-gold/40 transition-colors">{c}</span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/herramientas" className="inline-flex items-center gap-2 rounded-full bg-gradient-gold text-black px-6 sm:px-8 py-3 sm:py-4 font-semibold shadow-gold hover:scale-105 transition-transform min-h-11">
                <Wrench className="size-4" aria-hidden="true" /> Abrir herramientas
              </Link>
              <Link to="/calculadoras" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 sm:py-4 text-sm hover:border-gold hover:text-gold transition-colors min-h-11">
                <Calculator className="size-4" aria-hidden="true" /> Solo calculadoras
              </Link>
            </div>
          </div>
          <div className="relative glass-panel rounded-2xl p-8 shimmer">
            <div className="text-[10px] tracking-[0.2em] uppercase text-gold mb-4">Vista previa</div>
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-border">
                <div className="text-sm text-muted-foreground">Finiquito estimado</div>
                <div className="font-display text-3xl text-gradient-gold-animated">$47,325</div>
              </div>
              {["Aguinaldo proporcional", "Vacaciones proporcionales", "Prima vacacional"].map((l, i) => (
                <div key={l} className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{l}</span>
                  <span className="font-mono text-gold">{["$4,315", "$3,452", "$863"][i]}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-start gap-2 text-[11px] text-gold/80">
              <Scale className="size-3.5 mt-0.5" />
              <span>Arts. 85, 87, 76, 80 LFT</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureItem({ icon: Icon, title, desc }: { icon: typeof Scale; title: string; desc: string }) {
  return (
    <div className="glass-panel rounded-xl p-4">
      <Icon className="size-5 text-gold mb-2" />
      <div className="font-semibold text-sm mb-1">{title}</div>
      <div className="text-xs text-muted-foreground leading-snug">{desc}</div>
    </div>
  );
}

function CTA() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.78_0.13_85/0.12),transparent_60%)]" />
      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <h2 className="font-display text-4xl md:text-6xl leading-tight mb-6">
          Tu caso no espera. <br /><span className="text-gradient-gold">Tu defensa tampoco.</span>
        </h2>
        <p className="text-lg text-muted-foreground mb-10">
          Consulta inicial gratuita. Diagnóstico honesto. Sin compromiso.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href={WA_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-gradient-gold text-black px-8 py-4 font-semibold shadow-gold hover:scale-105 transition-transform">
            <Phone className="size-4" /> WhatsApp inmediato
          </a>
          <a href="mailto:contacto@espaza-monteon.mx" className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-4 text-sm hover:border-gold hover:text-gold transition-colors">
            <Mail className="size-4" /> contacto@espaza-monteon.mx
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="max-w-[1200px] mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex size-10 items-center justify-center rounded-full bg-gradient-gold">
              <Scale className="size-5 text-black" />
            </div>
            <div>
              <div className="font-display text-lg">Espaza & Monteón</div>
              <div className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase">Abogados</div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
            Despacho jurídico boutique. Defensa fiscal, penal y laboral con estándar internacional.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-gold mb-4">Práctica</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#practica" className="hover:text-gold">Laboral · LFT</a></li>
            <li><a href="#practica" className="hover:text-gold">Fiscal · SAT</a></li>
            <li><a href="#practica" className="hover:text-gold">Penal · CNPP</a></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-gold mb-4">Contacto</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Phone className="size-3.5" /> +52 33 0000 0000</li>
            <li className="flex items-center gap-2"><Mail className="size-3.5" /> contacto@espaza-monteon.mx</li>
            <li className="flex items-center gap-2"><MapPin className="size-3.5" /> CDMX · GDL · MTY</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Espaza & Monteón Abogados. Todos los derechos reservados.
      </div>
    </footer>
  );
}

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: React.ReactNode; sub: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <div className="text-[10px] tracking-[0.2em] uppercase text-gold mb-4">{eyebrow}</div>
      <h2 className="font-display text-4xl md:text-5xl leading-tight mb-4">{title}</h2>
      <p className="text-muted-foreground">{sub}</p>
    </div>
  );
}
