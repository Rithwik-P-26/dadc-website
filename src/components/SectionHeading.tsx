"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-16 md:mb-20">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] as const }}
      >
        <h2
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-[0.1em] mb-4"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {title}
        </h2>
        <div className="glow-line w-24 mb-6" />
        {subtitle && (
          <p className="text-white/40 text-sm md:text-base tracking-[0.1em] max-w-md">
            {subtitle}
          </p>
        )}
      </motion.div>
    </div>
  );
}
