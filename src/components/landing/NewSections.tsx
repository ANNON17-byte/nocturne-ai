import { useEffect, useState } from "react";
import {
  IconCube,
  IconGear,
  IconShield,
  IconSpark,
  IconTrendUp,
  IconLink,
  IconGlobe,
  IconCheck,
  IconPulse,
  IconLayers,
  IconFlow
} from "./icons";

/** Helper hook for fluctuating values */
function useFluctuatingNumber(
  initial: number,
  min: number,
  max: number,
  interval: number = 2000
) {
  const [val, setVal] = useState(initial);
  useEffect(() => {
    const timer = setInterval(() => {
      setVal((v) => {
        const change = (Math.random() - 0.5) * (max - min) * 0.1;
        let next = v + change;
        if (next < min) next = min;
        if (next > max) next = max;
        return next;
      });
    }, interval);
    return () => clearInterval(timer);
  }, [min, max, interval]);
  return val;
}

/* -------------------------------------------------------------------------- */
/*                                CAPABILITIES                                */
/* -------------------------------------------------------------------------- */

export function Capabilities() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize(); // Initial state capture
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const items = [
    {
      id: 0,
      title: "Universal Connectors",
      tag: "200+ Sources",
      desc: "200+ pre-built connectors with auto-schema discovery. From Postgres to Kafka to S3 — connect in seconds, not sprints.",
      icon: <IconCube className="size-5" />,
      colSpan: "md:col-span-2",
      tagClasses: "text-forsythia bg-forsythia/10",
      iconClasses: "text-forsythia"
    },
    {
      id: 1,
      title: "AI SQL Generation",
      tag: "GPT-class models",
      desc: "Describe what you want. Get optimized, tested SQL.",
      icon: <IconGear className="size-5" />,
      colSpan: "",
      tagClasses: "text-forsythia bg-forsythia/10",
      iconClasses: "text-forsythia"
    },
    {
      id: 2,
      title: "SOC 2 Type II",
      tag: "Audited",
      desc: "Enterprise security baked in.",
      icon: <IconShield className="size-5" />,
      colSpan: "",
      tagClasses: "text-arctic bg-arctic/10",
      iconClasses: "text-arctic"
    },
    {
      id: 3,
      title: "Real-time Streaming",
      tag: "1M+ Events/sec",
      desc: "Process millions of events per second with sub-second latency. Backed by a distributed streaming engine built for 99.99% uptime.",
      icon: <IconSpark className="size-5" />,
      colSpan: "md:col-span-2",
      tagClasses: "text-forsythia bg-forsythia/10",
      iconClasses: "text-forsythia"
    },
    {
      id: 4,
      title: "Cost Optimization",
      tag: "Save up to 60%",
      desc: "Auto-tune warehouse sizing and caching.",
      icon: <IconTrendUp className="size-5" />,
      colSpan: "md:col-span-2",
      tagClasses: "text-saffron bg-saffron/10",
      iconClasses: "text-saffron"
    },
    {
      id: 5,
      title: "Column-level Security",
      tag: "Zero-trust",
      desc: "PII detection and masking by default.",
      icon: <IconLink className="size-5" />,
      colSpan: "",
      tagClasses: "text-arctic bg-arctic/10",
      iconClasses: "text-arctic"
    },
    {
      id: 6,
      title: "Multi-cloud",
      tag: "4 Regions",
      desc: "AWS, GCP, Azure — and on-prem.",
      icon: <IconGlobe className="size-5" />,
      colSpan: "md:col-span-1",
      tagClasses: "text-forsythia bg-forsythia/10",
      iconClasses: "text-forsythia"
    }
  ];

  return (
    <section className="relative mx-auto flex w-[min(1180px,calc(100%-1.5rem))] flex-col gap-12 py-24">
      <div className="flex flex-col gap-4 max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-arctic/10 bg-arctic/5 px-3 py-1 text-xs font-medium text-arctic w-fit uppercase tracking-wider">
          <IconLayers className="size-3.5" /> Capabilities
        </div>
        <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-foreground">
          A complete platform, <br />
          <span className="text-gradient-gold">not a patchwork.</span>
        </h2>
        <p className="text-muted-foreground text-lg">
          Every capability you need to build, ship, and operate data pipelines
          at scale — unified in one cohesive system.
        </p>
      </div>

      <div className={`grid gap-4 md:gap-6 ${isMobile ? "grid-cols-1" : "md:grid-cols-2 lg:grid-cols-3"}`}>
        {items.map((item) => {
          const isActive = activeIndex === item.id;
          // Apply active styling states strictly bound to local state.
          const borderStyle = (isActive && isMobile) ? "border-forsythia/30 bg-white/[0.04] shadow-[0_8px_30px_rgba(255,200,1,0.05)]" : "border-arctic/10";
          const hoverStyle = !isMobile ? "hover:-translate-y-1 hover:bg-white/[0.02] hover:shadow-[0_8px_30px_rgba(255,200,1,0.05)] hover:border-forsythia/30" : "";
          
          return (
            <div
              key={item.id}
              onClick={() => isMobile && setActiveIndex(isActive ? null : item.id)}
              onMouseEnter={() => !isMobile && setActiveIndex(item.id)}
              className={`glass-strong rounded-2xl p-6 flex flex-col relative group transition-all duration-[200ms] ease-out cursor-pointer md:cursor-default ${isMobile ? "" : item.colSpan} ${borderStyle} ${hoverStyle}`}
            >
              <div className={`absolute top-6 right-6 text-[10px] uppercase font-mono tracking-widest px-2 py-1 rounded-md transition-all duration-[200ms] ease-out ${item.tagClasses}`}>
                {item.tag}
              </div>
              
              <div className="flex items-center gap-4 relative z-10">
                <div className={`size-10 rounded-xl bg-oceanic/50 border border-arctic/10 flex items-center justify-center transition-all duration-[200ms] ease-out ${item.iconClasses} ${(!isMobile || isActive) ? 'scale-110 drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]' : ''}`}>
                  {item.icon}
                </div>
                {/* On mobile, title sits next to icon. On desktop, we want it below in the layout structure typically, but flex-row is fine! */}
                <h3 className={`text-lg font-bold font-display transition-colors duration-[200ms] ease-out ${(isActive && isMobile) ? "text-forsythia" : "text-foreground"}`}>
                  {item.title}
                </h3>
              </div>

              {/* Accordion Body with Native CSS grid-rows transition (WAAPI style native CSS) */}
              <div
                className={`grid transition-[grid-template-rows,opacity,margin] duration-[400ms] ease-in-out ${
                  (!isMobile || isActive) ? "grid-rows-[1fr] opacity-100 mt-6" : "grid-rows-[0fr] opacity-0 mt-0"
                }`}
              >
                <div className="overflow-hidden min-h-0">
                  <p className="text-muted-foreground text-sm">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  WORKFLOW                                  */
/* -------------------------------------------------------------------------- */

export function Workflow() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((s) => (s + 1) % 5);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative mx-auto flex w-[min(1180px,calc(100%-1.5rem))] flex-col md:flex-row gap-12 py-24 items-center">
      <div className="flex-1 flex flex-col gap-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-arctic/10 bg-arctic/5 px-3 py-1 text-xs font-medium text-arctic w-fit uppercase tracking-wider">
          <IconPulse className="size-3.5" /> Workflow
        </div>
        <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-foreground">
          From source to <br />
          sink in <span className="text-gradient-gold">four steps.</span>
        </h2>
        <p className="text-muted-foreground text-lg mb-8">
          A workflow designed for engineers who want power without ceremony. Connect, describe, deploy, and observe — all from one pane of glass.
        </p>

        <div className="relative border-l border-arctic/20 ml-4 space-y-8 pb-8">
          {[
            "Connect & Describe",
            "Compile & Test",
            "Orchestrate with smart DAGs",
            "Observe & govern"
          ].map((title, i) => (
            <div key={i} className="relative pl-8 group cursor-pointer" onMouseEnter={() => setStep(i)}>
              <div
                className={`absolute -left-[17px] top-1 size-8 rounded-full border-2 bg-background flex items-center justify-center font-mono text-[10px] transition-colors duration-500 ${
                  step >= i ? "border-forsythia text-forsythia shadow-[0_0_10px_rgba(255,200,1,0.3)]" : "border-arctic/20 text-muted-foreground group-hover:border-arctic/50"
                }`}
              >
                0{i + 1}
              </div>
              <h4
                className={`text-lg font-display font-semibold transition-colors duration-500 ${
                  step >= i ? "text-foreground" : "text-muted-foreground group-hover:text-foreground/80"
                }`}
              >
                {title}
              </h4>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 w-full max-w-lg group">
        <div className="glass-strong rounded-2xl overflow-hidden border border-arctic/10 shadow-elevated transition-all duration-500 group-hover:-translate-y-2 group-hover:border-forsythia/30 group-hover:shadow-[0_15px_40px_rgba(255,200,1,0.1)]">
          {/* Terminal Header */}
          <div className="flex items-center px-4 py-3 bg-black/40 border-b border-arctic/10 transition-colors group-hover:bg-black/60">
            <div className="flex gap-2">
              <div className="size-3 rounded-full bg-destructive/80 transition-transform hover:scale-125" />
              <div className="size-3 rounded-full bg-forsythia/80 transition-transform hover:scale-125" />
              <div className="size-3 rounded-full bg-mint/80 transition-transform hover:scale-125" />
            </div>
            <div className="flex-1 text-center font-mono text-[10px] text-muted-foreground group-hover:text-foreground/80 transition-colors">
              neuralflow — zsh — v3.2.0
            </div>
          </div>
          {/* Terminal Body */}
          <div className="p-6 font-mono text-sm space-y-4 min-h-[250px] bg-black/20">
            <div className="text-forsythia flex items-center gap-2 text-xs">
              <IconSpark className="size-3" /> STEP 0{Math.max(1, step)}
            </div>
            <div className="text-foreground">
              <span className="text-muted-foreground">{"> "}</span>
              "join users with events, aggregate by day, mask PII"
            </div>
            
            <div className={`space-y-2 transition-opacity duration-500 ${step >= 1 ? "opacity-100" : "opacity-0"}`}>
              <div className="flex items-center gap-2 text-mint">
                <IconCheck className="size-4" />
                <span className="text-foreground">generated: <span className="text-mint">transform.sql</span></span>
              </div>
              <div className="flex items-center gap-2 text-mint">
                <IconCheck className="size-4" />
                <span className="text-foreground">3 tests proposed</span>
              </div>
              <div className="flex items-center gap-2 text-mint">
                <IconCheck className="size-4" />
                <span className="text-foreground">PII columns detected: 2</span>
              </div>
            </div>

            <div className={`pt-4 text-forsythia text-xs flex items-center gap-2 transition-opacity duration-500 ${step >= 2 ? "opacity-100" : "opacity-0"}`}>
              <IconCheck className="size-3" /> Ready for next step →
            </div>

            <div className="flex gap-2 mt-8">
              {[0, 1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`h-1 flex-1 rounded-full transition-colors duration-500 ${
                    s <= step ? "bg-forsythia" : "bg-arctic/10"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  PLATFORM                                  */
/* -------------------------------------------------------------------------- */

export function Platform() {
  const [dataPoints, setDataPoints] = useState<number[]>(Array.from({ length: 20 }, () => 50));

  useEffect(() => {
    const timer = setInterval(() => {
      setDataPoints((prev) => {
        const last = prev[prev.length - 1];
        const next = Math.max(20, Math.min(80, last + (Math.random() - 0.5) * 30));
        return [...prev.slice(1), next];
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Generate SVG path for the chart
  const pathData = dataPoints.reduce((acc, val, i) => {
    const x = (i / (dataPoints.length - 1)) * 100;
    const y = 100 - val;
    return acc === "" ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
  }, "");

  return (
    <section className="relative mx-auto flex w-[min(1180px,calc(100%-1.5rem))] flex-col gap-12 py-24 items-center">
      <div className="flex flex-col items-center text-center gap-4 max-w-2xl">
        <div className="text-[10px] uppercase font-mono tracking-widest text-forsythia">
          Platform
        </div>
        <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-foreground">
          One runtime for every <span className="text-gradient-gold">AI workload</span>
        </h2>
        <p className="text-muted-foreground text-lg">
          A unified surface for orchestration, observability, security, and model lifecycle —
          engineered for the next decade of automation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {/* Routing Card */}
        <div className="glass-strong rounded-2xl p-6 flex flex-col gap-4 overflow-hidden relative min-h-[360px] group transition-all duration-500 hover:-translate-y-2 hover:border-forsythia/30 hover:shadow-[0_15px_40px_rgba(255,200,1,0.15)] hover:bg-white/[0.02]">
          <div className="flex items-center gap-3 mb-2">
            <IconFlow className="size-5 text-forsythia shrink-0 transition-transform group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(255,200,1,0.6)]" />
            <h3 className="font-display font-bold text-lg group-hover:text-forsythia transition-colors">Autonomous neural routing</h3>
          </div>
          <p className="text-muted-foreground text-sm max-w-sm relative z-10 group-hover:text-foreground/80 transition-colors">
            Agents reason over your topology and route work to the most efficient compute, model, and region — in milliseconds.
          </p>
          
          {/* Animated nodes visual */}
          <div className="absolute -bottom-10 -right-10 w-full h-full opacity-40 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
            <svg viewBox="0 0 200 200" className="w-full h-full" style={{ filter: "drop-shadow(0 0 10px rgba(255,200,1,0.5))" }}>
              <path d="M 50 150 L 150 50 M 50 150 L 150 150 M 150 50 L 150 150" stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="none" className="group-hover:stroke-[rgba(255,200,1,0.3)] transition-colors duration-500" />
              <circle cx="50" cy="150" r="4" fill="var(--forsythia)" className="animate-pulse" />
              <circle cx="150" cy="50" r="4" fill="var(--mint)" className="animate-pulse" style={{ animationDelay: "1s" }} />
              <circle cx="150" cy="150" r="4" fill="var(--saffron)" className="animate-pulse" style={{ animationDelay: "2s" }} />
              
              <circle r="2" fill="#fff" className="group-hover:fill-forsythia transition-colors">
                <animateMotion dur="3s" repeatCount="indefinite" path="M 50 150 L 150 50" />
              </circle>
              <circle r="2" fill="#fff" className="group-hover:fill-mint transition-colors">
                <animateMotion dur="2.5s" repeatCount="indefinite" path="M 150 50 L 150 150" />
              </circle>
            </svg>
          </div>
        </div>

        {/* Observability Card */}
        <div className="glass-strong rounded-2xl p-6 flex flex-col gap-4 overflow-hidden relative min-h-[360px] group transition-all duration-500 hover:-translate-y-2 hover:border-mint/40 hover:shadow-[0_15px_40px_rgba(0,255,150,0.15)] hover:bg-white/[0.02]">
          <div className="flex items-center gap-3 mb-2">
            <IconPulse className="size-5 text-mint shrink-0 transition-transform group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(0,255,150,0.6)]" />
            <h3 className="font-display font-bold text-lg group-hover:text-mint transition-colors">Realtime observability</h3>
          </div>
          <p className="text-muted-foreground text-sm max-w-sm relative z-10 group-hover:text-foreground/80 transition-colors">
            Every token, span, and decision streamed to a single timeline. Replay incidents with full causal context.
          </p>
          
          <div className="absolute bottom-6 left-6 right-6 h-32 bg-background/50 rounded-xl border border-arctic/10 overflow-hidden flex items-end group-hover:border-mint/30 transition-colors duration-500">
            <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" className="overflow-visible">
              {/* Gradient Fill */}
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--mint)" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="var(--mint)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d={`${pathData} L 100 100 L 0 100 Z`}
                fill="url(#chartGradient)"
                className="opacity-50 group-hover:opacity-100 transition-opacity duration-500"
              />
              <path
                d={pathData}
                fill="none"
                stroke="var(--mint)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="group-hover:stroke-mint group-hover:drop-shadow-[0_0_4px_rgba(0,255,150,0.8)] transition-all duration-500"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                OBSERVABILITY                               */
/* -------------------------------------------------------------------------- */

export function Observability() {
  const pipelines = Math.floor(useFluctuatingNumber(2223, 2200, 2250, 3000));
  const rows = useFluctuatingNumber(127.1, 120, 135, 1500).toFixed(1);
  const latency = Math.floor(useFluctuatingNumber(39, 30, 50, 1000));
  const cost = Math.floor(useFluctuatingNumber(43, 40, 50, 5000));

  // Generate random bars for throughput chart
  const [bars, setBars] = useState<number[]>(Array.from({ length: 24 }, () => Math.random() * 60 + 20));
  useEffect(() => {
    const timer = setInterval(() => {
      setBars(prev => [...prev.slice(1), Math.random() * 60 + 20]);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative mx-auto flex w-[min(1180px,calc(100%-1.5rem))] flex-col gap-12 py-24 items-center">
      <div className="flex flex-col gap-4 max-w-2xl w-full">
        <div className="inline-flex items-center gap-2 rounded-full border border-forsythia/10 bg-forsythia/5 px-3 py-1 text-xs font-medium text-forsythia w-fit uppercase tracking-wider">
          <IconPulse className="size-3.5" /> Observability
        </div>
        <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-foreground">
          One pane of glass. <br />
          <span className="text-gradient-gold">Total visibility.</span>
        </h2>
        <p className="text-muted-foreground text-lg">
          Lineage, metrics, costs, and anomalies — unified in a single, fast dashboard. Drill from a failed SLA to the offending SQL in two clicks.
        </p>
      </div>

      <div className="w-full glass-strong rounded-2xl border border-arctic/10 overflow-hidden shadow-elevated transition-all duration-500 hover:border-mint/20 hover:shadow-[0_20px_50px_rgba(0,255,150,0.1)]">
        {/* Browser Top Bar */}
        <div className="flex items-center px-4 py-3 bg-black/40 border-b border-arctic/10 justify-between">
          <div className="flex gap-2">
            <div className="size-3 rounded-full bg-destructive/80 transition-transform hover:scale-125 cursor-pointer" />
            <div className="size-3 rounded-full bg-forsythia/80 transition-transform hover:scale-125 cursor-pointer" />
            <div className="size-3 rounded-full bg-mint/80 transition-transform hover:scale-125 cursor-pointer" />
          </div>
          <div className="px-4 py-1 rounded-full bg-background/50 border border-arctic/10 text-xs font-mono text-muted-foreground transition-colors hover:bg-background/80 hover:text-foreground">
            app.neuralflow.io/dashboard
          </div>
          <div className="flex items-center gap-2 text-mint text-xs font-medium font-mono">
            <div className="size-2 bg-mint rounded-full animate-pulse shadow-[0_0_8px_rgba(0,255,150,0.8)]" /> Live
          </div>
        </div>
        
        {/* Dashboard Tabs */}
        <div className="flex gap-6 px-6 pt-4 border-b border-arctic/10 text-sm font-medium text-muted-foreground bg-background/30">
          <div className="pb-3 border-b-2 border-forsythia text-foreground">Overview</div>
          <div className="pb-3 border-b-2 border-transparent hover:text-foreground hover:border-arctic/30 transition-all cursor-pointer">Pipelines</div>
          <div className="pb-3 border-b-2 border-transparent hover:text-foreground hover:border-arctic/30 transition-all cursor-pointer">Lineage</div>
          <div className="pb-3 border-b-2 border-transparent hover:text-foreground hover:border-arctic/30 transition-all cursor-pointer">Cost</div>
        </div>

        {/* Dashboard Content */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-4 bg-background/30">
          
          {/* KPI Cards */}
          <div className="glass rounded-xl p-4 flex flex-col gap-2 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.04] hover:border-arctic/30 hover:shadow-[0_4px_15px_rgba(255,255,255,0.02)] group">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono text-muted-foreground uppercase group-hover:text-foreground/70 transition-colors">Pipelines</span>
              <span className="text-[10px] font-mono text-mint">+12.4%</span>
            </div>
            <div className="text-3xl font-display font-bold group-hover:text-mint transition-colors">{pipelines.toLocaleString()}</div>
          </div>
          
          <div className="glass rounded-xl p-4 flex flex-col gap-2 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.04] hover:border-arctic/30 hover:shadow-[0_4px_15px_rgba(255,255,255,0.02)] group">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono text-muted-foreground uppercase group-hover:text-foreground/70 transition-colors">Rows / Sec</span>
              <span className="text-[10px] font-mono text-mint">+8.2%</span>
            </div>
            <div className="text-3xl font-display font-bold group-hover:text-mint transition-colors">{rows}k</div>
          </div>

          <div className="glass rounded-xl p-4 flex flex-col gap-2 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.04] hover:border-arctic/30 hover:shadow-[0_4px_15px_rgba(255,255,255,0.02)] group">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono text-muted-foreground uppercase group-hover:text-foreground/70 transition-colors">P99 Latency</span>
              <span className="text-[10px] font-mono text-forsythia">-4ms</span>
            </div>
            <div className="text-3xl font-display font-bold group-hover:text-forsythia transition-colors">{latency}ms</div>
          </div>

          <div className="glass rounded-xl p-4 flex flex-col gap-2 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.04] hover:border-arctic/30 hover:shadow-[0_4px_15px_rgba(255,255,255,0.02)] group">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono text-muted-foreground uppercase group-hover:text-foreground/70 transition-colors">Cost / Day</span>
              <span className="text-[10px] font-mono text-mint">-18%</span>
            </div>
            <div className="text-3xl font-display font-bold group-hover:text-mint transition-colors">${cost}</div>
          </div>

          {/* Main Chart */}
          <div className="glass rounded-xl p-6 md:col-span-3 flex flex-col gap-4 min-h-[250px] transition-all duration-300 hover:bg-white/[0.04] hover:border-arctic/30 group">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-bold text-sm group-hover:text-forsythia transition-colors">Throughput - last 24h</h4>
                <p className="text-xs text-muted-foreground">Rows processed per minute</p>
              </div>
              <div className="flex gap-4 text-xs font-mono">
                <span className="flex items-center gap-1"><div className="size-2 bg-forsythia rounded-full" /> Ingested</span>
                <span className="flex items-center gap-1"><div className="size-2 bg-saffron rounded-full" /> Transformed</span>
              </div>
            </div>
            <div className="flex-1 flex items-end gap-1 mt-4">
              {bars.map((h, i) => (
                <div key={i} className="flex-1 rounded-t-sm hover:opacity-100 transition-all cursor-pointer" style={{ height: `${h}%`, background: "linear-gradient(to top, var(--oceanic), var(--forsythia))", opacity: 0.8 }} />
              ))}
            </div>
          </div>

          {/* Active Pipelines */}
          <div className="glass rounded-xl p-6 flex flex-col gap-4 transition-all duration-300 hover:bg-white/[0.04] hover:border-arctic/30 group">
            <div className="flex justify-between items-center">
              <h4 className="font-bold text-sm group-hover:text-forsythia transition-colors">Active pipelines</h4>
              <span className="text-[10px] font-mono text-muted-foreground uppercase">Overview</span>
            </div>
            <div className="flex flex-col gap-4 mt-2">
              {[
                { name: "events.enriched", status: "RUNNING", progress: 80 },
                { name: "users.dim", status: "RUNNING", progress: 40 },
                { name: "orders.agg", status: "QUEUED", progress: 0, color: "text-muted-foreground" },
                { name: "logs.parse", status: "RUNNING", progress: 95 }
              ].map((p, i) => (
                <div key={i} className="flex flex-col gap-1.5 p-1 rounded hover:bg-white/5 transition-colors cursor-pointer">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-foreground">{p.name}</span>
                    <span className={p.color || "text-forsythia"}>{p.status}</span>
                  </div>
                  <div className="h-1 w-full bg-background/50 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-gold rounded-full" style={{ width: `${p.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Anomaly Feed */}
          <div className="glass rounded-xl p-6 md:col-span-2 flex flex-col gap-4 transition-all duration-300 hover:bg-white/[0.04] hover:border-arctic/30 group">
            <div className="flex items-center gap-2">
              <IconPulse className="size-4 text-forsythia transition-transform group-hover:scale-110" />
              <h4 className="font-bold text-sm group-hover:text-forsythia transition-colors">Anomaly feed</h4>
            </div>
            <div className="flex flex-col gap-4 mt-2">
              <div className="flex gap-3 text-sm p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer">
                <div className="size-2 rounded-full bg-saffron mt-1.5 shrink-0 shadow-[0_0_8px_rgba(255,150,50,0.8)]" />
                <div>
                  <span className="font-mono text-foreground">orders.agg:</span> row count +24% above baseline
                  <div className="text-xs text-muted-foreground mt-0.5">2m ago</div>
                </div>
              </div>
              <div className="flex gap-3 text-sm p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer">
                <div className="size-2 rounded-full bg-arctic mt-1.5 shrink-0 shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                <div>
                  <span className="font-mono text-foreground">events.enriched:</span> schema drift detected
                  <div className="text-xs text-muted-foreground mt-0.5">18m ago</div>
                </div>
              </div>
            </div>
          </div>

          {/* SLA Health */}
          <div className="glass rounded-xl p-6 md:col-span-2 flex flex-col gap-4 transition-all duration-300 hover:bg-white/[0.04] hover:border-arctic/30 group">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <IconShield className="size-4 text-mint transition-transform group-hover:scale-110" />
                <h4 className="font-bold text-sm group-hover:text-mint transition-colors">SLA health</h4>
              </div>
              <span className="text-[10px] font-mono text-muted-foreground uppercase">30-day window</span>
            </div>
            <div className="flex justify-around items-center mt-4">
              {[
                { label: "FRESHNESS", val: "99.98" },
                { label: "COMPLETENESS", val: "99.94" },
                { label: "ACCURACY", val: "99.91" },
              ].map((sla, i) => (
                <div key={i} className="flex flex-col items-center gap-2 group/sla cursor-pointer">
                  <div className="size-16 rounded-full border-2 border-forsythia flex items-center justify-center font-display font-bold text-sm relative transition-all group-hover/sla:scale-110 group-hover/sla:text-forsythia group-hover/sla:shadow-[0_0_15px_rgba(255,200,1,0.3)]">
                    {/* Simplified donut */}
                    <svg className="absolute inset-0 size-full transform -rotate-90">
                      <circle cx="32" cy="32" r="30" stroke="var(--forsythia)" strokeWidth="2" fill="none" strokeDasharray="188" strokeDashoffset="2" className="group-hover/sla:stroke-[rgba(255,200,1,0.8)] transition-colors" />
                    </svg>
                    {sla.val}%
                  </div>
                  <span className="text-[9px] font-mono text-muted-foreground tracking-widest group-hover/sla:text-foreground transition-colors">{sla.label}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
