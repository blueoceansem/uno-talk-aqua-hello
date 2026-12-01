import { Check } from "lucide-react";
import type { ReactElement } from "react";

import logoAsset from "@/assets/unotalk-logo.png.asset.json";
import { DOCS_URL, SIGNUP_URL, hero, navigation } from "@/content/landing";

import { CtaLink } from "./cta-link";

export function SiteHeader(): ReactElement {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:pt-5">
      <div className="mx-auto flex min-h-14 max-w-6xl items-center justify-between gap-3 rounded-2xl border border-border bg-background/85 px-3 shadow-lg backdrop-blur-xl sm:px-5">
        <a href="#topo" className="shrink-0">
          <img
            src={logoAsset.url}
            alt="UnoTalk"
            width={1841}
            height={513}
            className="h-6 w-auto sm:h-7"
          />
        </a>
        <nav aria-label={navigation.label} className="hidden items-center gap-6 md:flex">
          {navigation.items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={SIGNUP_URL}
          className="rounded-lg bg-gradient-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:brightness-110 sm:px-4 sm:text-sm"
        >
          {hero.primaryCta}
        </a>
      </div>
    </header>
  );
}

export function Hero(): ReactElement {
  return (
    <section
      id="topo"
      className="landing-waves relative isolate overflow-hidden px-5 pt-28 pb-12 sm:pt-32 sm:pb-20"
    >
      <div aria-hidden="true" className="hero-atmosphere absolute inset-0 -z-10" />

      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-6xl text-center">
          <p className="inline-flex animate-fade-up items-center gap-2.5 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-primary" />
            {hero.eyebrow}
          </p>

          <h1
            className="mx-auto mt-6 animate-fade-up text-[clamp(2.15rem,5.1vw,4.65rem)] leading-[0.99] font-semibold tracking-[-0.065em] text-balance"
            style={{ animationDelay: "100ms" }}
          >
            {hero.headlineStart}
            <span className="text-gradient">{hero.headlineHighlight}</span>
          </h1>

          <p
            className="mx-auto mt-6 max-w-2xl animate-fade-up text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: "200ms" }}
          >
            {hero.subheadline}
          </p>

          <div
            className="mx-auto mt-8 flex max-w-sm animate-fade-up flex-col justify-center gap-3 sm:max-w-none sm:flex-row"
            style={{ animationDelay: "300ms" }}
          >
            <CtaLink href={SIGNUP_URL}>{hero.primaryCta}</CtaLink>
            <CtaLink href={DOCS_URL} variant="outline">
              {hero.secondaryCta}
            </CtaLink>
          </div>

          <ul
            className="mx-auto mt-8 flex max-w-sm animate-fade-up flex-col justify-center gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:gap-x-6"
            style={{ animationDelay: "400ms" }}
          >
            {hero.highlights.map((highlight) => (
              <li key={highlight} className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Check aria-hidden="true" className="size-3" strokeWidth={3} />
                </span>
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto mt-10 max-w-4xl animate-fade-up sm:mt-14">
          <div aria-hidden="true" className="hero-halo absolute -inset-x-20 -inset-y-12 -z-10" />
          <div className="rounded-2xl border border-primary/25 bg-foreground/5 p-1.5 shadow-frame backdrop-blur-sm sm:rounded-3xl sm:p-2.5">
            <div className="overflow-hidden rounded-xl border border-border bg-card sm:rounded-2xl">
              <div
                aria-hidden="true"
                className="flex items-center gap-1.5 border-b border-border px-4 py-3"
              >
                <span className="size-1.5 rounded-full bg-muted-foreground/45" />
                <span className="size-1.5 rounded-full bg-muted-foreground/45" />
                <span className="size-1.5 rounded-full bg-primary" />
              </div>
              <img
                src="/brand-assets/system-channel-selector.png"
                alt="Tela do sistema com a escolha de canais e o WhatsApp selecionado"
                width={778}
                height={429}
                fetchPriority="high"
                className="block h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
