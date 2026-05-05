import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("relative py-24 md:py-32 px-6", className)}>
      <div className="mx-auto max-w-6xl">
        {(eyebrow || title || description) && (
          <Reveal className="mb-14 md:mb-20 max-w-3xl">
            {eyebrow && (
              <div className="inline-flex items-center gap-2 mb-5 px-3 py-1 rounded-full glass text-xs font-mono uppercase tracking-[0.2em] text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-neon animate-glow" />
                {eyebrow}
              </div>
            )}
            {title && (
              <h2 className="text-4xl md:text-6xl font-semibold leading-[1.05] gradient-text">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-5 text-lg text-muted-foreground max-w-2xl leading-relaxed">
                {description}
              </p>
            )}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
