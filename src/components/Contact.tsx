"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section className="section-padding bg-black relative min-h-screen pt-32">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title="JOIN US"
          subtitle="Be part of the creative revolution"
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
        >
          <p className="text-white/60 text-lg md:text-xl leading-relaxed mb-12 max-w-2xl">
            Whether you&apos;re a seasoned designer or just starting your creative
            journey, there&apos;s a place for you at DADC. Drop us a message and
            let&apos;s create something extraordinary together.
          </p>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const }}
              >
                <label className="block text-white/30 text-xs tracking-[0.2em] uppercase mb-3">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full bg-transparent border-b border-white/10 focus:border-white/60 outline-none pb-3 text-white text-sm tracking-wide transition-colors duration-300 placeholder:text-white/15"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
              >
                <label className="block text-white/30 text-xs tracking-[0.2em] uppercase mb-3">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full bg-transparent border-b border-white/10 focus:border-white/60 outline-none pb-3 text-white text-sm tracking-wide transition-colors duration-300 placeholder:text-white/15"
                />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
            >
              <label className="block text-white/30 text-xs tracking-[0.2em] uppercase mb-3">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="Tell us about yourself and what you'd like to create..."
                className="w-full bg-transparent border-b border-white/10 focus:border-white/60 outline-none pb-3 text-white text-sm tracking-wide transition-colors duration-300 placeholder:text-white/15 resize-none"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
            >
              <button
                type="submit"
                className="group relative inline-block overflow-hidden border border-white/30 px-10 py-4 text-sm tracking-[0.2em] uppercase transition-all duration-500 hover:border-white"
              >
                <span className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                <span className="relative z-10 flex items-center gap-3 group-hover:text-black transition-colors duration-500">
                  Send Message
                  <svg className="w-4 h-4 translate-x-0 group-hover:translate-x-1.5 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </button>
            </motion.div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
