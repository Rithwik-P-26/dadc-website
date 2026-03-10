"use client";

import { motion } from "framer-motion";

interface MarqueeProps {
  words: string[];
  speed?: number;
  separator?: string;
  className?: string;
}

export default function Marquee({
  words,
  speed = 20,
  separator = " — ",
  className = "",
}: MarqueeProps) {
  const text = words.join(separator) + separator;

  return (
    <div
      className={`overflow-hidden border-y border-white/5 py-5 ${className}`}
    >
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: speed,
            ease: "linear",
          },
        }}
      >
        <span
          className="font-display text-sm md:text-base tracking-[0.3em] uppercase text-white/15 pr-0"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {text}
          {text}
        </span>
      </motion.div>
    </div>
  );
}
