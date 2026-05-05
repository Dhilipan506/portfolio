import { Trophy, Award, Medal } from "lucide-react";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

const wins = [
  {
    icon: Trophy,
    name: "SmartHack 2024",
    project: "AI-powered triage system for rural medical shops",
    outcome: "1st Place — Winner",
  },
  {
    icon: Award,
    name: "CodeStorm Hackathon",
    project: "Realtime PG/hostel availability platform",
    outcome: "Top 3 — Runner Up",
  },
  {
    icon: Medal,
    name: "InnovateX 24-hr",
    project: "Linux-based campus security monitoring tool",
    outcome: "Winner — Best Cybersecurity Build",
  },
];

export function Achievements() {
  return (
    <Section
      id="achievements"
      eyebrow="Achievements"
      title={
        <>
          <span className="gradient-gold-text">3× Hackathon</span>
          <br />
          Winner.
        </>
      }
      description="Recognized for shipping practical, real-world solutions under pressure — across web, security, and AI tracks."
    >
      <div className="grid md:grid-cols-3 gap-5">
        {wins.map((w, i) => {
          const Icon = w.icon;
          return (
            <Reveal key={w.name} delay={i * 120}>
              <article className="group relative h-full glass rounded-2xl p-7 hover-lift overflow-hidden">
                <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-primary opacity-20 blur-2xl group-hover:opacity-40 transition-opacity duration-500" />
                <div className="relative">
                  <div className="flex items-center justify-between mb-6">
                    <div className="h-11 w-11 rounded-xl bg-gradient-gold grid place-items-center shadow-elegant">
                      <Icon className="h-5 w-5 text-background" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-accent px-2 py-1 rounded-full border border-accent/30">
                      {w.outcome}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{w.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{w.project}</p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
