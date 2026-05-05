import { useState, type FormEvent } from "react";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { Button } from "@/components/ui/button";
import { Mail, MessageCircle, ArrowRight, Check } from "lucide-react";

const WHATSAPP = "916369605540"; // placeholder
const EMAIL = "dhilipanmurugesan705@gmail.com"; // placeholder

export function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "");
    const msg = String(fd.get("message") || "");
    const text = encodeURIComponent(`Hi Dhilipan, I'm ${name}.\n\n${msg}`);
    window.open(`https://wa.me/${WHATSAPP}?text=${text}`, "_blank");
    setSent(true);
  }

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={
        <>
          Let's build your <span className="gradient-text">website.</span>
        </>
      }
      description="Tell me a little about your business. I'll reply within 24 hours with a quote and timeline."
    >
      <div className="grid lg:grid-cols-5 gap-5">
        <Reveal className="lg:col-span-3">
          <form
            onSubmit={onSubmit}
            className="glass rounded-2xl p-7 md:p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Your name" name="name" placeholder="Ravi Kumar" required />
              <Field label="Phone / Email" name="contact" placeholder="+91 ..." required />
            </div>
            <Field label="Business / Project" name="business" placeholder="Medical shop, PG, vendor..." />
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground">
                Message
              </label>
              <textarea
                name="message"
                rows={4}
                required
                placeholder="What do you need built?"
                className="w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-accent/50 focus:bg-white/[0.05] transition-all resize-none"
              />
            </div>
            <Button type="submit" variant="hero" size="lg" className="w-full">
              {sent ? (
                <>
                  Sent — opening WhatsApp <Check className="h-4 w-4" />
                </>
              ) : (
                <>
                  Send via WhatsApp <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </form>
        </Reveal>

        <Reveal delay={150} className="lg:col-span-2 space-y-4">
          <ContactCard
            icon={MessageCircle}
            label="WhatsApp"
            value="Chat directly"
            href={`https://wa.me/${WHATSAPP}`}
          />
          <ContactCard
            icon={Mail}
            label="Email"
            value={EMAIL}
            href={`mailto:${EMAIL}`}
          />
          <div className="glass rounded-2xl p-6">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Prefer to talk first? Drop a quick note — I keep responses short
              and honest. No sales scripts.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function Field({
  label,
  name,
  placeholder,
  required,
}: {
  label: string;
  name: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </label>
      <input
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-accent/50 focus:bg-white/[0.05] transition-all"
      />
    </div>
  );
}

function ContactCard({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="glass rounded-2xl p-5 flex items-center gap-4 hover-lift block group"
    >
      <div className="h-11 w-11 rounded-xl bg-gradient-primary grid place-items-center shadow-glow">
        <Icon className="h-5 w-5 text-white" />
      </div>
      <div className="flex-1">
        <div className="text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground">
          {label}
        </div>
        <div className="text-sm font-medium group-hover:text-accent transition-colors">
          {value}
        </div>
      </div>
      <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-accent group-hover:translate-x-0.5 transition-all" />
    </a>
  );
}
