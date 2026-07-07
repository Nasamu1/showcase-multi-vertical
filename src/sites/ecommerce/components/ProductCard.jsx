import { Link } from "react-router-dom";
import GlowCard from "../../../shared/components/GlowCard.jsx";
import { formatUSD } from "../data.js";

/** Glass product card with hover-zoom image, used in the catalog grid. */
export default function ProductCard({ product }) {
  return (
    <Link to={`/ecommerce/product/${product.id}`} className="block h-full">
      <GlowCard className="h-full transition-transform duration-300 hover:-translate-y-1.5">
        <div className="relative aspect-square overflow-hidden rounded-t-2xl bg-ink-700">
          <img
            src={product.img}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <span className="glass-strong absolute right-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold text-shop-300">
            ★ {product.rating}
          </span>
        </div>
        <div className="p-5">
          <h3 className="font-display text-lg font-bold leading-snug">{product.name}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-ink-300">{product.blurb}</p>
          <p className="mt-3 font-display text-lg font-bold text-shop-400">{formatUSD(product.price)}</p>
        </div>
      </GlowCard>
    </Link>
  );
}
