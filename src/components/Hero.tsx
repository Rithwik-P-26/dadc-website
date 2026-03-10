"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Link from "next/link";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const letterVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 2 + i * 0.08,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export default function Hero() {
  const title = "DADC";

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <HeroScene />

      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/40 via-transparent to-black pointer-events-none" />

      <div className="relative z-[2] text-center px-8">
        <div className="overflow-hidden mb-4">
          <h1
            className="font-display text-[7rem] sm:text-[10rem] md:text-[13rem] font-bold tracking-[0.3em] leading-none"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {title.split("").map((letter, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                className="inline-block"
              >
                {letter}
              </motion.span>
            ))}
          </h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.8 }}
          className="text-white/60 text-sm md:text-lg tracking-[0.4em] uppercase mb-2"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Digital Arts & Design Club
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.8, duration: 0.8 }}
          className="text-white/30 text-xs md:text-sm tracking-[0.3em] mb-12"
        >
          IIT Delhi — Abu Dhabi
        </motion.p>

        {/* Enhanced CTA with magnetic hover effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.1, duration: 0.8 }}
        >
          <Link
            href="/#gallery"
            className="group relative inline-block overflow-hidden border border-white/30 px-10 py-4 text-sm tracking-[0.2em] transition-all duration-500 hover:border-white"
          >
            <span className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
            <span className="relative z-10 flex items-center gap-3 group-hover:text-black transition-colors duration-500">
              Explore Our Work
              <svg
                className="w-4 h-4 translate-x-0 group-hover:translate-x-1.5 transition-transform duration-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-[2] flex flex-col items-center gap-2"
      >
        <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-[1px] h-8 bg-gradient-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}
