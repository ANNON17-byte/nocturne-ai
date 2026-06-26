import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { activeFeatureStore } from "@/lib/feature-state";
import {
  IconNeural,
  IconPulse,
  IconShield,
  IconFlow,
  IconSpark,
  IconLayers,
  IconPlus,
} from "./icons";

type Feature = {
  title: string;
  body: string;
  icon: (p: React.SVGProps<SVGSVGElement>) => ReactNode;
  // Bento grid column/row spans (desktop)
  span: string;
  visual: ReactNode;
};

const NeuralViz = () => (
  <svg viewBox="0 0 240 120" className="h-full w-full">
    <defs>
      <linearGradient id="nv" x1="0" x2="1">
        <stop offset="0" stopColor="#FFC801" />
        <stop offset="1" stopColor="#FF9932" />
      </linearGradient>
    </defs>
    {[20, 60, 100].map((y) => (
      <circle key={`a${y}`} cx="30" cy={y} r="4" fill="url(#nv)" />
    ))}
    {[20, 40, 60, 80, 100].map((y) => (
      <circle key={`b${y}`} cx="120" cy={y} r="3.5" fill="#D9E8E2" opacity="0.7" />
    ))}
    {[40, 60, 80].map((y) => (
      <circle key={`c${y}`} cx="210" cy={y} r="4" fill="url(#nv)" />
    ))}
    {[20, 60, 100].flatMap((y1) =>
      [20, 40, 60, 80, 100].map((y2) => (
        <line key={`l1-${y1}-${y2}`} x1="30" y1={y1} x2="120" y2={y2} stroke="#D9E8E2" strokeOpacity="0.15" />
      )),
    )}
    {[20, 40, 60, 80, 100].flatMap((y1) =>
      [40, 60, 80].map((y2) => (
        <line key={`l2-${y1}-${y2}`} x1="120" y1={y1} x2="210" y2={y2} stroke="#FFC801" strokeOpacity="0.18" />
      )),
    )}
  </svg>
);

const PulseViz = () => (
  <svg viewBox="0 0 240 120" className="h-full w-full">
    <path
      d="M0 60 H40 L52 30 L72 90 L92 40 L112 70 L132 50 L240 60"
      stroke="#FFC801"
      strokeWidth="2"
      fill="none"
    />
    <path
      d="M0 60 H40 L52 30 L72 90 L92 40 L112 70 L132 50 L240 60"
      stroke="#FF9932"
      strokeWidth="6"
      strokeOpacity="0.18"
      fill="none"
    />
  </svg>
);

const FlowViz = () => (
  <svg viewBox="0 0 240 120" className="h-full w-full">
    {[
      [20, 20, "Ingest"],
      [110, 20, "Transform"],
      [200, 20, "Score"],
      [20, 80, "Route"],
      [110, 80, "Decide"],
      [200, 80, "Deliver"],
    ].map(([x, y, l]) => (
      <g key={l as string}>
        <rect x={x as number} y={y as number} width="32" height="22" rx="5" fill="#172B36" stroke="#D9E8E2" strokeOpacity="0.25" />
        <text x={(x as number) + 16} y={(y as number) + 14} textAnchor="middle" fontSize="7" fill="#D9E8E2" fontFamily="JetBrains Mono">{l as string}</text>
      </g>
    ))}
    <path d="M52 31 H110 M142 31 H200 M52 91 H110 M142 91 H200 M36 42 V80 M126 42 V80 M216 42 V80" stroke="#FFC801" strokeOpacity="0.5" strokeDasharray="3 3" />
  </svg>
);

const ShieldViz = () => (
  <svg viewBox="0 0 240 120" className="h-full w-full">
    <g transform="translate(95 10)">
      <path d="M25 0 L50 8 V44 C50 60 38 70 25 76 C12 70 0 60 0 44 V8 Z" fill="#172B36" stroke="#FFC801" />
      <path d="M15 38 L22 46 L36 28" stroke="#FFC801" strokeWidth="2.5" fill="none" />
    </g>
    <g fontFamily="JetBrains Mono" fontSize="8" fill="#D9E8E2" opacity="0.7">
      <text x="20" y="105">SOC2</text>
      <text x="70" y="105">HIPAA</text>
      <text x="125" y="105">ISO 27001</text>
      <text x="190" y="105">GDPR</text>
    </g>
  </svg>
);

const SparkViz = () => (
  <svg viewBox="0 0 240 120" className="h-full w-full">
    {Array.from({ length: 40 }).map((_, i) => (
      <circle
        key={i}
        cx={(i * 6) + 4}
        cy={60 + Math.sin(i * 0.5) * 28}
        r={1.8}
        fill={i % 3 === 0 ? "#FFC801" : "#D9E8E2"}
        opacity={0.8 - (i % 5) * 0.1}
      />
    ))}
  </svg>
);

const LayersViz = () => (
  <svg viewBox="0 0 240 120" className="h-full w-full">
    {[0, 14, 28].map((d, i) => (
      <path
        key={i}
        d={`M${30 + d} ${30 + d} H${190 - d} V${90 - d} H${30 + d} Z`}
        fill="none"
        stroke={i === 0 ? "#FFC801" : "#D9E8E2"}
        strokeOpacity={i === 0 ? 1 : 0.3}
      />
    ))}
  </svg>
);

