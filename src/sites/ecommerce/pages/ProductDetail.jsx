import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Reveal from "../../../shared/components/Reveal.jsx";
import BlurText from "../../../shared/reactbits/BlurText.jsx";
import GlowButton from "../../../shared/reactbits/GlowButton.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { useCart } from "../CartContext.jsx";
import { formatUSD, products } from "../data.js";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addItem } = useCart();
  const [variant, setVariant] = useState(product?.variants.options[0] ?? "");
  const [color, setColor] = useState(product?.colors[0] ?? "");

  if (!product) {
    return (
      <div className="px-6 pt-40 text-center">
        <h1 className="font-display text-3xl font-bold">Product not found</h1>
        <Link to="/ecommerce" className="mt-4 inline-block text-shop-400 hover:underline">← Back to the shop</Link>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== id).slice(0, 4);
  const chosenVariant = color ? `${variant} / ${color}` : variant;

  return (
    <div className="px-6 pb-10 pt-32">
      <div className="mx-auto max-w-6xl">
        <Link to="/ecommerce" className="text-sm text-ink-300 transition hover:text-shop-400">← All products</Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="group relative aspect-square overflow-hidden rounded-3xl bg-ink-700">
              <img src={product.img} alt={product.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="glass-strong absolute right-4 top-4 rounded-full px-3 py-1.5 text-sm font-semibold text-shop-300">
                ★ {product.rating}
              </span>
            </div>
          </Reveal>

          <div>
            <BlurText text={product.name} className="font-display text-4xl font-bold sm:text-5xl" as="h1" />
            <p className="mt-4 font-display text-2xl font-bold text-shop-400">{formatUSD(product.price)}</p>
            <p className="mt-5 leading-relaxed text-ink-200">{product.blurb}</p>

            {/* Variant selector */}
            <div className="mt-8">
              <p className="label-sm">{product.variants.label}</p>
              <div className="flex flex-wrap gap-2">
                {product.variants.options.map((o) => (
                  <button
                    key={o}
                    onClick={() => setVariant(o)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                      variant === o ? "bg-shop-500 text-ink-950" : "glass text-ink-200 hover:border-shop-400/50"
                    }`}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </div>

            {product.colors.length > 0 && (
              <div className="mt-6">
                <p className="label-sm">Color</p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setColor(c)}
                      className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                        color === c ? "bg-shop-500 text-ink-950" : "glass text-ink-200 hover:border-shop-400/50"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <GlowButton onClick={() => addItem(product, chosenVariant)} className="mt-10 w-full sm:w-auto sm:px-12">
              Add to cart — {formatUSD(product.price)}
            </GlowButton>

            <ul className="mt-8 space-y-2 text-sm text-ink-300">
              <li>✓ Free shipping over $75</li>
              <li>✓ 30-day returns, no questions</li>
              <li>✓ 12-month warranty</li>
            </ul>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-20">
            <Reveal>
              <h2 className="font-display text-2xl font-bold">You might also like</h2>
            </Reveal>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.07}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
