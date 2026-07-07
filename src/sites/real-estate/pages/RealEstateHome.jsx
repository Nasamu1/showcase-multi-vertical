import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Reveal from "../../../shared/components/Reveal.jsx";
import Marquee from "../../../shared/components/Marquee.jsx";
import GlassCard from "../../../shared/components/GlassCard.jsx";
import GlowCard from "../../../shared/components/GlowCard.jsx";
import BlurText from "../../../shared/reactbits/BlurText.jsx";
import Particles, { AccentBlobs } from "../../../shared/reactbits/Particles.jsx";
import ListingCard from "../components/ListingCard.jsx";
import BookViewingForm from "../components/BookViewingForm.jsx";
import { agents, formatPrice, listings, propertyTypes } from "../data.js";

export default function RealEstateHome() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [maxPrice, setMaxPrice] = useState(2500);

  const filtered = useMemo(
    () =>
      listings.filter(
        (l) =>
          (type === "All" || l.type === type) &&
          l.price <= maxPrice * 1000 &&
          `${l.title} ${l.location}`.toLowerCase().includes(query.toLowerCase())
      ),
    [query, type, maxPrice]
  );

  const featured = listings.filter((l) => l.featured);

  return (
    <>
      {/* Hero with search / filter */}
      <section className="relative overflow-hidden px-6 pb-16 pt-36 sm:pt-44">
        <AccentBlobs />
        <Particles count={50} />
        <div className="relative mx-auto max-w-6xl">
          <BlurText
            text="Homes worth slowing down for."
            className="max-w-2xl font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-5 max-w-lg text-lg text-ink-300"
          >
            Hand-picked listings across the country — searched, filtered and booked for viewing in minutes.
          </motion.p>

          <Reveal delay={0.25} className="mt-10">
            <GlassCard className="grid gap-4 p-5 md:grid-cols-[1fr_auto_auto] md:items-end">
              <div>
                <label className="label-sm" htmlFor="re-search">Search</label>
                <input
                  id="re-search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="input-glass"
                  placeholder="Neighborhood, city or listing name…"
                />
              </div>
              <div>
                <label className="label-sm" htmlFor="re-type">Type</label>
                <select id="re-type" value={type} onChange={(e) => setType(e.target.value)} className="input-glass md:w-44">
                  {propertyTypes.map((t) => (
                    <option key={t} value={t} className="bg-ink-900">{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label-sm" htmlFor="re-price">Max price — {formatPrice(maxPrice * 1000)}</label>
                <input
                  id="re-price"
                  type="range"
                  min={300}
                  max={2500}
                  step={50}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="h-11 w-full accent-estate-400 md:w-52"
                />
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </section>

      {/* Featured listings grid */}
      <section id="featured" className="scroll-mt-28 px-6 py-14">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-estate-400">Featured</p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">This week's standouts</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.map((l, i) => (
              <Reveal key={l.id} delay={i * 0.08}>
                <ListingCard listing={l} className="h-full" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Infinite-scroll listings carousel */}
      <section className="py-14">
        <Reveal className="mx-auto max-w-6xl px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-estate-400">Fresh on the market</p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Keep scrolling, keep browsing</h2>
        </Reveal>
        <Reveal className="mt-10">
          <Marquee duration={55}>
            {listings.map((l) => (
              <ListingCard key={l.id} listing={l} className="w-80" />
            ))}
          </Marquee>
        </Reveal>
      </section>

      {/* Filterable results grid */}
      <section id="listings" className="scroll-mt-28 px-6 py-14">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              All listings <span className="text-ink-300">({filtered.length})</span>
            </h2>
          </Reveal>
          {filtered.length === 0 ? (
            <GlassCard className="mt-10 p-10 text-center text-ink-300">
              Nothing matches those filters — try widening the price range.
            </GlassCard>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((l, i) => (
                <Reveal key={l.id} delay={(i % 3) * 0.07}>
                  <ListingCard listing={l} className="h-full" />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Agents */}
      <section id="agents" className="scroll-mt-28 px-6 py-14">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-estate-400">The team</p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Agents who know every street</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {agents.map((a, i) => (
              <Reveal key={a.id} delay={i * 0.08}>
                <GlowCard className="h-full p-6 text-center">
                  <img
                    src={a.img}
                    alt={a.name}
                    loading="lazy"
                    className="mx-auto h-24 w-24 rounded-full border-2 border-estate-400/40 object-cover"
                  />
                  <h3 className="mt-4 font-display text-lg font-bold">{a.name}</h3>
                  <p className="mt-1 text-sm text-ink-300">{a.role}</p>
                  <p className="mt-3 text-sm font-semibold text-estate-400">{a.sales}+ homes sold</p>
                  <p className="mt-1 text-xs text-ink-300">{a.phone}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Booking form */}
      <section id="book" className="scroll-mt-28 px-6 py-14">
        <Reveal className="mx-auto max-w-3xl">
          <BookViewingForm />
        </Reveal>
      </section>
    </>
  );
}