const FEATURES: Feature[] = [
  {
    title: "Autonomous neural routing",
    body: "Agents reason over your topology and route work to the most efficient compute, model, and region — in milliseconds.",
    icon: IconNeural,
    span: "lg:col-span-2 lg:row-span-2",
    visual: <NeuralViz />,
  },
  {
    title: "Realtime observability",
    body: "Every token, span, and decision streamed to a single timeline. Replay incidents with full causal context.",
    icon: IconPulse,
    span: "lg:col-span-2",
    visual: <PulseViz />,
  },
  {
    title: "Pipeline orchestration",
    body: "Compose multi-step pipelines visually. Branch, fan-out, retry — with deterministic, versioned execution.",
    icon: IconFlow,
    span: "lg:col-span-2",
    visual: <FlowViz />,
  },
  {
    title: "Zero-trust security",
    body: "Customer-managed keys, scoped tokens, and field-level redaction by default. Compliance built in, not bolted on.",
    icon: IconShield,
    span: "lg:col-span-2",
    visual: <ShieldViz />,
  },
  {
    title: "Adaptive fine-tuning",
    body: "Continuously fine-tune from production traces. Promote candidates with one-click canary releases.",
    icon: IconSpark,
    span: "lg:col-span-2",
    visual: <SparkViz />,
  },
  {
    title: "Composable model registry",
    body: "Catalog, version, and govern every model — open, proprietary, or in-house — behind one runtime.",
    icon: IconLayers,
    span: "lg:col-span-2",
    visual: <LayersViz />,
  },
];

function useBreakpoint() {
  // Returns "mobile" | "desktop"
  const [bp, setBp] = useState<"mobile" | "desktop">(() =>
    typeof window === "undefined" || window.innerWidth >= 1024 ? "desktop" : "mobile",
  );
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const onChange = () => setBp(mql.matches ? "desktop" : "mobile");
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);
  return bp;
}

function BentoCard({ index, feature }: { index: number; feature: Feature }) {
  const active = useSyncExternalStore(
    activeFeatureStore.subscribe,
    activeFeatureStore.get,
    activeFeatureStore.get,
  );
  const Icon = feature.icon;
  const isActive = active === index;
  return (
    <article
      tabIndex={0}
      onMouseEnter={() => activeFeatureStore.set(index)}
      onFocus={() => activeFeatureStore.set(index)}
      className={`group relative flex flex-col overflow-hidden rounded-3xl p-6 transition-all duration-300 ${
        feature.span
      } ${isActive ? "ring-1 ring-forsythia/60" : "ring-1 ring-transparent"} glass hover:-translate-y-1`}
      aria-current={isActive}
    >
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-oceanic/60 text-forsythia">
          <Icon className="size-5" />
        </span>
        <h3 className="font-display text-base font-semibold">{feature.title}</h3>
      </div>
      <p className="mt-3 max-w-[42ch] text-sm text-muted-foreground">{feature.body}</p>
      <div className="relative mt-5 flex-1 rounded-2xl bg-oceanic/40 p-3">
        <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(120%_80%_at_50%_0%,rgba(255,200,1,0.10),transparent_60%)]" />
        <div className="relative h-full min-h-[120px]">{feature.visual}</div>
      </div>
      <div
        className={`pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300 ${
          isActive ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "linear-gradient(135deg, rgba(255,200,1,0.18), transparent 60%)",
        }}
      />
    </article>
  );
}

function AccordionItem({ index, feature }: { index: number; feature: Feature }) {
  const active = useSyncExternalStore(
    activeFeatureStore.subscribe,
    activeFeatureStore.get,
    activeFeatureStore.get,
  );
  const open = active === index;
  const Icon = feature.icon;
  const contentRef = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(0);
  useEffect(() => {
    if (!contentRef.current) return;
    setH(open ? contentRef.current.scrollHeight : 0);
  }, [open]);
  return (
    <div className="glass overflow-hidden rounded-2xl">
      <button
        aria-expanded={open}
        onClick={() => activeFeatureStore.set(open ? -1 : index)}
        className="flex w-full items-center gap-3 px-4 py-4 text-left"
      >
        <span className="grid size-9 place-items-center rounded-lg bg-oceanic/60 text-forsythia">
          <Icon className="size-4" />
        </span>
        <span className="flex-1 font-display text-sm font-semibold">
          {feature.title}
        </span>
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
        <div ref={contentRef} className="px-4 pb-5">
          <p className="text-sm text-muted-foreground">{feature.body}</p>
          <div className="mt-3 rounded-xl bg-oceanic/40 p-3">
            <div className="h-[100px]">{feature.visual}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FeatureShowcase() {
  const bp = useBreakpoint();
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="relative mx-auto w-full max-w-7xl px-6 py-28"
    >
      <header className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-forsythia">
          Platform
        </p>
        <h2
          id="features-title"
          className="mt-3 font-display text-4xl font-bold sm:text-5xl"
        >
          One runtime for every <span className="text-gradient-gold">AI workload</span>
        </h2>
        <p className="mt-4 text-muted-foreground">
          A unified surface for orchestration, observability, security, and
          model lifecycle — engineered for the next decade of automation.
        </p>
      </header>

      {bp === "desktop" ? (
        <div className="mt-12 grid auto-rows-[minmax(220px,auto)] gap-5 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <BentoCard key={f.title} index={i} feature={f} />
          ))}
        </div>
      ) : (
        <div className="mt-10 grid gap-3">
          {FEATURES.map((f, i) => (
            <AccordionItem key={f.title} index={i} feature={f} />
          ))}
        </div>
      )}
    </section>
  );
}
