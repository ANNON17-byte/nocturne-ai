import { useEffect, useRef, useState } from "react";
import { HeroCanvas } from "./HeroCanvas";
import {
  IconArrow,
  IconPulse,
  IconNeural,
  IconShield,
  LogoMark,
  LogoAcme,
  LogoNimbus,
  LogoQuanta,
  LogoHelix,
  LogoVertex,
  LogoOrbit,
  IconCheck,
  IconFlow,
  IconSpark,
  IconGlobe,
  IconPlus,
  IconMinus,
  IconLayers,
} from "./icons";

/* -------------------- Nav -------------------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    ["Platform", "#features"],
    ["Workflow", "#workflow"],
    ["Pricing", "#pricing"],
    ["Customers", "#testimonials"],
    ["FAQ", "#faq"],
  ] as const;
  return (
    <header
      className={`fixed inset-x-0 top-4 z-50 mx-auto flex w-[min(1180px,calc(100%-1.5rem))] items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 ${
        scrolled ? "glass-strong shadow-[0_10px_40px_-20px_rgba(0,0,0,0.6)]" : "glass"
      }`}
    >
      <a href="#top" className="flex items-center gap-2">
        <LogoMark className="size-7" />
        <span className="font-display text-sm font-bold tracking-tight">
          Nocturne
        </span>
      </a>
      <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
        {links.map(([label, href]) => (
          <a
            key={label}
            href={href}
            className="relative rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-2">
        <a
          href="#cta"
          className="hidden rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline-block"
        >
          Sign in
        </a>
        <a
          href="#cta"
          className="magnetic-btn inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-forsythia to-saffron px-3.5 py-1.5 text-sm font-semibold text-oceanic"
        >
          Start free
          <IconArrow className="size-4" />
        </a>
        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          className="grid size-9 place-items-center rounded-lg border border-arctic/15 md:hidden"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <IconMinus className="size-4" /> : <IconPlus className="size-4" />}
        </button>
      </div>
      {open && (
        <div className="absolute inset-x-0 top-full mt-2 grid gap-1 rounded-2xl glass-strong p-3 md:hidden">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-arctic/5 hover:text-foreground"
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

/* -------------------- Hero -------------------- */
function FloatingCard({
  className,
  title,
  value,
  trend,
  icon,
  style,
}: {
  className?: string;
  title: string;
  value: string;
  trend?: string;
  icon: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`glass-strong absolute hidden rounded-2xl px-4 py-3 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] md:block ${className ?? ""}`}
      style={style}
    >
      <div className="flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-lg bg-oceanic/60 text-forsythia">
          {icon}
        </span>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            {title}
          </p>
          <p className="font-display text-lg font-bold tabular-nums">{value}</p>
        </div>
        {trend && (
          <span className="ml-2 rounded-full bg-mint/15 px-2 py-0.5 text-[10px] font-medium text-mint">
            {trend}
          </span>
        )}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100dvh] items-center overflow-hidden pt-28"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 -z-10 aurora-bg" />
      <div className="absolute inset-0 -z-10">
        <HeroCanvas />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-72 bg-gradient-to-b from-transparent to-background"
      />

      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="animate-entry">
          <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium text-mint">
            <span className="relative grid size-1.5 place-items-center">
              <span className="absolute inset-0 animate-ping rounded-full bg-mint/70" />
              <span className="size-1.5 rounded-full bg-mint" />
            </span>
            v4.0 — Autonomous agents are live
          </span>
          <h1
            id="hero-title"
            className="mt-5 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-[5.25rem]"
          >
            Data automation,{" "}
            <span className="text-gradient-gold">re-engineered</span> by AI.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Nocturne deploys autonomous agents across your data plane —
            orchestrating pipelines, observing every decision, and acting in
            real time. The control surface for the next decade of intelligence.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#cta"
              className="magnetic-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-forsythia to-saffron px-5 py-3 text-sm font-semibold text-oceanic"
            >
              Start your free trial
              <IconArrow className="size-4" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-xl border border-arctic/15 px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-arctic/5"
            >
              Watch the platform tour
            </a>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-6">
            {[
              ["99.99%", "uptime SLA"],
              ["38ms", "p50 routing"],
              ["1.4T", "events / mo"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="font-display text-2xl font-bold text-foreground">{v}</dt>
                <dd className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {l}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Dashboard preview */}
        <div className="relative">
          <div className="glass-strong noise-overlay relative rounded-3xl p-4 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.7)]">
            <div className="flex items-center justify-between border-b border-arctic/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-saffron/80" />
                <span className="size-2.5 rounded-full bg-forsythia/80" />
                <span className="size-2.5 rounded-full bg-mint/80" />
              </div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                nocturne · live console
              </p>
              <span className="font-mono text-[10px] text-mint">● live</span>
            </div>
            <div className="grid gap-3 p-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-oceanic/70 p-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Throughput
                </p>
                <p className="mt-1 font-display text-2xl font-bold tabular-nums">
                  1,284,902
                </p>
                <svg viewBox="0 0 200 60" className="mt-2 h-12 w-full">
                  <defs>
                    <linearGradient id="hg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#FFC801" stopOpacity="0.5" />
                      <stop offset="1" stopColor="#FFC801" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 50 L20 38 L40 44 L60 30 L80 36 L100 18 L120 26 L140 14 L160 22 L180 10 L200 18 L200 60 L0 60 Z"
                    fill="url(#hg)"
                  />
                  <path
                    d="M0 50 L20 38 L40 44 L60 30 L80 36 L100 18 L120 26 L140 14 L160 22 L180 10 L200 18"
                    fill="none"
                    stroke="#FFC801"
                    strokeWidth="1.6"
                  />
                </svg>
              </div>
              <div className="rounded-2xl bg-oceanic/70 p-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Agent latency
                </p>
                <p className="mt-1 font-display text-2xl font-bold tabular-nums">
                  38<span className="text-base text-muted-foreground">ms</span>
                </p>
                <div className="mt-2 grid grid-cols-12 items-end gap-1">
                  {[7, 5, 9, 6, 10, 8, 12, 7, 11, 9, 14, 10].map((h, i) => (
                    <span
                      key={i}
                      className="rounded-sm bg-gradient-to-t from-saffron to-forsythia"
                      style={{ height: `${h * 3}px` }}
                    />
                  ))}
                </div>
              </div>
              <div className="rounded-2xl bg-oceanic/70 p-4 sm:col-span-2">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    Active pipelines
                  </p>
                  <span className="font-mono text-[10px] text-mint">12 healthy</span>
                </div>
                <ul className="mt-3 space-y-2 text-xs">
                  {[
                    ["ingest.kafka → embed.v3", "ok", "42ms"],
                    ["fraud.scoring.canary", "ok", "61ms"],
                    ["intent.router.prod", "warn", "104ms"],
                  ].map(([name, status, lat]) => (
                    <li
                      key={name as string}
                      className="flex items-center justify-between rounded-lg border border-arctic/8 px-3 py-2"
                    >
                      <span className="font-mono text-[11px]">{name}</span>
                      <span className="flex items-center gap-2 font-mono text-[10px] text-muted-foreground">
                        <span
                          className={`size-1.5 rounded-full ${
                            status === "ok" ? "bg-mint" : "bg-forsythia"
                          }`}
                        />
                        {lat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <FloatingCard
            className="-left-4 top-10 animate-float"
            title="Decisions / s"
            value="48.2k"
            trend="+12%"
            icon={<IconPulse className="size-4" />}
          />
          <FloatingCard
            className="-right-6 bottom-6 animate-float [animation-delay:-2s]"
            title="Models in registry"
            value="247"
            icon={<IconNeural className="size-4" />}
          />
          <FloatingCard
            className="-right-4 top-2 animate-float [animation-delay:-4s]"
            title="SOC 2 · ISO 27001"
            value="Compliant"
            icon={<IconShield className="size-4" />}
          />
        </div>
      </div>

      <a
        href="#logos"
        aria-label="Scroll to content"
        className="absolute inset-x-0 bottom-6 mx-auto grid w-fit place-items-center text-muted-foreground"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest">scroll</span>
        <span className="mt-2 grid h-9 w-5 place-items-start rounded-full border border-arctic/20 p-1">
          <span className="block h-2 w-0.5 animate-bounce rounded-full bg-forsythia" />
        </span>
      </a>
    </section>
  );
}

/* -------------------- Logos -------------------- */
function Logos() {
  const items = [LogoAcme, LogoNimbus, LogoQuanta, LogoHelix, LogoVertex, LogoOrbit];
  return (
    <section id="logos" aria-label="Trusted by" className="border-y border-arctic/8 py-10">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-center font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Trusted by data teams at
        </p>
        <div className="mt-6 grid grid-cols-2 items-center gap-x-8 gap-y-6 text-mint/70 sm:grid-cols-3 md:grid-cols-6">
          {items.map((Logo, i) => (
            <Logo key={i} className="mx-auto h-5 w-auto opacity-70 transition-opacity hover:opacity-100" />
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- Workflow -------------------- */
function Workflow() {
  const steps = [
    { n: "01", t: "Connect", d: "Stream from Kafka, Postgres, S3, Snowflake, BigQuery — or any HTTP source.", icon: IconGlobe },
    { n: "02", t: "Compose", d: "Build pipelines visually. Branch, fan-out, and version every change.", icon: IconFlow },
    { n: "03", t: "Reason", d: "Agents select models, prompts, and tools per event, with full guardrails.", icon: IconNeural },
    { n: "04", t: "Act", d: "Deliver decisions to your apps, queues, and humans with sub-100ms SLA.", icon: IconSpark },
  ];
  return (
    <section
      id="workflow"
      aria-labelledby="workflow-title"
      className="relative mx-auto w-full max-w-7xl px-6 py-28"
    >
      <header className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-forsythia">Workflow</p>
        <h2 id="workflow-title" className="mt-3 font-display text-4xl font-bold sm:text-5xl">
          From event to <span className="text-gradient-gold">decision</span> in four moves
        </h2>
      </header>
      <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.n} className="glass relative rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-muted-foreground">{s.n}</span>
              <span className="grid size-10 place-items-center rounded-xl bg-oceanic/60 text-forsythia">
                <s.icon className="size-5" />
              </span>
            </div>
            <h3 className="mt-6 font-display text-lg font-semibold">{s.t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            {i < steps.length - 1 && (
              <span
                aria-hidden
                className="absolute right-[-12px] top-1/2 hidden h-px w-6 hairline lg:block"
              />
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

/* -------------------- Stats -------------------- */
function Stats() {
  const items = [
    ["1.4T", "events processed monthly"],
    ["38ms", "median routing latency"],
    ["99.99%", "guaranteed uptime"],
    ["240+", "enterprise customers"],
  ];
  return (
    <section aria-label="By the numbers" className="relative mx-auto w-full max-w-7xl px-6 py-16">
      <div className="glass-strong noise-overlay grid gap-6 rounded-3xl p-10 md:grid-cols-4">
        {items.map(([v, l]) => (
          <div key={l} className="text-center">
            <p className="font-display text-4xl font-bold text-gradient-gold sm:text-5xl">{v}</p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              {l}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* -------------------- Testimonials -------------------- */
function Testimonials() {
  const list = [
    {
      q: "Nocturne replaced six tools and a half-million-dollar internal platform. Our agents ship 4x faster.",
      a: "Priya Anand",
      r: "VP of Data, Vertex Financial",
    },
    {
      q: "The observability is unreal. We replayed a production incident frame-by-frame and shipped a fix in 22 minutes.",
      a: "Marcus Lin",
      r: "Staff Engineer, Helix Bio",
    },
    {
      q: "The only AI runtime our compliance team approved without a single follow-up. That alone bought us a quarter.",
      a: "Anaïs Cohen",
      r: "Head of Platform, Orbit",
    },
  ];
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="relative mx-auto w-full max-w-7xl px-6 py-28"
    >
      <header className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-forsythia">Customers</p>
        <h2 id="testimonials-title" className="mt-3 font-display text-4xl font-bold sm:text-5xl">
          Built for the teams shaping the <span className="text-gradient-gold">frontier</span>
        </h2>
      </header>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {list.map((t) => (
          <figure key={t.a} className="glass flex h-full flex-col rounded-3xl p-7">
            <IconLayers className="size-6 text-forsythia" />
            <blockquote className="mt-4 flex-1 font-display text-lg leading-snug">
              “{t.q}”
            </blockquote>
            <figcaption className="mt-6 border-t border-arctic/8 pt-4">
              <p className="text-sm font-semibold">{t.a}</p>
              <p className="font-mono text-[11px] text-muted-foreground">{t.r}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* -------------------- FAQ -------------------- */
function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(0);
  useEffect(() => {
    if (!ref.current) return;
    setH(open ? ref.current.scrollHeight : 0);
  }, [open]);
  return (
    <div className="glass overflow-hidden rounded-2xl">
      <button
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-3 px-5 py-4 text-left"
      >
        <span className="flex-1 font-display text-base font-semibold">{q}</span>
        <span
          className={`grid size-7 place-items-center rounded-full border border-arctic/15 transition-transform duration-300 ${
            open ? "rotate-45" : ""
          }`}
        >
          <IconPlus className="size-3.5" />
        </span>
      </button>
      <div
        style={{ height: h }}
        className="overflow-hidden transition-[height] duration-300 ease-in-out"
        aria-hidden={!open}
      >
        <div ref={ref} className="px-5 pb-5 text-sm text-muted-foreground">{a}</div>
      </div>
    </div>
  );
}
function FAQ() {
  const items = [
    ["Can I bring my own models?", "Yes — Nocturne registers any model behind an HTTP or gRPC endpoint, including private fine-tunes and hosted inference."],
    ["Do you support on-prem deployment?", "Enterprise plans include a fully isolated control plane and a workerless edge runtime that ships into your VPC."],
    ["How is data handled?", "All payloads are encrypted in transit and at rest with customer-managed keys. Field-level redaction is applied before any model call."],
    ["What about migration?", "We provide a dedicated migration team for Scale and Enterprise. Most teams complete a phased migration in under three weeks."],
  ];
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative mx-auto w-full max-w-3xl px-6 py-28"
    >
      <header className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-forsythia">FAQ</p>
        <h2 id="faq-title" className="mt-3 font-display text-4xl font-bold sm:text-5xl">
          Questions, <span className="text-gradient-gold">answered</span>
        </h2>
      </header>
      <div className="mt-10 grid gap-3">
        {items.map(([q, a]) => (
          <FAQItem key={q} q={q} a={a} />
        ))}
      </div>
    </section>
  );
}

/* -------------------- CTA -------------------- */
function CTA() {
  return (
    <section id="cta" aria-labelledby="cta-title" className="relative mx-auto w-full max-w-7xl px-6 py-20">
      <div className="glass-strong noise-overlay relative overflow-hidden rounded-[2rem] p-10 sm:p-16">
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(80% 60% at 20% 0%, rgba(255,200,1,0.25), transparent 60%), radial-gradient(80% 60% at 100% 100%, rgba(255,153,50,0.18), transparent 55%)",
          }}
        />
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 id="cta-title" className="font-display text-4xl font-bold sm:text-5xl">
              Ship intelligent <span className="text-gradient-gold">automation</span> by Friday.
            </h2>
            <p className="mt-4 max-w-xl text-muted-foreground">
              Spin up your first agent in under five minutes. No credit card. No
              meetings. Just the runtime engineering teams have been asking for.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#"
                className="magnetic-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-forsythia to-saffron px-5 py-3 text-sm font-semibold text-oceanic"
              >
                Start free trial
                <IconArrow className="size-4" />
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-xl border border-arctic/15 px-5 py-3 text-sm font-semibold transition-colors hover:bg-arctic/5"
              >
                Talk to an engineer
              </a>
            </div>
            <ul className="mt-6 flex flex-wrap gap-4 text-xs text-muted-foreground">
              {["14-day trial", "No credit card", "Cancel anytime"].map((c) => (
                <li key={c} className="inline-flex items-center gap-1.5">
                  <IconCheck className="size-3.5 text-mint" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative hidden lg:block">
            <div className="glass rounded-2xl p-5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Quickstart
              </p>
              <pre className="mt-3 overflow-x-auto rounded-xl bg-oceanic/70 p-4 font-mono text-[12px] leading-6 text-mint">
{`$ npx create-nocturne my-agent
✓ provisioning runtime…
✓ binding inference cluster…
✓ deploying to global edge…

→ ready in 4.2s — https://nocturne.dev/console`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------- Footer -------------------- */
function Footer() {
  const cols = [
    ["Platform", ["Overview", "Agents", "Pipelines", "Observability", "Security"]],
    ["Resources", ["Documentation", "Changelog", "Status", "Roadmap", "Brand"]],
    ["Company", ["About", "Customers", "Careers", "Press", "Contact"]],
    ["Legal", ["Terms", "Privacy", "DPA", "Subprocessors", "SOC 2"]],
  ] as const;
  return (
    <footer className="border-t border-arctic/8">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <a href="#top" className="flex items-center gap-2">
            <LogoMark className="size-7" />
            <span className="font-display text-sm font-bold tracking-tight">Nocturne</span>
          </a>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            The runtime for autonomous AI automation. Built in San Francisco,
            Bangalore, and Amsterdam.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-arctic/15 px-3 py-1.5 text-xs text-muted-foreground">
            <span className="size-1.5 rounded-full bg-mint" />
            All systems operational
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {cols.map(([title, items]) => (
            <div key={title}>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {title}
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                {items.map((i) => (
                  <li key={i}>
                    <a href="#" className="text-foreground/85 hover:text-forsythia">
                      {i}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-arctic/8">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-6 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Nocturne Labs, Inc.</p>
          <p className="font-mono">crafted with care · v4.0.1</p>
        </div>
      </div>
    </footer>
  );
}

export { Nav, Hero, Logos, Workflow, Stats, Testimonials, FAQ, CTA, Footer };
