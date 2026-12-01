import { ArrowRight } from "lucide-react";
import type { ReactElement, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface CtaLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  className?: string;
}

const base =
  "group relative inline-flex min-h-13 items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3 text-center text-base font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const variants = {
  primary:
    "bg-gradient-primary text-primary-foreground shadow-glow hover:-translate-y-0.5 hover:brightness-110",
  outline:
    "border border-input bg-card/40 text-foreground backdrop-blur-sm hover:-translate-y-0.5 hover:border-primary hover:text-primary",
};

export function CtaLink({
  href,
  children,
  variant = "primary",
  className,
}: CtaLinkProps): ReactElement {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={cn(base, variants[variant], className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span>{children}</span>
      <ArrowRight
        aria-hidden="true"
        className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
      />
    </a>
  );
}
