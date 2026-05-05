import { Section } from "./Section";
import { Reveal } from "./Reveal";

const stats = [
  { k: "3rd", v: "Year CSE" },
  { k: "3×", v: "Hackathon Wins" },
  { k: "10+", v: "Projects Shipped" },
  { k: "₹2.5K", v: "Starter Package" },
];

export function About() {
  return (
    <Section id="about" eyebrow="About" title="Built for real-world problems.">
      <div className="grid md:grid-cols-5 gap-12 items-start">
        <Reveal className="md:col-span-3 space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p>
            I'm a 3rd-year{" "}
            <span className="text-foreground font-medium">
              Computer Science Engineering
            </span>{" "}
            student at Saveetha Engineering College, Chennai. I focus on
            building things that actually get used — not portfolio fluff.
          </p>
          <p>
            My work sits at the intersection of{" "}
            <span className="text-foreground font-medium">web development</span>
            ,{" "}
            <span className="text-foreground font-medium">Linux systems</span>,
            and{" "}
            <span className="text-foreground font-medium">
              cybersecurity fundamentals
            </span>
            . I love shipping clean, scalable applications that solve real
            problems for local businesses and communities.
          </p>
          <p>
            When I'm not coding, I'm probably tinkering with my Linux setup,
            reading writeups, or prepping for the next hackathon.
          </p>
        </Reveal>

        <Reveal delay={150} className="md:col-span-2">
          <div className="glass rounded-2xl p-6 grid grid-cols-2 gap-5">
            {stats.map((s) => (
              <div key={s.v} className="space-y-1">
                <div className="text-3xl font-display font-semibold gradient-text">
                  {s.k}
                </div>
                <div className="text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground">
                  {s.v}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
