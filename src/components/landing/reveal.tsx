import { useEffect, useRef, useState } from "react";
import type { ReactElement, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "left" | "right" | "zoom";
}

// Fades and slides its children in the first time they scroll into view.
export function Reveal({
  children,
  className,
  delay = 0,
  variant = "up",
}: RevealProps): ReactElement {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    if (node !== null) {
      observer.observe(node);
    }
    return (): void => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible}
      data-variant={variant}
      className={cn("reveal", className)}
      style={{ transitionDelay: `${String(delay)}ms` }}
    >
      {children}
    </div>
  );
}
