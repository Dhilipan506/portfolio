import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { Terminal, Cloud, Lock } from "lucide-react";

const items = [
  {
    icon: Terminal,
    title: "Linux",
    points: ["Daily-driver Linux user", "Shell scripting & automation", "System config & permissions"],
  },
  {
    icon: Cloud,
    title: "Cloud Basics",
    points: ["Deploying to Vercel & Netlify", "VPS basics (DigitalOcean)", "DNS, domains, HTTPS"],
  },
  {
    icon: Lock,
    title: "Cybersecurity",
    points: ["Networking fundamentals", "Web security awareness (OWASP)", "Hardening & safe practices"],
  },
];

export function Expertise() {
  return (
    <Section
      id="expertise"
      eyebrow="Learning & Expertise"
      title="Beyond just web."
      description="Areas I'm continuously deepening through coursework, side projects, and CTFs."
    >
      <div className="grid md:grid-cols-3 gap-5">
        {items.map((it, i) => {
          const Icon = it.icon;
          return (
            <Reveal key={it.title} delay={i * 100}>
              <div className="glass rounded-2xl p-7 h-full hover-lift">
                <div className="h-11 w-11 rounded-xl bg-gradient-primary grid place-items-center shadow-glow mb-5">
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-4">{it.title}</h3>
                <ul className="space-y-2.5 text-sm text-muted-foreground">
                  {it.points.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 mt-2 rounded-full bg-accent shrink-0" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
