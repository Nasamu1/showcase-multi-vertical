import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Reveal from "../../../shared/components/Reveal.jsx";
import Marquee from "../../../shared/components/Marquee.jsx";
import BlurText from "../../../shared/reactbits/BlurText.jsx";
import GlowButton from "../../../shared/reactbits/GlowButton.jsx";
import Particles, { AccentBlobs } from "../../../shared/reactbits/Particles.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { brands, categories, products } from "../data.js";

const sorts = {
  featured: { label: "Featured", fn: () => 0 },
  "price-asc": { label: "Price: low → high", fn: (a, b) => a.price - b.price },
  "price-desc": { label: "Price: high → low", fn: (a, b) => b.price - a.price },
  rating: { label: "Top rated", fn: (a, b) => b.rating - a.rating },
};

export default function ShopHome() {
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");

  const visible = useMemo(
    () =>
      products
        .filter((p) => category === "all" || p.category === category)
        .slice()
        .sort(sorts[sort].fn),
    [category, sort]
  );

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden px-6 pb-16 pt-36 sm:pt-44">
        <AccentBlobs />
        <Particles count={45} />
        <div className="relative mx-auto max-w-6xl">
          <BlurText
            text="Gear that earns its place."
            className="max-w-2xl font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
            className="mt-5 max-w-lg text-lg text-ink-300"
          >
            Sneakers, audio and carry goods — tested hard, priced honestly, shipped nationwide in two days.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }} className="mt-9 flex gap-4">
            <GlowButton as={motion.a} href="#products">Shop the catalog</GlowButton>
            <GlowButton as={motion.a} href="#categories" variant="ghost">Browse categories</GlowButton>
          </motion.div>
        </div>
      </section>

      {/* Brand marquee */}
      <section className="py-8">
        <Marquee duration={30}>
          {brands.map((b) => (
            <span key={b} className="whitespace-nowrap px-4 font-display text-xl font-bold text-ink-300/70">
              {b}
            </span>
          ))}
        </Marquee>
      </section>

      {/* Category grid */}
      <section id="categories" className="scroll-mt-28 px-6 py-14">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-shop-400">Departments</p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Shop by category</h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.07}>
                <a href="#products" onClick={() => setCategory(c.id)} className="group block overflow-hidden rounded-2xl border border-white/10">
                  <div className="relative h-44">
                    <img src={c.img} alt={c.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent" />
                    <div className="absolute bottom-0 p-4">
                      <h3 className="font-display text-lg font-bold">{c.name}</h3>
                      <p className="text-xs text-shop-300">{c.count} products →</p>
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Product listing with filters */}
      <section id="products" className="scroll-mt-28 px-6 py-14">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-shop-400">Catalog</p>
                <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
                  All products <span className="text-ink-300">({visible.length})</span>
                </h2>
              </div>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="input-glass w-52"
                aria-label="Sort products"
              >
                {Object.entries(sorts).map(([k, v]) => (
                  <option key={k} value={k} className="bg-ink-900">{v.label}</option>
                ))}
              </select>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {[{ id: "all", name: "All" }, ...categories].map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCategory(c.id)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    category === c.id
                      ? "bg-shop-500 text-ink-950"
                      : "glass text-ink-200 hover:border-shop-400/50"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 0.06}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
