import { createFileRoute } from "@tanstack/react-router";
import {
  Nav,
  Hero,
  Logos,
  Stats,
  Testimonials,
  FAQ,
  CTA,
  Footer,
} from "@/components/landing/Sections";
import { Pricing } from "@/components/landing/Pricing";
import {
  Capabilities,
  Workflow,
  Platform,
  Observability,
} from "@/components/landing/NewSections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nocturne — Autonomous AI Data Automation Platform" },
      {
        name: "description",
        content:
          "Nocturne unifies your data pipelines with autonomous AI agents — real-time orchestration, observability, and decisioning for modern teams.",
      },
      { property: "og:title", content: "Nocturne — AI Data Automation Platform" },
      {
        property: "og:description",
        content:
          "Autonomous agents that orchestrate, observe, and act on your data in real time.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Nocturne",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          description:
            "Autonomous AI agents for data orchestration, observability, and decisioning.",
          offers: { "@type": "Offer", price: "29", priceCurrency: "USD" },
        }),
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <Nav />
      <main id="main">
        <Hero />
        <Logos />
        <Platform />
        <Capabilities />
        <Workflow />
        <Observability />
        <Stats />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
