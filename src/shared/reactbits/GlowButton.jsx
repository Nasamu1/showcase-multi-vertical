import { motion } from "framer-motion";

/**
 * React Bits–style glowing button: accent gradient fill, hover lift + outer
 * glow in the active vertical's accent color. `variant="ghost"` renders the
 * glass outline version.
 */
export default function GlowButton({ children, variant = "solid", className = "", as: Tag = motion.button, ...rest }) {
  const base =
    "relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-shadow duration-300 disabled:cursor-not-allowed disabled:opacity-60";
  const styles =
    variant === "solid"
      ? "text-ink-950 shadow-[0_0_0_0_transparent] hover:shadow-[0_8px_32px_-6px_var(--accent)]"
      : "glass text-ink-100 hover:border-[color:var(--accent)] hover:shadow-[0_8px_32px_-10px_var(--accent)]";

  return (
    <Tag
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`${base} ${styles} ${className}`}
      style={
        variant === "solid"
          ? { background: "linear-gradient(120deg, var(--accent), color-mix(in srgb, var(--accent) 65%, white))" }
          : undefined
      }
      {...rest}
    >
      {children}
    </Tag>
  );
}
