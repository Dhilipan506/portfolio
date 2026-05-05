import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { ArrowUpRight, Github } from "lucide-react";

const projects = [
  {
    title: "MediShop OS",
    problem:
      "Local pharmacies tracking inventory in notebooks. A lightweight POS + stock manager built for low-end devices.",
    stack: ["React", "Node.js", "SQLite"],
    demo: "#",
    repo: "#",
    accent: "from-primary/40 to-accent/30",
  },
  {
    title: "PG Finder Chennai",
    problem:
      "Students wasting weekends visiting empty PGs. A realtime availability portal built for owners and tenants.",
    stack: ["React", "Express", "MongoDB"],
    demo: "#",
    repo: "#",
    accent: "from-accent/40 to-primary/30",
  },
  {
    title: "LinuxOps Toolkit",
    problem:
      "A curated CLI dashboard that surfaces system health, suspicious processes, and quick hardening checks.",
    stack: ["Bash", "Python", "Linux"],
    demo: "#",
    repo: "#",
    accent: "from-primary/30 to-accent/40",
  },
  {
    title: "Vendor Pages",
    problem:
      "One-page websites for local vendors — fast, mobile-first, with WhatsApp ordering built in.",
    stack: ["Next.js", "Tailwind", "Vercel"],
    demo: "#",
    repo: "#",
    accent: "from-accent/30 to-primary/40",
  },
];

export function Projects() {
  return (
    <Section
      id="work"
      eyebrow="Selected Work"
      title="Projects that ship."
      description="A few things I've built recently. Each one solves a real problem for a real user."
    >
      <div className="grid md:grid-cols-2 gap-5">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 100}>
            <article className="group relative glass rounded-2xl overflow-hidden hover-lift">
              <div className={`relative h-48 bg-gradient-to-br ${p.accent} overflow-hidden`}>
                <div className="absolute inset-0 grid-bg opacity-40" />
                <div className="absolute inset-0 grid place-items-center">
                  <div className="font-display text-5xl font-semibold text-white/90 tracking-tight">
                    {p.title.split(" ")[0]}
                  </div>
                </div>
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                  <a
                    href={p.repo}
                    aria-label="Source"
                    className="h-9 w-9 rounded-lg glass-strong grid place-items-center hover:text-accent"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  <a
                    href={p.demo}
                    aria-label="Live demo"
                    className="h-9 w-9 rounded-lg glass-strong grid place-items-center hover:text-accent"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="p-7">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-accent transition-colors">
                  {p.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {p.problem}
                </p>
                <div className="flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
