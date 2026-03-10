"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const events = [
  {
    title: "Design Hackathon 2026",
    date: "March 25, 2026",
    description:
      "48-hour design sprint where teams create solutions for real-world UX challenges.",
    tag: "Upcoming",
  },
  {
    title: "Typography Masterclass",
    date: "February 15, 2026",
    description:
      "A hands-on workshop exploring the art of type design and lettering.",
    tag: "Past",
  },
  {
    title: "3D Art Exhibition",
    date: "January 20, 2026",
    description:
      "Showcasing immersive 3D artworks created by our talented members.",
    tag: "Past",
  },
  {
    title: "Brand Identity Workshop",
    date: "December 10, 2025",
    description:
      "Learn the fundamentals of building a cohesive visual brand from scratch.",
    tag: "Past",
  },
  {
    title: "Motion Graphics Jam",
    date: "November 5, 2025",
    description:
      "Create stunning motion pieces in a collaborative, high-energy environment.",
    tag: "Past",
  },
  {
    title: "UI/UX Design Sprint",
    date: "October 18, 2025",
    description:
      "Rapid prototyping challenge — from wireframe to polished UI in 24 hours.",
    tag: "Past",
  },
];

function EventCard({
  event,
  index,
}: {
  event: (typeof events)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1] as const,
      }}
      className="group"
    >
      <div className="relative border border-white/10 bg-white/[0.02] p-8 h-full hover:border-white/30 transition-all duration-500 hover:bg-white/[0.04]">
        <span
          className={`inline-block text-[10px] tracking-[0.2em] uppercase px-3 py-1 mb-6 border ${
            event.tag === "Upcoming"
              ? "border-white/60 text-white"
              : "border-white/15 text-white/40"
          }`}
        >
          {event.tag}
        </span>

        <div className="aspect-[16/9] bg-white/[0.03] mb-6 overflow-hidden flex items-center justify-center">
          {/* Replace with: <img src="/images/events/event-name.jpg" alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" /> */}
          <span className="text-white/15 text-xs tracking-[0.2em]">
            EVENT IMAGE
          </span>
        </div>

        <h3
          className="font-display text-xl md:text-2xl font-bold tracking-[0.05em] mb-2"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {event.title}
        </h3>

        <p className="text-white/30 text-xs tracking-[0.15em] mb-4">
          {event.date}
        </p>

        <p className="text-white/50 text-sm leading-relaxed">
          {event.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Events() {
  return (
    <section className="section-padding bg-black relative min-h-screen pt-32">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="EVENTS"
          subtitle="Where we learn, create, and compete"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, i) => (
            <EventCard key={event.title} event={event} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
