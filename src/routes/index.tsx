import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/portfolio/Hero";
import { Achievements } from "@/components/portfolio/Achievements";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Services } from "@/components/portfolio/Services";
import { Expertise } from "@/components/portfolio/Expertise";
import { Contact } from "@/components/portfolio/Contact";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { Nav } from "@/components/portfolio/Nav";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Dhilipan — Freelance Web Developer & 3× Hackathon Winner" },
      {
        name: "description",
        content:
          "Dhilipan builds fast, modern websites for local businesses. CSE student, Linux enthusiast, cybersecurity learner, and 3× hackathon winner.",
      },
      { property: "og:title", content: "Dhilipan — Freelance Web Developer" },
      {
        property: "og:description",
        content: "Premium websites for medical shops, PG rentals & local vendors. Starting ₹2500.",
      },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground noise">
      <Nav />
      <main>
        <Hero />
        <Achievements />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Expertise />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
