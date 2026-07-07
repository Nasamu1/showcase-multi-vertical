import { Link, useParams } from "react-router-dom";
import Reveal from "../../../shared/components/Reveal.jsx";
import GlassCard from "../../../shared/components/GlassCard.jsx";
import BlurText from "../../../shared/reactbits/BlurText.jsx";
import ListingCard from "../components/ListingCard.jsx";
import BookViewingForm from "../components/BookViewingForm.jsx";
import { agents, formatPrice, listings } from "../data.js";

export default function PropertyDetail() {
  const { id } = useParams();
  const listing = listings.find((l) => l.id === id);

  if (!listing) {
    return (
      <div className="px-6 pt-40 text-center">
        <h1 className="font-display text-3xl font-bold">Listing not found</h1>
        <Link to="/real-estate" className="mt-4 inline-block text-estate-400 hover:underline">← Back to listings</Link>
      </div>
    );
  }

  const agent = agents.find((a) => a.id === listing.agentId);
  const similar = listings.filter((l) => l.id !== id && l.type === listing.type).slice(0, 3);

  return (
    <div className="px-6 pb-10 pt-32">
      <div className="mx-auto max-w-6xl">
        <Link to="/real-estate" className="text-sm text-ink-300 transition hover:text-estate-400">← All listings</Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div className="group relative h-80 overflow-hidden rounded-2xl bg-ink-700 sm:h-[28rem]">
              <img src={listing.img} alt={listing.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="glass-strong absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold text-estate-300">{listing.type}</span>
            </div>
          </Reveal>

          <div>
            <BlurText text={listing.title} className="font-display text-3xl font-bold sm:text-4xl" as="h1" />
            <p className="mt-2 text-ink-300">{listing.location}</p>
            <p className="mt-4 font-display text-3xl font-bold text-estate-400">{formatPrice(listing.price)}</p>

            <div className="mt-6 flex gap-6 text-sm font-medium">
              <span>{listing.beds} beds</span>
              <span>{listing.baths} baths</span>
              <span>{listing.area.toLocaleString()} sq ft</span>
            </div>

            <p className="mt-6 leading-relaxed text-ink-200">{listing.description}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {listing.features.map((f) => (
                <span key={f} className="glass px-3 py-1.5 text-xs font-medium text-ink-200">{f}</span>
              ))}
            </div>

            {agent && (
              <GlassCard className="mt-8 flex items-center gap-4 p-4">
                <img src={agent.img} alt={agent.name} className="h-14 w-14 rounded-full object-cover" />
                <div>
                  <p className="font-semibold">{agent.name}</p>
                  <p className="text-sm text-ink-300">{agent.role} · {agent.phone}</p>
                </div>
              </GlassCard>
            )}
          </div>
        </div>

        <Reveal className="mx-auto mt-16 max-w-3xl">
          <BookViewingForm defaultPropertyId={listing.id} />
        </Reveal>

        {similar.length > 0 && (
          <div className="mt-20">
            <Reveal>
              <h2 className="font-display text-2xl font-bold">Similar {listing.type.toLowerCase()}s</h2>
            </Reveal>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {similar.map((l, i) => (
                <Reveal key={l.id} delay={i * 0.08}>
                  <ListingCard listing={l} className="h-full" />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
