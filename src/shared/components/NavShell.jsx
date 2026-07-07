import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Shared sticky nav shell used on every route. Starts transparent and morphs
 * into a frosted glass bar (blur + border + shrink) once the page scrolls.
 * Each vertical passes its own brand, accent-tinted links and CTA.
 */
export default function NavShell({ brand, icon, homePath = "/", links = [], cta }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <motion.nav
        animate={{
          backgroundColor: scrolled ? "rgba(11,14,23,0.72)" : "rgba(11,14,23,0)",
          borderColor: scrolled ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0)",
          paddingTop: scrolled ? "0.625rem" : "1rem",
          paddingBottom: scrolled ? "0.625rem" : "1rem",
        }}
        transition={{ duration: 0.35 }}
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-5 ${
          scrolled ? "backdrop-blur-xl shadow-[0_8px_40px_-12px_rgba(0,0,0,0.6)]" : ""
        }`}
      >
        <Link to={homePath} className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg text-base text-ink-950"
            style={{ background: "var(--accent)" }}
          >
            {icon}
          </span>
          {brand}
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) =>
            l.href.startsWith("#") ? (
              <a key={l.href} href={l.href} className="text-sm font-medium text-ink-200 transition hover:text-accent">
                {l.label}
              </a>
            ) : (
              <NavLink key={l.href} to={l.href} className="text-sm font-medium text-ink-200 transition hover:text-accent">
                {l.label}
              </NavLink>
            )
          )}
          {cta}
          <Link
            to="/"
            className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-ink-300 transition hover:border-white/30 hover:text-ink-100"
            title="Back to the Showcase hub"
          >
            ✦ Showcase
          </Link>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          {cta}
          <button
            onClick={() => setOpen((o) => !o)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-ink-100"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="glass-strong mx-auto mt-2 flex max-w-6xl flex-col gap-1 p-3 md:hidden"
          >
            {links.map((l) =>
              l.href.startsWith("#") ? (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-200 hover:bg-white/5">
                  {l.label}
                </a>
              ) : (
                <NavLink key={l.href} to={l.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-200 hover:bg-white/5">
                  {l.label}
                </NavLink>
              )
            )}
            <Link to="/" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-semibold text-ink-300 hover:bg-white/5">
              ✦ Back to Showcase
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
