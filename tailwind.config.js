/** @type {import('tailwindcss').Config} */

// ─── Showcase design tokens ─────────────────────────────────────────────────
// One shared dark "ink" base + a distinct accent scale per vertical.
// Shared components read the active accent through the `--accent` CSS vars
// each vertical layout sets; vertical-scoped code uses these classes directly
// (e.g. `text-estate-400`, `bg-school-500/20`).
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#070a12",
          900: "#0b0e17",
          800: "#111527",
          700: "#1a2036",
          600: "#252c47",
          300: "#8b93b0",
          200: "#b8bed4",
          100: "#e4e7f2",
        },
        estate: {
          300: "#6ee7b7",
          400: "#34d399",
          500: "#10b981",
          600: "#059669",
        },
        school: {
          300: "#c4b5fd",
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed",
        },
        shop: {
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
        },
        books: {
          300: "#fda4af",
          400: "#fb7185",
          500: "#f43f5e",
          600: "#e11d48",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        body: ['"Inter"', "system-ui", "sans-serif"],
      },
      animation: {
        marquee: "marquee var(--marquee-duration, 40s) linear infinite",
        "blob-drift": "blob-drift 18s ease-in-out infinite alternate",
        shimmer: "shimmer 2.5s linear infinite",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "blob-drift": {
          "0%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(6rem, -3rem) scale(1.15)" },
          "100%": { transform: "translate(-4rem, 4rem) scale(0.95)" },
        },
        shimmer: {
          from: { backgroundPosition: "200% 0" },
          to: { backgroundPosition: "-200% 0" },
        },
      },
    },
  },
  plugins: [],
};
