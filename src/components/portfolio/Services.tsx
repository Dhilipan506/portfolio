import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { Button } from "@/components/ui/button";
import { Check, Smartphone, Zap, Sparkles, LifeBuoy, ArrowRight } from "lucide-react";

const targets = ["Medical Shops", "PG & Hostel Rentals", "Local Vendors & Stores"];

const features = [
  { icon: Smartphone, label: "Mobile responsive design" },
  { icon: Zap, label: "Fast delivery (under 7 days)" },
  { icon: Sparkles, label: "Clean, modern UI" },
  { icon: LifeBuoy, label: "Ongoing support" },
];

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title="What I offer."
      description="Honest, well-built websites for local businesses — without the agency markup."
    >
      <div className="grid lg:grid-cols-5 gap-5">
        <Reveal className="lg:col-span-3">
          <div className="glass rounded-2xl p-8 md:p-10 h-full relative overflow-hidden">
            <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-primary/25 blur-3xl" />
            <div className="relative">
              <span className="inline-block text-xs font-mono uppercase tracking-[0.2em] text-accent mb-4">
                Built for
              </span>
              <h3 className="text-3xl md:text-4xl font-semibold mb-6 leading-tight">
                Websites for {""}
                <span className="gradient-text">small businesses</span> that
                deserve better.
              </h3>
              <ul className="space-y-3 mb-8">
                {targets.map((t) => (
                  <li key={t} className="flex items-center gap-3 text-foreground/90">
                    <span className="h-6 w-6 rounded-md bg-accent/15 border border-accent/25 grid place-items-center">
                      <Check className="h-3.5 w-3.5 text-accent" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <div className="grid sm:grid-cols-2 gap-3">
                {features.map((f) => {
                  const Icon = f.icon;
                  return (
                    <div
                      key={f.label}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10"
                    >
                      <Icon className="h-4 w-4 text-accent" />
                      <span className="text-sm">{f.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150} className="lg:col-span-2">
          <div className="glass-strong rounded-2xl p-8 h-full flex flex-col relative overflow-hidden border-accent/20">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-accent mb-2">
              Starter Package
            </span>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-5xl font-display font-semibold gradient-text">
                ₹2,500
              </span>
              <span className="text-sm text-muted-foreground">one-time</span>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Perfect for getting your business online — fast.
            </p>
            <ul className="space-y-3 text-sm mb-8 flex-1">
              {[
                "Up to 5 pages",
                "Mobile-first responsive design",
                "WhatsApp & contact integration",
                "Basic SEO setup",
                "Delivery in under 7 days",
                "30 days of post-launch support",
              ].map((i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                  <span className="text-foreground/85">{i}</span>
                </li>
              ))}
            </ul>
            <Button asChild variant="hero" size="lg" className="w-full">
              <a href="#contact">
                Get Started <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
