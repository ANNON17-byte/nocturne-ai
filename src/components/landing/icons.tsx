import type { SVGProps } from "react";

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function LogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props} viewBox="0 0 32 32" width={32} height={32}>
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFC801" />
          <stop offset="1" stopColor="#FF9932" />
        </linearGradient>
      </defs>
      <path
        d="M16 3 L27 9 V23 L16 29 L5 23 V9 Z"
        stroke="url(#lg)"
        strokeWidth={1.8}
      />
      <path d="M11 11 L21 21 M11 21 L21 11" stroke="url(#lg)" strokeWidth={1.6} />
      <circle cx="16" cy="16" r="2.4" fill="url(#lg)" stroke="none" />
    </svg>
  );
}

export const IconNeural = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <circle cx="5" cy="6" r="1.6" />
    <circle cx="5" cy="18" r="1.6" />
    <circle cx="12" cy="12" r="1.6" />
    <circle cx="19" cy="6" r="1.6" />
    <circle cx="19" cy="18" r="1.6" />
    <path d="M6.4 6.6 L10.6 11.3 M6.4 17.4 L10.6 12.7 M13.4 11.3 L17.6 6.6 M13.4 12.7 L17.6 17.4" />
  </svg>
);

export const IconPulse = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M2 12 H6 L8 6 L12 18 L14 10 L16 14 H22" />
  </svg>
);

export const IconShield = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M12 3 L20 6 V12 C20 17 16.5 20.5 12 22 C7.5 20.5 4 17 4 12 V6 Z" />
    <path d="M9 12 L11 14 L15 10" />
  </svg>
);

export const IconFlow = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <rect x="3" y="4" width="6" height="4" rx="1" />
    <rect x="15" y="4" width="6" height="4" rx="1" />
    <rect x="3" y="16" width="6" height="4" rx="1" />
    <rect x="15" y="16" width="6" height="4" rx="1" />
    <path d="M9 6 H12 V18 H15 M9 18 H12 V6 H15" />
  </svg>
);

export const IconSpark = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M12 3 L13.6 9.4 L20 11 L13.6 12.6 L12 19 L10.4 12.6 L4 11 L10.4 9.4 Z" />
    <path d="M19 3 V6 M21 4.5 H17 M5 17 V20 M6.5 18.5 H3.5" />
  </svg>
);

export const IconLayers = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M12 3 L21 8 L12 13 L3 8 Z" />
    <path d="M3 12 L12 17 L21 12" />
    <path d="M3 16 L12 21 L21 16" />
  </svg>
);

export const IconGlobe = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12 H21 M12 3 C15 6.5 15 17.5 12 21 M12 3 C9 6.5 9 17.5 12 21" />
  </svg>
);

export const IconCheck = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M5 12 L10 17 L19 7" />
  </svg>
);

export const IconArrow = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M5 12 H19 M13 6 L19 12 L13 18" />
  </svg>
);

export const IconPlus = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M12 5 V19 M5 12 H19" />
  </svg>
);

export const IconMinus = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M5 12 H19" />
  </svg>
);

// Faux company wordmarks (provided-asset style)
export const LogoAcme = (p: SVGProps<SVGSVGElement>) => (
  <svg {...p} viewBox="0 0 120 24" fill="currentColor">
    <path d="M8 4 L16 20 H12.8 L11.4 17 H4.6 L3.2 20 H0 Z M5.7 14.5 H10.3 L8 9.5 Z" />
    <text x="22" y="17" fontFamily="JetBrains Mono" fontSize="13" fontWeight="700" fill="currentColor">ACMEAI</text>
  </svg>
);
export const LogoNimbus = (p: SVGProps<SVGSVGElement>) => (
  <svg {...p} viewBox="0 0 140 24" fill="currentColor">
    <circle cx="10" cy="12" r="6" />
    <circle cx="18" cy="12" r="6" opacity="0.6" />
    <text x="30" y="17" fontFamily="JetBrains Mono" fontSize="13" fontWeight="700" fill="currentColor">NIMBUS/X</text>
  </svg>
);
export const LogoQuanta = (p: SVGProps<SVGSVGElement>) => (
  <svg {...p} viewBox="0 0 130 24" fill="currentColor">
    <rect x="2" y="4" width="16" height="16" rx="3" />
    <text x="24" y="17" fontFamily="JetBrains Mono" fontSize="13" fontWeight="700" fill="currentColor">QUANTA</text>
  </svg>
);
export const LogoHelix = (p: SVGProps<SVGSVGElement>) => (
  <svg {...p} viewBox="0 0 120 24" fill="currentColor">
    <path d="M4 4 C12 8 4 16 12 20 M4 20 C12 16 4 8 12 4" stroke="currentColor" strokeWidth="2" fill="none" />
    <text x="22" y="17" fontFamily="JetBrains Mono" fontSize="13" fontWeight="700" fill="currentColor">HELIX</text>
  </svg>
);
export const LogoVertex = (p: SVGProps<SVGSVGElement>) => (
  <svg {...p} viewBox="0 0 130 24" fill="currentColor">
    <path d="M2 20 L10 4 L18 20 Z" />
    <text x="24" y="17" fontFamily="JetBrains Mono" fontSize="13" fontWeight="700" fill="currentColor">VERTEX</text>
  </svg>
);
export const LogoOrbit = (p: SVGProps<SVGSVGElement>) => (
  <svg {...p} viewBox="0 0 120 24" fill="currentColor">
    <ellipse cx="10" cy="12" rx="8" ry="4" stroke="currentColor" strokeWidth="2" fill="none" />
    <circle cx="10" cy="12" r="2" />
    <text x="24" y="17" fontFamily="JetBrains Mono" fontSize="13" fontWeight="700" fill="currentColor">ORBIT</text>
  </svg>
);
