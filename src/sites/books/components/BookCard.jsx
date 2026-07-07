import { Link } from "react-router-dom";
import GlowCard from "../../../shared/components/GlowCard.jsx";
import { formatUSD } from "../data.js";

/** Glass book card with tall cover and hover zoom, used in grids and the marquee. */
export default function BookCard({ book, className = "" }) {
  return (
    <Link to={`/books/book/${book.id}`} className={`block ${className}`}>
      <GlowCard className="h-full transition-transform duration-300 hover:-translate-y-1.5">
        <div className="relative aspect-[2/3] overflow-hidden rounded-t-2xl bg-ink-700">
          <img
            src={book.cover}
            alt={`Cover of ${book.title}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {!book.inStock && (
            <span className="glass-strong absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold text-books-300">
              Out of stock
            </span>
          )}
        </div>
        <div className="p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-books-400">{book.genre}</p>
          <h3 className="mt-1.5 font-display text-base font-bold leading-snug">{book.title}</h3>
          <p className="mt-0.5 text-sm text-ink-300">{book.author}</p>
          <div className="mt-3 flex items-center justify-between text-sm">
            <span className="font-display font-bold text-books-400">{formatUSD(book.price)}</span>
            <span className="text-ink-300">★ {book.rating}</span>
          </div>
        </div>
      </GlowCard>
    </Link>
  );
}
