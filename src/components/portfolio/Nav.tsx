import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled ? "py-3" : "py-5",
      )}
    >
      <div className="mx-auto max-w-6xl px-6">
        <nav
          className={cn(
            "flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-500",
            scrolled ? "glass-strong shadow-elegant" : "bg-transparent",
          )}
        >
          <a href="#top" className="flex items-center gap-2 group">
            <span className="h-7 w-7 rounded-lg bg-gradient-primary shadow-glow grid place-items-center text-xs font-bold text-white">
              D
            </span>
            <span className="font-display font-semibold tracking-tight">Dhilipan</span>
          </a>
          <ul className="hidden md:flex items-center gap-8 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-muted-foreground hover:text-foreground transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-accent hover:after:w-full after:transition-all after:duration-300"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="text-sm font-medium px-4 py-2 rounded-lg bg-gradient-primary text-white shadow-glow hover:shadow-neon transition-all duration-300 hover:-translate-y-0.5"
          >
            Hire Me
          </a>
        </nav>
      </div>
    </header>
  );
}
