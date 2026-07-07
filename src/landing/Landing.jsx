import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import GlowCard from "../shared/components/GlowCard.jsx";
import Reveal from "../shared/components/Reveal.jsx";
import Marquee from "../shared/components/Marquee.jsx";
import BlurText from "../shared/reactbits/BlurText.jsx";
import Particles, { AccentBlobs } from "../shared/reactbits/Particles.jsx";

const verticals = [
  {
    path: "/real-estate",
    accent: "#34d399",
    icon: "⌂",
    name: "Havenly Estates",
    kind: "Real-estate marketplace",
    blurb: "Property search, featured listings, agent profiles and a viewing-booking flow.",
  },
  {
    path: "/school",
    accent: "#a78bfa",
    icon: "✎",
    name: "Northbridge Academy",
    kind: "Private school",
    blurb: "Animated stats, academic programs, news & events and a multi-step admissions form.",
  },
  {
    path: "/ecommerce",
    accent: "#fbbf24",
    icon: "◈",
    name: "Kesho Supply",
    kind: "E-commerce storefront",
    blurb: "Category grid, filterable catalog, variant selection and a glass cart drawer checkout.",
  },
  {
    path: "/books",
    accent: "#fb7185",
    icon: "❧",
    name: "Foliage Books",
    kind: "Bookstore",
    blurb: "Book spotlight hero, new-releases carousel, genre browsing and restock waitlists.",
  },
];

const capabilities = [
  "Glassmorphism UI",
  "Framer Motion reveals",
  "React Bits components",
  "n8n form automation",
  "Cursor-glow cards",
  "Infinite marquees",
  "Responsive layouts",
  "Tailwind design tokens",
];

/**
 * Root landing page — introduces "Showcase" and routes visitors into the four
 * template verticals via accent-tinted glass cards.
 */
export default function Landing() {
  return (
    <div style={{ "--accent": "#a78bfa" }} className="relative min-h-screen overflow-hidden">
      <AccentBlobs />
      <Particles count={70} />

      <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-24 sm:pt-32">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass mx-auto w-fit px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-ink-200"
        >
          ✦ Showcase — a template portfolio
        </motion.p>

        <BlurText
          text="Four websites. One design system."
          className="mx-auto mt-8 max-w-3xl text-center font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl"
          delay={0.15}
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mx-auto mt-6 max-w-xl text-center text-lg leading-relaxed text-ink-300"
        >
          A real-estate marketplace, a private school, a storefront and a bookstore — each a
          standalone template, all sharing one glassmorphism design language and n8n-ready forms.
        </motion.p>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {verticals.map((v, i) => (
            <Reveal key={v.path} delay={i * 0.08}>
              <Link to={v.path} className="block h-full" style={{ "--accent": v.accent }}>
                <GlowCard className="h-full p-7 transition-transform duration-300 hover:-translate-y-1.5">
                  <div className="flex items-start justify-between">
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl text-ink-950"
                      style={{ background: v.accent }}
                    >
                      {v.icon}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: v.accent }}>
                      {v.kind}
                    </span>
                  </div>
                  <h2 className="mt-6 font-display text-2xl font-bold">{v.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-300">{v.blurb}</p>
                  <p className="mt-6 text-sm font-semibold transition-transform duration-300 group-hover:translate-x-1" style={{ color: v.accent }}>
                    Open template →
                  </p>
                </GlowCard>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20">
          <Marquee duration={28}>
            {capabilities.map((c) => (
              <span key={c} className="glass whitespace-nowrap px-5 py-2.5 text-sm font-medium text-ink-200">
                {c}
              </span>
            ))}
          </Marquee>
        </Reveal>
      </div>
    </div>
  );
}
