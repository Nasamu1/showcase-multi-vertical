import { useEffect, useRef } from "react";

/**
 * React Bits–style "Particles" animated background: soft drifting dots in the
 * active accent color, rendered on canvas. Sits behind hero content together
 * with the AccentBlobs gradient mesh.
 */
export default function Particles({ count = 55, className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let raf;
    let particles = [];

    const accent =
      getComputedStyle(canvas.closest("[style*='--accent']") || document.documentElement)
        .getPropertyValue("--accent")
        .trim() || "#8b5cf6";

    const resize = () => {
      canvas.width = canvas.offsetWidth * devicePixelRatio;
      canvas.height = canvas.offsetHeight * devicePixelRatio;
    };

    const init = () => {
      resize();
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: (Math.random() * 1.6 + 0.6) * devicePixelRatio,
        vx: (Math.random() - 0.5) * 0.25 * devicePixelRatio,
        vy: (Math.random() - 0.5) * 0.25 * devicePixelRatio,
        alpha: Math.random() * 0.5 + 0.15,
      }));
    };

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x = (p.x + p.vx + canvas.width) % canvas.width;
        p.y = (p.y + p.vy + canvas.height) % canvas.height;
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    init();
    tick();
    window.addEventListener("resize", init);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", init);
    };
  }, [count]);

  return <canvas ref={canvasRef} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}

/** Blurred gradient-mesh blobs in the accent color, for hero backgrounds. */
export function AccentBlobs() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute -top-24 left-[8%] h-96 w-96 animate-blob-drift rounded-full opacity-25 blur-3xl"
        style={{ background: "var(--accent)" }}
      />
      <div
        className="absolute -bottom-32 right-[5%] h-[28rem] w-[28rem] animate-blob-drift rounded-full opacity-15 blur-3xl [animation-delay:-9s]"
        style={{ background: "var(--accent)" }}
      />
    </div>
  );
}
