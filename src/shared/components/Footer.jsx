import { Link } from "react-router-dom";

/** Shared footer; each vertical passes its own brand + tagline. */
export default function Footer({ brand, tagline }) {
  return (
    <footer className="mt-24 border-t border-white/5 px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-lg font-bold">{brand}</p>
          <p className="mt-1 text-sm text-ink-300">{tagline}</p>
        </div>
        <div className="flex items-center gap-6 text-sm text-ink-300">
          <Link to="/" className="transition hover:text-ink-100">
            ✦ Showcase hub
          </Link>
          <span>© {new Date().getFullYear()} — template demo</span>
        </div>
      </div>
    </footer>
  );
}
