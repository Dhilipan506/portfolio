export function SiteFooter() {
  return (
    <footer className="relative border-t border-white/5 py-10 px-6">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="h-6 w-6 rounded-md bg-gradient-primary grid place-items-center text-[10px] font-bold text-white">
            D
          </span>
          <span className="text-sm font-display font-semibold">Dhilipan</span>
          <span className="text-xs text-muted-foreground ml-2">
            CSE @ Saveetha Engineering College
          </span>
        </div>
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
          © {new Date().getFullYear()} — Designed & built with care.
        </p>
      </div>
    </footer>
  );
}
