import { Check, ShieldCheck, Zap } from "lucide-react";
import type { ReactElement } from "react";

import connectorAsset from "@/assets/conector-whatsapp.png.asset.json";
import logoAsset from "@/assets/unotalk-logo.png.asset.json";
import { DOCS_URL, SIGNUP_URL, hero } from "@/content/landing";

import { CtaLink } from "./cta-link";

export function SiteHeader(): ReactElement {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#topo" className="shrink-0">
          <img
            src={logoAsset.url}
            alt="UnoTalk"
            width={1841}
            height={513}
            className="h-7 w-auto sm:h-8"
          />
        </a>
        <a
          href={SIGNUP_URL}
          className="rounded-full bg-gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 sm:px-5"
        >
          {hero.primaryCta}
        </a>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px overflow-hidden">
        <div className="h-full w-1/4 animate-beam bg-linear-to-r from-transparent via-primary to-transparent" />
      </div>
    </header>
  );
}

export function Hero(): ReactElement {
  return (
    <section id="topo" className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 lg:pb-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid" />
      <div
        aria-hidden="true"
        className="absolute top-10 left-1/2 -z-10 size-[38rem] -translate-x-1/2 animate-glow rounded-full bg-primary/20 blur-[120px]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div className="min-w-0">
          <p className="inline-flex animate-fade-up items-center gap-2.5 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            <span className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex size-full animate-ring rounded-full bg-primary" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            {hero.eyebrow}
          </p>

          <h1
            className="mt-6 animate-fade-up text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.5rem]"
            style={{ animationDelay: "100ms" }}
          >
            {hero.headlineStart}
            <span className="text-gradient">{hero.headlineHighlight}</span>
          </h1>

          <p
            className="mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-muted-foreground"
            style={{ animationDelay: "200ms" }}
          >
            {hero.subheadline}
          </p>

          <div
            className="mt-9 flex animate-fade-up flex-col gap-3 sm:flex-row"
            style={{ animationDelay: "300ms" }}
          >
            <CtaLink href={SIGNUP_URL}>{hero.primaryCta}</CtaLink>
            <CtaLink href={DOCS_URL} variant="outline">
              {hero.secondaryCta}
            </CtaLink>
          </div>

          <ul
            className="mt-9 flex animate-fade-up flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6"
            style={{ animationDelay: "400ms" }}
          >
            {hero.highlights.map((highlight) => (
              <li key={highlight} className="flex items-center gap-2 text-sm text-foreground">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Check aria-hidden="true" className="size-3" strokeWidth={3} />
                </span>
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative animate-fade-up" style={{ animationDelay: "350ms" }}>
          <div className="animate-float">
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-frame">
              <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
                <span className="size-2.5 rounded-full bg-muted-foreground/40" />
                <span className="size-2.5 rounded-full bg-muted-foreground/40" />
                <span className="size-2.5 rounded-full bg-primary" />
              </div>
              <img
                src={connectorAsset.url}
                alt="Tela do sistema com a escolha de canais e o WhatsApp selecionado"
                width={768}
                height={419}
                fetchPriority="high"
                className="block h-auto w-full"
              />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="absolute -top-6 -left-4 flex size-14 animate-float-slow items-center justify-center rounded-2xl border border-primary/40 bg-card text-primary shadow-glow sm:-left-8"
          >
            <Zap className="size-6" />
          </div>
          <div
            aria-hidden="true"
            className="absolute -right-3 -bottom-6 flex size-14 animate-float-slow items-center justify-center rounded-2xl border border-primary/40 bg-card text-primary shadow-glow sm:-right-6"
            style={{ animationDelay: "1.5s" }}
          >
            <ShieldCheck className="size-6" />
          </div>
        </div>
      </div>
    </section>
  );
}
