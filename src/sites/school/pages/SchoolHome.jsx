import { motion } from "framer-motion";
import Reveal from "../../../shared/components/Reveal.jsx";
import Marquee from "../../../shared/components/Marquee.jsx";
import GlassCard from "../../../shared/components/GlassCard.jsx";
import GlowCard from "../../../shared/components/GlowCard.jsx";
import BlurText from "../../../shared/reactbits/BlurText.jsx";
import CountUp from "../../../shared/reactbits/CountUp.jsx";
import GlowButton from "../../../shared/reactbits/GlowButton.jsx";
import Particles, { AccentBlobs } from "../../../shared/reactbits/Particles.jsx";
import AdmissionsForm from "../components/AdmissionsForm.jsx";
import { accolades, news, programs, stats } from "../data.js";

export default function SchoolHome() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden px-6 pb-16 pt-36 sm:pt-44">
        <AccentBlobs />
        <Particles count={45} />
        <div className="relative mx-auto max-w-6xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass mx-auto w-fit px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-school-300"
          >
            Admissions open for Fall 2026
          </motion.p>
          <BlurText
            text="Where curious minds become confident ones."
            className="mx-auto mt-8 max-w-3xl font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl"
            delay={0.15}
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85 }}
            className="mx-auto mt-6 max-w-xl text-lg text-ink-300"
          >
            Northbridge Academy is a co-educational day and boarding school on a 12-acre
            green campus in Denver, Colorado — small classes, big ambitions, 38 years of results.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <GlowButton as={motion.a} href="#apply">Start an application</GlowButton>
            <GlowButton as={motion.a} href="#programs" variant="ghost">Explore programs</GlowButton>
          </motion.div>
        </div>
      </section>

      {/* Animated count-up stats strip */}
      <section className="px-6 py-10">
        <Reveal className="mx-auto max-w-6xl">
          <GlassCard className="grid grid-cols-2 gap-8 p-8 sm:grid-cols-4 sm:p-10">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <CountUp
                  to={s.value}
                  suffix={s.suffix || ""}
                  decimals={s.decimals || 0}
                  className="font-display text-4xl font-bold text-school-400 sm:text-5xl"
                />
                <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-ink-300">{s.label}</p>
              </div>
            ))}
          </GlassCard>
        </Reveal>
      </section>

      {/* Accolades marquee */}
      <section className="py-10">
        <Marquee duration={35}>
          {accolades.map((a) => (
            <span key={a} className="glass flex items-center gap-2.5 whitespace-nowrap px-5 py-3 text-sm font-medium text-ink-200">
              <span className="text-school-400">✦</span> {a}
            </span>
          ))}
        </Marquee>
      </section>

      {/* Programs grid */}
      <section id="programs" className="scroll-mt-28 px-6 py-14">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-school-400">Academics</p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">A pathway for every learner</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 0.08}>
                <GlowCard className="h-full p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{p.icon}</span>
                    <span className="glass rounded-full px-3 py-1 text-xs font-semibold text-school-300">{p.ages}</span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-300">{p.blurb}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* News & events */}
      <section id="news" className="scroll-mt-28 px-6 py-14">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-school-400">Campus life</p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">News & events</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {news.map((n, i) => (
              <Reveal key={n.id} delay={i * 0.08}>
                <GlowCard className="h-full">
                  <div className="h-44 overflow-hidden rounded-t-2xl bg-ink-700">
                    <img src={n.img} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold uppercase tracking-wider text-school-400">{n.tag}</span>
                      <span className="text-ink-300">{n.date}</span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold leading-snug">{n.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-300">{n.blurb}</p>
                  </div>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions form */}
      <section id="apply" className="scroll-mt-28 px-6 py-14">
        <Reveal className="mx-auto max-w-3xl">
          <AdmissionsForm />
        </Reveal>
      </section>
    </>
  );
}
