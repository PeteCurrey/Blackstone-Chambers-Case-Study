"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? "bg-charcoal/95 backdrop-blur-sm border-b border-white/8" : ""
      }`}
    >
      <div className="flex items-center justify-between px-8 md:px-16 lg:px-24 py-6">
        <a href="/" className="font-mono text-xs text-ivory tracking-ultra-wide uppercase hover:text-burgundy transition-colors">
          Avorria
        </a>

        <div className="hidden md:flex items-center gap-10">
          {["Work", "About", "Services", "Contact"].map((item) => (
            <a
              key={item}
              href="#"
              className="font-body text-xs text-warm-gray tracking-widest uppercase hover:text-ivory transition-colors duration-300"
            >
              {item}
            </a>
          ))}
        </div>

        <a
          href="#"
          className="font-body text-xs text-burgundy tracking-widest uppercase border border-burgundy/40 px-5 py-2 hover:bg-burgundy hover:text-ivory hover:border-burgundy transition-all duration-300"
        >
          Enquire
        </a>
      </div>
    </motion.nav>
  );
}
