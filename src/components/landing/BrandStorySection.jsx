import React from "react";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";

const BRAND_IMG = "https://media.base44.com/images/public/69ed51aedb81b4c4e0a62c55/f177da9f5_generated_b087c24b.png";

const pillars = [
  { label: "Science-Backed Formula", desc: "Every ingredient is selected based on clinical research and proven efficacy — never trend-driven." },
  { label: "Ethical & Sustainable", desc: "Cruelty-free, sustainably sourced, and packaged in fully recyclable materials." },
  { label: "Results or Your Money Back", desc: "We stand behind every bottle with a 60-day full satisfaction guarantee — no questions asked." },
];

export default function BrandStorySection() {
  return (
    <section id="story" className="py-20 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-[hsl(0,0%,6%)] to-background pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 items-center">

          {/* Image */}
          <ScrollReveal direction="left">
            <motion.div
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.4 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-primary/5 blur-3xl rounded-full" />
              <img
                src={BRAND_IMG}
                alt="[Brand image description]"
                className="w-full rounded-sm relative z-10"
              />
              <div className="absolute bottom-5 sm:bottom-8 left-5 sm:left-8 right-5 sm:right-8 z-20 bg-[#0a0a0a]/80 backdrop-blur-md border border-[hsl(40,15%,18%)] p-4 sm:p-5">
                <p className="font-heading text-sm italic text-foreground/80 leading-relaxed">
                  "If we couldn't find a product that truly worked, we'd build one ourselves."
                </p>
                <span className="font-body text-[10px] tracking-widest uppercase text-primary/60 mt-2 block">
                  — The Founding Team
                </span>
              </div>
            </motion.div>
          </ScrollReveal>

          {/* Text */}
          <div>
            <ScrollReveal direction="right">
              <SectionLabel>Our Story</SectionLabel>
              <h2 className="font-heading text-3xl sm:text-5xl lg:text-5xl xl:text-6xl tracking-tight mb-6">
                Born from<br />
                <span className="gold-text-gradient">Frustration</span>
              </h2>
              <p className="font-body text-sm sm:text-base text-muted-foreground leading-relaxed mb-4 sm:mb-6">
                We started this brand after years of trying products that promised everything and delivered nothing. Shelves full of serums loaded with cheap fillers, aggressive chemicals, and marketing fluff — but no real results.
              </p>
              <p className="font-body text-sm sm:text-base text-muted-foreground leading-relaxed mb-10 sm:mb-12">
                So we went back to the source. Working with cosmetic chemists and trichologists, we formulated something different — a serum built entirely around what hair actually needs, backed by science and nothing else.
              </p>
            </ScrollReveal>

            <div className="space-y-5 sm:space-y-6">
              {pillars.map((p, i) => (
                <ScrollReveal key={i} delay={i * 0.1} direction="right">
                  <motion.div
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.25 }}
                    className="flex gap-4 items-start"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + 0.3, duration: 0.3, type: "spring" }}
                      className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"
                    />
                    <div>
                      <h4 className="font-heading text-base mb-1">{p.label}</h4>
                      <p className="font-body text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                    </div>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}