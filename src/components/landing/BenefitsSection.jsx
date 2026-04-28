import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Shield, Leaf, Zap } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";

const benefits = [
  {
    icon: Sparkles,
    title: "Instant Shine",
    desc: "A single application delivers mirror-like shine that lasts all day — no buildup, no grease.",
  },
  {
    icon: Shield,
    title: "Frizz Control",
    desc: "Our advanced formula seals the cuticle to lock out humidity and eliminate frizz in any climate.",
  },
  {
    icon: Leaf,
    title: "Clean Ingredients",
    desc: "Free from sulfates, parabens, and silicones. Every ingredient is ethically sourced and dermatologist-tested.",
  },
  {
    icon: Zap,
    title: "30-Day Results",
    desc: "Clinically shown to improve hair strength by 78% and reduce breakage within the first month of use.",
  },
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className="py-20 sm:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-[hsl(0,0%,6%)] to-background pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative">
        <ScrollReveal>
          <div className="text-left mb-14 sm:mb-20 max-w-xl">
            <SectionLabel>Why It Works</SectionLabel>
            <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl tracking-tight">
              Science Meets<br />
              <span className="gold-text-gradient">Luxury</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-2">
          {benefits.map((b, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4, backgroundColor: "hsl(0,0%,7%)" }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="group text-center p-6 sm:p-8 border border-transparent hover:border-[hsl(40,15%,18%)] transition-colors duration-500 cursor-default rounded-sm"
              >
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.3 }}
                  className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-5 sm:mb-6 rounded-full border border-[hsl(40,15%,18%)] flex items-center justify-center group-hover:border-primary/40 group-hover:gold-glow-sm transition-all duration-500"
                >
                  <b.icon className="w-5 h-5 text-primary/60 group-hover:text-primary transition-colors duration-300" />
                </motion.div>
                <h3 className="font-heading text-lg sm:text-xl mb-2 sm:mb-3 tracking-wide">{b.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}