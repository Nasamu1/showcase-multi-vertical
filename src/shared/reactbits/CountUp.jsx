import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";

/**
 * React Bits–style "Count Up": animates a number from 0 when it scrolls into
 * view. Used for the school stats strip and other metric callouts.
 */
export default function CountUp({ to, duration = 1.8, suffix = "", prefix = "", decimals = 0, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${prefix}${v.toFixed(decimals)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, to, duration, suffix, prefix, decimals]);

  return (
    <span ref={ref} className={className}>
      {prefix}0{suffix}
    </span>
  );
}
