import {
  Check,
  Headset,
  Layers,
  ListOrdered,
  Play,
  Quote,
  Shuffle,
  TrendingUp,
  Unplug,
  Webhook,
  Workflow,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactElement } from "react";

import logoAsset from "@/assets/unotalk-logo.png.asset.json";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  DOCS_URL,
  SIGNUP_URL,
  VSL_EMBED_URL,
  faq,
  finalCall,
  hero,
  infrastructure,
  pains,
  pricing,
  socialProof,
  vsl,
} from "@/content/landing";
import { cn } from "@/lib/utils";

import { CtaLink } from "./cta-link";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const painIcons: Array<LucideIcon> = [TrendingUp, Unplug, Headset];
const infrastructureIcons: Array<LucideIcon> = [
  Layers,
  Zap,
  ListOrdered,
  Shuffle,
  Webhook,
  Workflow,
];

function IconTile({ icon: Icon }: { icon: LucideIcon }): ReactElement {
  return (
    <span className="flex size-12 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
      <Icon aria-hidden="true" className="size-5" />
    </span>
  );
}

export function VideoSection(): ReactElement {
  return (
    <section className="landing-paper relative px-5 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={vsl.eyebrow}
          headline={vsl.headline}
          subheadline={vsl.subheadline}
        />

        <Reveal variant="zoom" className="mx-auto mt-12 max-w-4xl">
          <div className="relative aspect-video overflow-hidden rounded-3xl border border-border bg-card/80 shadow-frame">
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
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                className="absolute inset-0 size-full"
              />
            )}
          </div>
        </Reveal>

        <Reveal className="mt-10 flex justify-center">
          <CtaLink href={SIGNUP_URL}>{vsl.cta}</CtaLink>
        </Reveal>
      </div>
    </section>
  );
}

