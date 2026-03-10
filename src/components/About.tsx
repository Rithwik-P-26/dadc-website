"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import SectionHeading from "./SectionHeading";

function AnimatedCounter({ target, label }: { target: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, target]);

  return (
    <div ref={ref} className="text-center">
      <div
        className="text-5xl md:text-6xl font-bold tracking-tight font-display mb-2"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {count}+
      </div>
      <div className="text-white/40 text-xs tracking-[0.2em] uppercase">
        {label}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="section-padding bg-black relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="WHO WE ARE"
          subtitle="Where creativity meets technology"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
          {/* Image — slides in from left with scale */}
          <motion.div
            initial={{ opacity: 0, x: -80, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] as const }}
            className="relative aspect-[4/3] bg-white/[0.03] border border-white/10 overflow-hidden group"
          >
            <div className="absolute inset-0 flex items-center justify-center text-white/20 text-sm tracking-[0.2em]">
              {/* IMAGE PLACEHOLDER — Replace with: */}
              {/* <img src="/images/about.jpg" alt="DADC" className="w-full h-full object-cover" /> */}
              CLUB IMAGE
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.div>

          {/* Text — slides in from right */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] as const }}
          >
            <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-8">
              We are a creative collective of designers, artists, and digital
              creators at IIT Delhi Abu Dhabi. From graphic design and UI/UX to
              3D art and motion graphics, we push the boundaries of digital
              creativity.
            </p>
            <p className="text-white/50 text-base leading-relaxed mb-8">
              Our club is a space where imagination meets execution. We host
              workshops, design sprints, hackathons, and showcase exhibitions
              that bring the campus creative community together.
            </p>
            <div className="glow-line w-full" />
          </motion.div>
        </div>

        {/* Stats — scale-up reveal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
          className="grid grid-cols-3 gap-8 max-w-2xl mx-auto"
        >
          <AnimatedCounter target={50} label="Members" />
          <AnimatedCounter target={20} label="Events" />
          <AnimatedCounter target={10} label="Awards" />
        </motion.div>
      </div>
    </section>
  );
}
