import { createStore } from "./store";

export type Currency = "USD" | "EUR" | "INR";
export type Cycle = "monthly" | "annual";

export const currencyStore = createStore<Currency>("USD");
export const cycleStore = createStore<Cycle>("monthly");

export const CURRENCY_META: Record<
  Currency,
  { symbol: string; locale: string; rate: number }
> = {
  USD: { symbol: "$", locale: "en-US", rate: 1 },
  EUR: { symbol: "€", locale: "de-DE", rate: 0.92 },
  INR: { symbol: "₹", locale: "en-IN", rate: 83 },
};

// Tier base prices in USD/month
export const TIERS = [
  {
    id: "starter",
    name: "Starter",
    baseUSD: 29,
    tagline: "For builders shipping their first AI workflows.",
    features: [
      "Up to 25k automated tasks / mo",
      "3 active data pipelines",
      "Community model registry",
      "Standard observability",
      "Email support",
    ],
    highlight: false,
  },
  {
    id: "scale",
    name: "Scale",
    baseUSD: 129,
    tagline: "For teams orchestrating production-grade agents.",
    features: [
      "Up to 1M automated tasks / mo",
      "Unlimited pipelines & branches",
      "Private model registry + fine-tunes",
      "Realtime tracing & replay",
      "SSO, audit log, role-based access",
      "Priority engineering support",
    ],
    highlight: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    baseUSD: 599,
    tagline: "Custom topology, dedicated compute, white-glove SLAs.",
    features: [
      "Unlimited task volume",
      "Dedicated inference clusters",
      "Custom VPC + on-prem connectors",
      "Compliance: SOC2, HIPAA, ISO 27001",
      "24/7 on-call AI reliability team",
      "Quarterly architecture reviews",
    ],
    highlight: false,
  },
] as const;

export const ANNUAL_DISCOUNT = 0.2;

export function computePrice(
  baseUSD: number,
  currency: Currency,
  cycle: Cycle,
): string {
  const meta = CURRENCY_META[currency];
  let value = baseUSD * meta.rate;
  if (cycle === "annual") value = value * (1 - ANNUAL_DISCOUNT);
  const fractionDigits = currency === "INR" ? 0 : value < 100 ? 0 : 0;
  const formatted = new Intl.NumberFormat(meta.locale, {
    maximumFractionDigits: fractionDigits,
    minimumFractionDigits: 0,
  }).format(Math.round(value));
  return `${meta.symbol}${formatted}`;
}
