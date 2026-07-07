import { useRef } from "react";

/**
 * Cursor-following hover glow (React Bits "Spotlight Card" pattern).
 * A radial gradient in the active vertical's accent color tracks the pointer
 * across the card surface; the glow color comes from the `--accent` CSS var.
 */
export default function GlowCard({ children, className = "", ...rest }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--glow-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--glow-y", `${e.clientY - rect.top}px`);
    el.style.setProperty("--glow-opacity", "1");
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => ref.current?.style.setProperty("--glow-opacity", "0")}
      className={`glass group relative overflow-hidden ${className}`}
      {...rest}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: "var(--glow-opacity, 0)",
          background:
            "radial-gradient(340px circle at var(--glow-x, 50%) var(--glow-y, 50%), color-mix(in srgb, var(--accent, #8b5cf6) 16%, transparent), transparent 70%)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
