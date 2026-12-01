import { createFileRoute } from "@tanstack/react-router";
import type { ReactElement } from "react";

import { Hero, SiteHeader } from "@/components/landing/hero";
import {
  FaqSection,
  FinalSection,
  InfrastructureSection,
  PainSection,
  PricingSection,
  SiteFooter,
  SocialProofSection,
  VideoSection,
} from "@/components/landing/sections";

const title = "UnoTalk — API de WhatsApp para SaaS, revendedores e automações";
const description =
  "Economize até 70% por instância, conforme o volume contratado. Teste grátis por 7 dias.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index(): ReactElement {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <VideoSection />
        <PainSection />
        <InfrastructureSection />
        <SocialProofSection />
        <PricingSection />
        <FaqSection />
        <FinalSection />
      </main>
      <SiteFooter />
    </div>
  );
}
