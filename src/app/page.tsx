"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const metrics = [
  { value: "+61%", label: "Client Enquiries", sub: "Qualified inbound leads" },
  { value: "+210%", label: "Thought Leadership", sub: "Article views & downloads" },
  { value: "+78%", label: "Recruitment Apps", sub: "Graduate & lateral hires" },
  { value: "3m 45s", label: "Session Duration", sub: "Up from 52 seconds" },
];

const deliverables = [
  "Complete website redesign across 60+ pages",
  "Dynamic expertise sections with interactive case study mapping",
  "Individual partner & team profiles with thought leadership integration",
  "Client portal gateway with secure document exchange",
  "Insights hub consolidating articles, briefings & event recordings",
  "Multi-jurisdiction capability matrix (interactive)",
  "Recruitment section with graduate programme showcase & application portal",
];

const stack = [
  { name: "Next.js 14", role: "Framework" },
  { name: "Sanity CMS", role: "Content with legal compliance workflow" },
  { name: "Algolia", role: "Site-wide search" },
  { name: "iManage", role: "Secure document portal" },
];

function MetricCard({ value, label, sub, index }: { value: string; label: string; sub: string; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="border border-white/10 p-8 flex flex-col gap-4 relative overflow-hidden group hover:border-burgundy/50 transition-colors duration-500"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-burgundy/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="font-display text-6xl md:text-7xl font-light text-ivory leading-none">{value}</div>
      <div>
        <div className="font-body text-sm font-medium text-white/90 tracking-widest uppercase mb-1">{label}</div>
        <div className="font-body text-xs text-warm-gray">{sub}</div>
      </div>
    </motion.div>
  );
}

