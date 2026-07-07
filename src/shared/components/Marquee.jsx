/**
 * Seamless infinite horizontal marquee. Content is rendered twice and the
 * track translates -50%, so the loop has no visible seam. Pauses on hover.
 * Used for listings carousels, logo strips, testimonials and new releases.
 */
export default function Marquee({ children, duration = 40, reverse = false, className = "", pauseOnHover = true }) {
  return (
    <div className={`group/marquee relative overflow-hidden ${className}`}>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink-950 to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink-950 to-transparent sm:w-28" />
      <div
        className={`flex w-max animate-marquee gap-6 ${pauseOnHover ? "group-hover/marquee:[animation-play-state:paused]" : ""}`}
        style={{
          "--marquee-duration": `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <div className="flex shrink-0 items-stretch gap-6">{children}</div>
        <div className="flex shrink-0 items-stretch gap-6" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
