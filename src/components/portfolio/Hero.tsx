import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero"
    >
      {/* Grid */}
      <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      {/* Floating orbs */}
      <div className="pointer-events-none absolute top-1/4 -left-20 h-72 w-72 rounded-full bg-primary/30 blur-3xl animate-float" />
      <div
        className="pointer-events-none absolute bottom-1/4 -right-20 h-80 w-80 rounded-full bg-accent/25 blur-3xl animate-float"
        style={{ animationDelay: "2s" }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full glass text-xs font-mono uppercase tracking-[0.25em] text-accent animate-fade-in">
          <Sparkles className="h-3.5 w-3.5" />
          Available for freelance projects
        </div>

        <h1 className="text-5xl sm:text-7xl md:text-8xl font-semibold leading-[1.02] tracking-tight animate-fade-up">
          <span className="block text-foreground/90">Hi, I'm</span>
          <span className="block gradient-text animate-shimmer bg-[length:200%_auto]">
            DHILIPAN M
          </span>
        </h1>

        <p
          className="mt-7 text-base sm:text-lg md:text-xl text-muted-foreground font-mono tracking-wide animate-fade-up"
          style={{ animationDelay: "150ms" }}
        >
          <span className="text-foreground/80">Web Developer</span>
          <span className="mx-3 text-accent">/</span>
          <span className="text-foreground/80">Linux Enthusiast</span>
          <span className="mx-3 text-accent">/</span>
          <span className="text-foreground/80">Hackathon Winner</span>
        </p>

        <p
          className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-up"
          style={{ animationDelay: "300ms" }}
        >
          I build fast, modern websites for real businesses — clean design,
          honest pricing, and zero fluff.
        </p>

        <div
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up"
          style={{ animationDelay: "450ms" }}
        >
          <Button asChild variant="hero" size="xl">
            <a href="#work">
              View My Work <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
          <Button asChild variant="glass" size="xl">
            <a href="#contact">Hire Me</a>
          </Button>
        </div>

        <div
          className="mt-20 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground animate-fade-up"
          style={{ animationDelay: "600ms" }}
        >
          <span>3× Hackathon Winner</span>
          <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
          <span>CSE @ Saveetha</span>
          <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
          <span>Websites from ₹2500</span>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-b from-transparent to-background" />
    </section>
  );
}
