import { motion } from "framer-motion";

/**
 * React Bits–style "Blur Text" reveal: each word animates from blurred +
 * offset to sharp, staggered. Used for hero headlines across verticals.
 */
export default function BlurText({ text, className = "", delay = 0, as: Tag = "h1" }) {
  const words = text.split(" ");
  return (
    <Tag className={className}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          className="inline-block will-change-transform"
          initial={{ opacity: 0, filter: "blur(10px)", y: 16 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.55, delay: delay + i * 0.08, ease: [0.21, 0.65, 0.36, 1] }}
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </Tag>
  );
}
