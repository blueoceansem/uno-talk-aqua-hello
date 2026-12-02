import { Check, Play } from "lucide-react";
import type { ReactElement } from "react";

import logoAsset from "@/assets/unotalk-logo.png.asset.json";
import { DOCS_URL, SIGNUP_URL, VSL_EMBED_URL, hero, navigation, vsl } from "@/content/landing";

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
            className="mx-auto mt-6 animate-fade-up text-[clamp(2.15rem,5.1vw,4.65rem)] leading-[1.06] font-semibold tracking-[-0.055em] text-balance"
            style={{ animationDelay: "100ms" }}
          >
            {hero.headlineStart}
            <strong className="font-bold text-[#31cfa8]">{hero.headlineHighlight}</strong>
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

        <div
          className="relative mx-auto mt-10 max-w-5xl animate-fade-up sm:mt-14"
          style={{ animationDelay: "500ms" }}
        >
          <div aria-hidden="true" className="hero-halo absolute -inset-x-20 -inset-y-12 -z-10" />
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-card/80 shadow-frame sm:rounded-3xl">
            {VSL_EMBED_URL === "" ? (
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-50" />
                <span className="absolute flex size-20 items-center justify-center sm:size-24">
                  <span className="absolute inset-0 animate-ring rounded-full bg-primary" />
                  <span
                    className="absolute inset-0 animate-ring rounded-full bg-primary"
                    style={{ animationDelay: "1.2s" }}
                  />
                  <span className="relative flex size-full items-center justify-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow">
                    <Play aria-hidden="true" className="size-8 translate-x-0.5 fill-current" />
                  </span>
                </span>
              </div>
            ) : (
              <iframe
                src={VSL_EMBED_URL}
                title={vsl.eyebrow}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                allowFullScreen
                className="absolute inset-0 size-full"
              />
            )}
          </div>

          <div className="mx-auto mt-8 max-w-3xl text-center">
            <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase">
              {vsl.eyebrow}
            </p>
            <h2 className="mt-4 text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl lg:text-4xl">
              {vsl.headline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              {vsl.subheadline}
            </p>
            <div className="mt-6 flex justify-center">
              <CtaLink href={SIGNUP_URL}>{vsl.cta}</CtaLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