export function PainSection(): ReactElement {
  return (
    <section className="landing-aqua relative border-y border-border px-5 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading headline={pains.headline} subheadline={pains.subheadline} />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {pains.items.map((pain, index) => (
            <Reveal key={pain.title} delay={index * 120} className="h-full">
              <article className="group card-lift flex h-full flex-col rounded-2xl border border-border bg-gradient-card p-7">
                <IconTile icon={painIcons[index] ?? TrendingUp} />
                <h3 className="mt-6 text-xl leading-snug font-semibold">{pain.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{pain.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex justify-center">
          <CtaLink href={SIGNUP_URL}>{pains.cta}</CtaLink>
        </Reveal>
      </div>
    </section>
  );
}

export function InfrastructureSection(): ReactElement {
  return (
    <section
      id="infraestrutura"
      className="landing-grid relative isolate overflow-hidden px-5 py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/3 -right-40 -z-10 size-[30rem] animate-glow rounded-full bg-primary/15 blur-[120px]"
      />
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          headline={infrastructure.headline}
          subheadline={infrastructure.subheadline}
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {infrastructure.items.map((item, index) => (
            <Reveal key={item.title} delay={(index % 3) * 110} className="h-full">
              <article className="group card-lift flex h-full flex-col rounded-2xl border border-border bg-gradient-card p-7">
                <IconTile icon={infrastructureIcons[index] ?? Layers} />
                <h3 className="mt-6 text-xl leading-snug font-semibold">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl items-center gap-6 md:grid-cols-12">
          <Reveal variant="left" className="md:col-span-7">
            <img
              src="/brand-assets/system-conversations.png"
              alt="Exemplos de menus, serviços e catálogo em conversas do WhatsApp"
              width={768}
              height={256}
              loading="lazy"
              className="block h-auto w-full"
            />
          </Reveal>
          <Reveal variant="right" delay={120} className="mx-auto w-full max-w-md md:col-span-5">
            <img
              src="/brand-assets/system-paircode.png"
              alt="Tela de pareamento de dispositivo com código de seis dígitos"
              width={601}
              height={464}
              loading="lazy"
              className="block h-auto w-full"
            />
          </Reveal>
          <Reveal variant="zoom" delay={180} className="mx-auto w-full max-w-sm md:col-span-12">
            <img
              src="/brand-assets/system-integrations.png"
              alt="Integrações da UnoTalk com ferramentas de automação e desenvolvimento"
              width={397}
              height={397}
              loading="lazy"
              className="block h-auto w-full"
            />
          </Reveal>
        </div>

        <Reveal className="mt-12 flex justify-center">
          <CtaLink href={SIGNUP_URL}>{infrastructure.cta}</CtaLink>
        </Reveal>
      </div>
    </section>
  );
}

export function SocialProofSection(): ReactElement {
  return (
    <section
      id="depoimentos"
      className="landing-paper landing-paper-right relative border-y border-border px-5 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading headline={socialProof.headline} subheadline={socialProof.subheadline} />

        <Reveal className="mx-auto mt-14 max-w-6xl px-10 sm:px-14">
          <Carousel opts={{ align: "start", loop: true }}>
            <CarouselContent>
              {socialProof.items.map((person) => (
                <CarouselItem key={person.name} className="md:basis-1/2 lg:basis-1/3">
                  <figure className="group card-lift flex h-full min-h-96 flex-col rounded-3xl border border-border bg-gradient-card p-7">
                    <div className="flex items-center justify-between gap-4">
                      <img
                        src={person.avatar}
                        alt={person.name}
                        width={500}
                        height={500}
                        loading="lazy"
                        className="size-16 shrink-0 rounded-2xl object-cover"
                      />
                      <img
                        src={person.logo}
                        alt=""
                        loading="lazy"
                        className="h-10 max-w-28 object-contain object-right"
                      />
                    </div>
                    <Quote
                      aria-hidden="true"
                      className="mt-8 size-8 text-primary transition-transform duration-500 group-hover:-translate-y-1"
                    />
                    <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-foreground">
                      {person.text}
                    </blockquote>
                    <figcaption className="mt-6 border-t border-border pt-5">
                      <p className="font-semibold">{person.name}</p>
                      <p className="text-sm text-primary">{person.role}</p>
                    </figcaption>
                  </figure>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-0 border-border bg-card text-foreground hover:bg-accent" />
            <CarouselNext className="right-0 border-border bg-card text-foreground hover:bg-accent" />
          </Carousel>
        </Reveal>

        <Reveal className="mt-12 flex justify-center">
          <CtaLink href={SIGNUP_URL}>{socialProof.cta}</CtaLink>
        </Reveal>
      </div>
    </section>
  );
}

export function PricingSection(): ReactElement {
  return (
    <section
      id="planos"
      className="landing-aqua relative isolate overflow-hidden px-5 py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -z-10 size-[36rem] -translate-x-1/2 animate-glow rounded-full bg-primary/15 blur-[130px]"
      />
      <div className="mx-auto max-w-5xl">
        <SectionHeading headline={pricing.headline} subheadline={pricing.subheadline} />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {pricing.plans.map((plan, index) => (
            <Reveal
              key={plan.name}
              variant={index === 0 ? "left" : "right"}
              delay={index * 120}
              className="h-full"
            >
              <article
                className={cn(
                  "card-lift relative flex h-full flex-col rounded-3xl border p-8 sm:p-10",
                  plan.featured
                    ? "border-primary/60 bg-gradient-card shadow-glow"
                    : "border-border bg-card",
                )}
              >
                <h3 className="text-sm font-semibold tracking-[0.2em] text-primary uppercase">
                  {plan.name}
                </h3>
                <p className="mt-5 flex flex-wrap items-baseline gap-x-2">
                  {plan.pricePrefix === "" ? null : (
                    <span className="w-full text-sm text-muted-foreground">{plan.pricePrefix}</span>
                  )}
                  <span className="text-5xl leading-[1.15] font-semibold tracking-tight sm:text-6xl">
                    {plan.price}
                  </span>
                  <span className="text-lg text-muted-foreground">{plan.priceSuffix}</span>
                </p>
                <ul className="mt-8 flex-1 space-y-4 border-t border-border pt-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                        <Check aria-hidden="true" className="size-3" strokeWidth={3} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <CtaLink
                  href={SIGNUP_URL}
                  variant={plan.featured ? "primary" : "outline"}
                  className="mt-10 w-full"
                >
                  {plan.cta}
                </CtaLink>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <p className="text-center text-muted-foreground">{pricing.support}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function FaqSection(): ReactElement {
  return (
    <section
      id="perguntas"
      className="landing-paper relative border-t border-border px-5 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeading headline={faq.headline} />

        <Reveal className="mt-12">
          <Accordion type="single" collapsible className="space-y-3">
            {faq.items.map((item) => (
              <AccordionItem
                key={item.question}
                value={item.question}
                className="rounded-2xl border border-border bg-card px-6 transition-colors duration-300 hover:border-primary/50 data-[state=open]:border-primary/60"
              >
                <AccordionTrigger className="py-5 text-lg font-semibold hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

export function FinalSection(): ReactElement {
  return (
    <section className="landing-waves relative isolate overflow-hidden px-5 py-20 lg:py-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid" />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -z-10 size-[40rem] -translate-x-1/2 animate-glow rounded-full bg-primary/20 blur-[130px]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="min-w-0">
          <Reveal>
            <h2 className="text-3xl leading-[1.15] font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
              {finalCall.headline}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              {finalCall.subheadline}
            </p>
          </Reveal>

          <Reveal className="mt-10">
            <p className="text-sm font-semibold tracking-[0.2em] text-primary uppercase">
              {finalCall.stepsLabel}
            </p>
          </Reveal>
          <ol className="mt-5 space-y-3">
            {finalCall.steps.map((step, index) => (
              <li key={step}>
                <Reveal variant="left" delay={index * 100}>
                  <div className="group card-lift flex items-center gap-4 rounded-2xl border border-border bg-card p-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 font-semibold text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      {index + 1}
                    </span>
                    <span className="min-w-0">{step}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal className="mt-10 flex flex-col gap-3 sm:flex-row">
            <CtaLink href={SIGNUP_URL}>{finalCall.primaryCta}</CtaLink>
            <CtaLink href={DOCS_URL} variant="outline">
              {finalCall.secondaryCta}
            </CtaLink>
          </Reveal>
        </div>

        <Reveal variant="right" className="mx-auto w-full max-w-md lg:max-w-none">
          <div className="animate-float">
            <img
              src="/brand-assets/system-meta-ads.png"
              alt="Anúncio com botão de WhatsApp abrindo uma conversa com opções de atendimento"
              width={848}
              height={672}
              loading="lazy"
              className="block h-auto w-full"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function SiteFooter(): ReactElement {
  return (
    <footer className="landing-footer border-t border-border px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">
        <img
          src={logoAsset.url}
          alt="UnoTalk"
          width={1841}
          height={513}
          loading="lazy"
          className="h-7 w-auto"
        />
        <p className="text-center text-sm text-muted-foreground sm:text-right">{hero.eyebrow}</p>
      </div>
    </footer>
  );
}
