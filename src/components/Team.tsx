"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const teamMembers = [
  { name: "ABC1", role: "President", socials: { ig: "#", li: "#" } },
  { name: "ABC2", role: "Vice President", socials: { ig: "#", li: "#" } },
  { name: "ABC3", role: "Design Lead", socials: { ig: "#", li: "#" } },
  { name: "ABC4", role: "Tech Lead", socials: { ig: "#", li: "#" } },
  { name: "ABC5", role: "Events Head", socials: { ig: "#", li: "#" } },
  { name: "ABC6", role: "Content Lead", socials: { ig: "#", li: "#" } },
  { name: "ABC7", role: "3D Artist", socials: { ig: "#", li: "#" } },
  { name: "ABC8", role: "Web Developer", socials: { ig: "#", li: "#" } },
];

function TeamCard({
  member,
  index,
}: {
  member: (typeof teamMembers)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, rotateY: 15 }}
      whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1] as const,
      }}
      className="group"
    >
      <div className="relative overflow-hidden border border-white/5 hover:border-white/20 transition-all duration-500 bg-white/[0.02]">
        <div className="aspect-[3/4] bg-white/[0.03] flex items-center justify-center relative overflow-hidden">
          {/* Replace with: <img src={`/images/team/${member.name.toLowerCase().replace(' ', '-')}.jpg`} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" /> */}
          <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center">
            <span className="text-white/20 text-2xl font-display" style={{ fontFamily: "var(--font-display)" }}>
              {member.name.split(" ").map((n) => n[0]).join("")}
            </span>
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-6">
            <div className="flex gap-4">
              <a href={member.socials.ig} className="text-white/60 hover:text-white text-xs tracking-[0.15em] transition-colors" target="_blank" rel="noopener noreferrer">IG</a>
              <a href={member.socials.li} className="text-white/60 hover:text-white text-xs tracking-[0.15em] transition-colors" target="_blank" rel="noopener noreferrer">LI</a>
            </div>
          </div>
        </div>

        <div className="p-5">
          <h4 className="font-display text-base font-bold tracking-[0.05em] mb-1" style={{ fontFamily: "var(--font-display)" }}>
            {member.name}
          </h4>
          <p className="text-white/30 text-xs tracking-[0.15em] uppercase">
            {member.role}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Team() {
  return (
    <section className="section-padding bg-black relative min-h-screen pt-32">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="THE TEAM"
          subtitle="The creative minds behind DADC"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, i) => (
            <TeamCard key={member.name} member={member} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
