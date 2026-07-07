import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Reveal from "../../../shared/components/Reveal.jsx";
import Marquee from "../../../shared/components/Marquee.jsx";
import BlurText from "../../../shared/reactbits/BlurText.jsx";
import GlowButton from "../../../shared/reactbits/GlowButton.jsx";
import Particles, { AccentBlobs } from "../../../shared/reactbits/Particles.jsx";
import BookCard from "../components/BookCard.jsx";
import NotifyForm from "../components/NotifyForm.jsx";
import { books, formatUSD, genres } from "../data.js";

const MotionLink = motion(Link);

export default function BooksHome() {
  const [genre, setGenre] = useState("All");
  const spotlight = books.find((b) => b.spotlight) ?? books[0];
  const newReleases = books.filter((b) => b.newRelease);

  const shelf = useMemo(
    () => books.filter((b) => genre === "All" || b.genre === genre),
    [genre]
  );

  return (
    <>
      {/* Hero book spotlight */}
      <section className="relative overflow-hidden px-6 pb-16 pt-36 sm:pt-44">
        <AccentBlobs />
        <Particles count={45} />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass w-fit px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-books-300"
            >
              Book of the month
            </motion.p>
            <BlurText
              text={spotlight.title}
              className="mt-7 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl"
              delay={0.15}
            />
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-3 text-lg text-books-300">
              by {spotlight.author}
            </motion.p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }} className="mt-5 max-w-lg leading-relaxed text-ink-300">
              {spotlight.blurb}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="mt-9 flex flex-wrap items-center gap-4">
              <GlowButton as={MotionLink} to={`/books/book/${spotlight.id}`}>
                Read more — {formatUSD(spotlight.price)}
              </GlowButton>
              <GlowButton as={motion.a} href="#new-releases" variant="ghost">
                See new releases
              </GlowButton>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: 4 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.21, 0.65, 0.36, 1] }}
            className="mx-auto w-64 sm:w-72"
          >
            <div className="glass rotate-2 p-3 shadow-[0_30px_80px_-20px_rgba(244,63,94,0.35)] transition-transform duration-500 hover:rotate-0">
              <img src={spotlight.cover} alt={`Cover of ${spotlight.title}`} className="aspect-[2/3] w-full rounded-xl object-cover" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* New releases — infinite horizontal carousel */}
      <section id="new-releases" className="scroll-mt-28 py-14">
        <Reveal className="mx-auto max-w-6xl px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-books-400">Hot off the press</p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">New releases</h2>
        </Reveal>
        <Reveal className="mt-10">
          <Marquee duration={45}>
            {newReleases.map((b) => (
              <BookCard key={b.id} book={b} className="w-56" />
            ))}
          </Marquee>
        </Reveal>
      </section>

      {/* Genre filter grid */}
      <section id="genres" className="scroll-mt-28 px-6 py-14">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-books-400">The shelves</p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              Browse by genre <span className="text-ink-300">({shelf.length})</span>
            </h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {genres.map((g) => (
                <button
                  key={g}
                  onClick={() => setGenre(g)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    genre === g ? "bg-books-500 text-ink-950" : "glass text-ink-200 hover:border-books-400/50"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
            {shelf.map((b, i) => (
              <Reveal key={b.id} delay={(i % 5) * 0.05}>
                <BookCard book={b} className="h-full" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist form */}
      <section id="notify" className="scroll-mt-28 px-6 py-14">
        <Reveal className="mx-auto max-w-2xl">
          <NotifyForm />
        </Reveal>
      </section>
    </>
  );
}
