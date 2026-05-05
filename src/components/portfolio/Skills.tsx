import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { Code2, Globe, Wrench, ShieldCheck } from "lucide-react";

const groups = [
  {
    icon: Code2,
    title: "Programming",
    items: [
      { name: "JavaScript", level: 85 },
      { name: "Python", level: 75 },
      { name: "Java", level: 70 },
    ],
  },
  {
    icon: Globe,
    title: "Web Development",
    items: [
      { name: "HTML / CSS", level: 90 },
      { name: "React", level: 80 },
      { name: "Node.js", level: 65 },
    ],
  },
  {
    icon: Wrench,
    title: "Tools & Platforms",
    items: [
      { name: "Linux", level: 85 },
      { name: "Git & GitHub", level: 85 },
      { name: "Docker", level: 55 },
    ],
  },
  {
    icon: ShieldCheck,
    title: "Domains",
    items: [
      { name: "Web Development", level: 85 },
      { name: "Cloud Basics", level: 60 },
      { name: "Cybersecurity Fundamentals", level: 65 },
    ],
  },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tools I work with."
      description="An honest snapshot of what I'm comfortable building with today — and what I'm actively learning."
    >
      <div className="grid md:grid-cols-2 gap-5">
        {groups.map((g, i) => {
          const Icon = g.icon;
          return (
            <Reveal key={g.title} delay={i * 100}>
              <div className="glass rounded-2xl p-7 h-full hover-lift">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-10 w-10 rounded-lg bg-primary/15 border border-primary/20 grid place-items-center">
                    <Icon className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold">{g.title}</h3>
                </div>
                <ul className="space-y-4">
                  {g.items.map((s) => (
                    <li key={s.name}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-foreground/85">{s.name}</span>
                        <span className="text-xs font-mono text-muted-foreground">
                          {s.level}%
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className="h-full bg-gradient-accent rounded-full transition-[width] duration-1000 ease-out"
                          style={{ width: `${s.level}%` }}
                        />
                      </div>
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
