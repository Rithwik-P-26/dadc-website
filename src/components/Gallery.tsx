"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "./SectionHeading";

const categories = ["All", "Design", "Art", "3D", "Photo"];

const galleryItems = [
  { id: 1, title: "Neon Dreams", category: "Art" },
  { id: 2, title: "Brand System", category: "Design" },
  { id: 3, title: "Abstract Form", category: "3D" },
  { id: 4, title: "Urban Lens", category: "Photo" },
  { id: 5, title: "Type Specimen", category: "Design" },
  { id: 6, title: "Digital Bloom", category: "Art" },
  { id: 7, title: "Campus Life", category: "Photo" },
  { id: 8, title: "Wireframe World", category: "3D" },
  { id: 9, title: "Poster Series", category: "Design" },
];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <section id="gallery" className="section-padding bg-black relative">
      <div className="max-w-7xl mx-auto">
        {/* Heading with clip-path reveal */}
        <motion.div
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          whileInView={{ clipPath: "inset(0% 0 0 0)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] as const }}
        >
          <SectionHeading
            title="OUR WORK"
            subtitle="A showcase of creativity from our members"
          />
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
          className="flex flex-wrap gap-4 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`text-xs tracking-[0.2em] uppercase px-5 py-2 border transition-all duration-300 ${
                activeFilter === cat
                  ? "border-white bg-white text-black"
                  : "border-white/15 text-white/50 hover:border-white/40 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* CSS Grid gallery */}
        <motion.div layout className="gallery-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.05,
                  ease: [0.22, 1, 0.36, 1] as const,
                }}
                className="group relative overflow-hidden cursor-pointer"
                data-cursor="pointer"
              >
                <div className="w-full h-full bg-white/[0.03] border border-white/5 group-hover:border-white/25 transition-all duration-500 flex items-center justify-center relative overflow-hidden">
                  {/* Replace with: <img src={`/images/gallery/${item.id}.jpg`} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" /> */}
                  <span className="text-white/10 text-xs tracking-[0.2em]">
                    {item.category.toUpperCase()}
                  </span>

                  {/* Hover overlay — slides up from bottom */}
                  <div className="absolute inset-0 bg-black/75 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col items-center justify-center">
                    <h4
                      className="font-display text-lg font-bold tracking-[0.1em]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {item.title}
                    </h4>
                    <span className="text-white/40 text-xs tracking-[0.2em] mt-2">
                      {item.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-20 text-white/20 text-sm tracking-[0.2em]">
            No items in this category yet.
          </div>
        )}
      </div>
    </section>
  );
}
