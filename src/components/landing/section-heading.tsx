import type { ReactElement } from "react";

import { Reveal } from "./reveal";

interface SectionHeadingProps {
  headline: string;
  subheadline?: string;
  eyebrow?: string;
}

export function SectionHeading({
  headline,
  subheadline,
  eyebrow,
}: SectionHeadingProps): ReactElement {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      {eyebrow === undefined ? null : (
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
          <span className="size-1.5 rounded-full bg-primary" />
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl lg:leading-[1.1]">
        {headline}
      </h2>
      {subheadline === undefined ? null : (
        <p className="mt-5 text-lg leading-relaxed text-pretty text-muted-foreground">
          {subheadline}
        </p>
      )}
    </Reveal>
  );
}
