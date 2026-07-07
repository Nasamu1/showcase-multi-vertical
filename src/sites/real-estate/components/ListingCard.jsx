import { Link } from "react-router-dom";
import GlowCard from "../../../shared/components/GlowCard.jsx";
import { formatPrice } from "../data.js";

/** Glass listing card with hover-zoom photo, used in the grid and marquee. */
export default function ListingCard({ listing, className = "" }) {
  return (
    <Link to={`/real-estate/property/${listing.id}`} className={`block ${className}`}>
      <GlowCard className="h-full transition-transform duration-300 hover:-translate-y-1.5">
        <div className="relative h-52 overflow-hidden rounded-t-2xl bg-ink-700">
          <img
            src={listing.img}
            alt={listing.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <span className="glass-strong absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold text-estate-300">
            {listing.type}
          </span>
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg font-bold leading-snug">{listing.title}</h3>
            <p className="whitespace-nowrap font-display text-lg font-bold text-estate-400">{formatPrice(listing.price)}</p>
          </div>
          <p className="mt-1 text-sm text-ink-300">{listing.location}</p>
          <div className="mt-4 flex gap-4 border-t border-white/5 pt-4 text-xs font-medium text-ink-200">
            <span>{listing.beds} beds</span>
            <span>{listing.baths} baths</span>
            <span>{listing.area.toLocaleString()} sq ft</span>
          </div>
        </div>
      </GlowCard>
    </Link>
  );
}
