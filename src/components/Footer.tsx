"use client";

import Link from "next/link";

const footerLinks = [
  { name: "About", href: "/#about" },
  { name: "Events", href: "/events" },
  { name: "Gallery", href: "/#gallery" },
  { name: "Team", href: "/team" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black">
      <div className="max-w-7xl mx-auto px-8 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start mb-16">
          <div>
            <h3
              className="font-display text-2xl font-bold tracking-[0.2em] mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              DADC
            </h3>
            <p className="text-white/30 text-sm leading-relaxed">
              Digital Arts & Design Club
              <br />
              IIT Delhi — Abu Dhabi
            </p>
          </div>

          <div>
            <h4 className="text-white/40 text-xs tracking-[0.2em] uppercase mb-4">
              Navigate
            </h4>
            <div className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-white/50 text-sm hover:text-white transition-colors tracking-wide"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white/40 text-xs tracking-[0.2em] uppercase mb-4">
              Connect
            </h4>
            <div className="flex flex-col gap-3">
              <a href="#" className="text-white/50 text-sm hover:text-white transition-colors tracking-wide" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="#" className="text-white/50 text-sm hover:text-white transition-colors tracking-wide" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="mailto:dadc@iitd.ac.ae" className="text-white/50 text-sm hover:text-white transition-colors tracking-wide">dadc@iitd.ac.ae</a>
            </div>
          </div>
        </div>

        <div className="glow-line w-full mb-8" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/20 text-xs tracking-[0.15em]">
            &copy; {new Date().getFullYear()} DADC — Digital Arts & Design Club. All rights reserved.
          </p>
          <p className="text-white/10 text-xs tracking-[0.15em]">
            IIT Delhi Abu Dhabi
          </p>
        </div>
      </div>
    </footer>
  );
}