export default function CaseStudy09() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], ["0%", "15%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  return (
    <main className="bg-charcoal text-ivory grain min-h-screen">
      <Nav />

      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 h-[2px] bg-burgundy z-50 origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Hero */}
      <section className="relative h-screen flex items-end overflow-hidden">
        {/* Background geometric */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-burgundy/8 to-transparent" />
          <div className="absolute bottom-0 left-0 w-px h-2/3 bg-gradient-to-t from-burgundy/60 to-transparent" />
          <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full border border-white/3 -translate-y-1/2 translate-x-1/2" />
          <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] rounded-full border border-white/5 -translate-y-1/2 translate-x-1/2" />
        </div>

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 w-full pb-24 px-8 md:px-16 lg:px-24"
        >
          {/* Case study label */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-4 mb-8"
          >
            <span className="font-mono text-xs text-burgundy tracking-ultra-wide uppercase">Avorria</span>
            <span className="w-12 h-px bg-burgundy/60" />
            <span className="font-mono text-xs text-warm-gray tracking-widest uppercase">Case Study #09</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(3rem,8vw,8rem)] font-light leading-[0.92] tracking-tight max-w-4xl"
          >
            Blackstone<br />
            <span className="italic text-ivory/70">Chambers</span> LLP
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-8 flex flex-wrap gap-6 items-center"
          >
            <span className="font-body text-sm text-warm-gray">Legal / Professional Services</span>
            <span className="w-1 h-1 rounded-full bg-warm-gray/40" />
            <span className="font-body text-sm text-warm-gray">London, United Kingdom</span>
            <span className="w-1 h-1 rounded-full bg-warm-gray/40" />
            <span className="font-body text-sm text-warm-gray">12 weeks · 2024</span>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 right-8 md:right-16 flex flex-col items-center gap-3"
        >
          <span className="font-mono text-[10px] text-warm-gray/60 tracking-widest uppercase rotate-90 origin-center mb-2">Scroll</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-px h-12 bg-gradient-to-b from-burgundy/80 to-transparent"
          />
        </motion.div>
      </section>

      {/* The quote divider */}
      <section className="border-y border-white/8 py-16 px-8 md:px-16 lg:px-24 overflow-hidden">
        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(1.5rem,3.5vw,2.8rem)] font-light italic leading-relaxed text-ivory/80 max-w-5xl"
        >
          "Every law firm website looks the same — dark blue, serif font, photograph of a glass building. We want to be the firm that makes other firms' websites look dated."
        </motion.blockquote>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 flex items-center gap-3"
        >
          <span className="w-8 h-px bg-burgundy" />
          <span className="font-body text-xs text-warm-gray tracking-widest uppercase">Richard Blackstone QC, Senior Partner</span>
        </motion.div>
      </section>

      {/* Challenge + Overview */}
      <section className="py-28 px-8 md:px-16 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="sticky top-24">
              <div className="font-mono text-[10px] text-burgundy tracking-ultra-wide uppercase mb-6">01 — Context</div>
              <h2 className="font-display text-5xl md:text-6xl font-light leading-tight">
                The<br />
                <span className="italic">Challenge</span>
              </h2>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 space-y-8"
          >
            <div className="space-y-6 text-ivory/75 font-body leading-relaxed text-lg">
              <p>
                Blackstone Chambers LLP — a respected mid-sized London firm of 48 partners — had built their reputation on excellence in commercial litigation and cross-border dispute resolution. Their digital presence told a different story.
              </p>
              <p>
                Last meaningfully updated in 2019, their website was indistinguishable from the hundreds of other law firms occupying the same digital real estate: stock handshakes, serif font on navy, a team page that read like a phone directory. In an era of digital-first client decisions, the firm was invisible.
              </p>
              <p>
                The insight that drove the brief was both simple and bold: the legal sector's universal resistance to distinctive digital design was an opportunity. The first firm to break the mould wouldn't just look better — they would redefine the category.
              </p>
            </div>

            <div className="border border-white/10 p-8 bg-white/2">
              <div className="font-mono text-[10px] text-warm-gray tracking-ultra-wide uppercase mb-4">The constraint</div>
              <p className="font-display text-2xl italic font-light text-ivory/80 leading-relaxed">
                "Modern and dynamic while still communicating absolute authority and discretion."
              </p>
            </div>

            {/* Company snapshot */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
              {[
                { n: "48", l: "Partners" },
                { n: "180", l: "Total headcount" },
                { n: "Est. 1994", l: "Founded" },
              ].map((item, i) => (
                <div key={i} className="border border-white/8 p-5">
                  <div className="font-display text-3xl font-light text-ivory">{item.n}</div>
                  <div className="font-body text-xs text-warm-gray mt-1">{item.l}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Design Direction */}
      <section className="py-28 px-8 md:px-16 lg:px-24 border-t border-white/8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="sticky top-24">
              <div className="font-mono text-[10px] text-burgundy tracking-ultra-wide uppercase mb-6">02 — Direction</div>
              <h2 className="font-display text-5xl md:text-6xl font-light leading-tight">
                Design<br />
                <span className="italic">Vision</span>
              </h2>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 space-y-10"
          >
            <p className="font-body text-lg text-ivory/75 leading-relaxed">
              Moving decisively away from legal navy into a palette of charcoal, warm grey, and deep burgundy. Every creative decision had to earn its place — this wasn't a rebrand for novelty but a repositioning to capture the firm's genuine character.
            </p>

            {/* Palette */}
            <div>
              <div className="font-mono text-[10px] text-warm-gray tracking-widest uppercase mb-4">Colour palette</div>
              <div className="flex gap-3">
                {[
                  { hex: "#1C1C1E", name: "Charcoal" },
                  { hex: "#3C3C3E", name: "Deep grey" },
                  { hex: "#8C8680", name: "Warm grey" },
                  { hex: "#6B2737", name: "Burgundy" },
                  { hex: "#C4A55A", name: "Gold" },
                  { hex: "#F5F2EC", name: "Ivory" },
                ].map((c, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scaleY: 0 }}
                    whileInView={{ opacity: 1, scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="flex-1 flex flex-col gap-2"
                  >
                    <div className="h-16 rounded-sm" style={{ backgroundColor: c.hex }} />
                    <div className="font-mono text-[9px] text-warm-gray/70">{c.name}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { title: "Photography", body: "Editorial, shot on location at Lincoln's Inn Fields. Genuine working environments — no staged stock." },
                { title: "Typography", body: "Contemporary serif — traditional roots, modern proportions. Authority without stiffness." },
                { title: "Motion", body: "Subtle scroll animations, dynamic data visualisations, micro-interactions that reward exploration." },
                { title: "Tone", body: "A beautifully appointed boardroom where serious people make serious decisions — but with a whisky on the side table." },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="border border-white/8 p-6 hover:border-burgundy/30 transition-colors duration-500"
                >
                  <div className="font-mono text-[10px] text-burgundy tracking-widest uppercase mb-3">{item.title}</div>
                  <p className="font-body text-sm text-ivory/65 leading-relaxed">{item.body}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-28 px-8 md:px-16 lg:px-24 border-t border-white/8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4"
          >
            <div className="sticky top-24">
              <div className="font-mono text-[10px] text-burgundy tracking-ultra-wide uppercase mb-6">03 — Scope</div>
              <h2 className="font-display text-5xl md:text-6xl font-light leading-tight">
                What we<br />
                <span className="italic">built</span>
              </h2>
            </div>
          </motion.div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-white/8">
              {deliverables.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="py-5 flex items-start gap-6 group cursor-default"
                >
                  <span className="font-mono text-[10px] text-burgundy/60 mt-1 w-6 shrink-0 group-hover:text-burgundy transition-colors">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-body text-base text-ivory/70 group-hover:text-ivory transition-colors duration-300 leading-relaxed">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Tech stack */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-16 border border-white/8 p-8"
            >
              <div className="font-mono text-[10px] text-warm-gray tracking-ultra-wide uppercase mb-6">Technology stack</div>
              <div className="grid sm:grid-cols-2 gap-4">
                {stack.map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-1 h-1 rounded-full bg-burgundy mt-2 shrink-0" />
                    <div>
                      <div className="font-body text-sm text-ivory font-medium">{item.name}</div>
                      <div className="font-body text-xs text-warm-gray mt-0.5">{item.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-28 px-8 md:px-16 lg:px-24 border-t border-white/8 bg-white/2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="font-mono text-[10px] text-burgundy tracking-ultra-wide uppercase mb-4">04 — Results</div>
          <h2 className="font-display text-5xl md:text-6xl font-light leading-tight">
            The<br />
            <span className="italic">numbers</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((m, i) => (
            <MetricCard key={i} {...m} index={i} />
          ))}
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-32 px-8 md:px-16 lg:px-24 border-t border-white/8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-burgundy/5 to-transparent" />
        <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full border border-white/3" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-w-4xl"
        >
          <div className="font-mono text-[10px] text-burgundy tracking-ultra-wide uppercase mb-10">05 — Testimonial</div>
          <div className="font-display text-7xl text-burgundy/20 leading-none mb-6 select-none">"</div>
          <blockquote className="font-display text-[clamp(1.4rem,3vw,2.4rem)] font-light italic leading-relaxed text-ivory/80">
            We were sceptical — law firms don't tend to get excited about websites. But from the first presentation, Avorria showed us what we were missing. Within six months, we've had three major clients tell us they chose Blackstone partly because the website gave them confidence we were a modern, forward-thinking firm.
          </blockquote>
          <div className="mt-10 flex items-center gap-4">
            <div className="w-12 h-px bg-burgundy" />
            <div>
              <div className="font-body text-sm text-ivory font-medium">Richard Blackstone QC</div>
              <div className="font-body text-xs text-warm-gray mt-0.5">Senior Partner, Blackstone Chambers LLP</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="py-24 px-8 md:px-16 lg:px-24 border-t border-white/8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="font-mono text-[10px] text-warm-gray tracking-ultra-wide uppercase mb-4">Next case study</div>
            <h3 className="font-display text-4xl md:text-5xl font-light italic">Explore more work →</h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#"
              className="inline-flex items-center gap-3 border border-burgundy text-burgundy px-8 py-4 font-body text-sm tracking-widest uppercase hover:bg-burgundy hover:text-ivory transition-all duration-300"
            >
              Start a project
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-3 border border-white/20 text-ivory/70 px-8 py-4 font-body text-sm tracking-widest uppercase hover:border-white/50 hover:text-ivory transition-all duration-300"
            >
              All work
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
