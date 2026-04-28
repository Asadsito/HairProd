import React from "react";
import { motion } from "framer-motion";
import { Hand, Clock, Repeat } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";

const HOW_TO_IMG = "https://media.base44.com/images/public/69ed51aedb81b4c4e0a62c55/04344bbab_generated_image.png";

const steps = [
  {
    num: "01",
    icon: Hand,
    title: "Dispense & Warm",
    desc: "Apply 2–3 drops to your palm and rub hands together to activate the formula before use.",
  },
  {
    num: "02",
    icon: Clock,
    title: "Apply to Damp Hair",
    desc: "Work through mid-lengths to ends on freshly towel-dried hair, focusing on the driest areas. Avoid the roots.",
  },
  {
    num: "03",
    icon: Repeat,
    title: "Style as Usual",
    desc: "Blow-dry or air-dry as normal. Use daily or as needed for best long-term results.",
  },
];

export default function HowToUseSection() {
  return (
    <section id="howto" className="py-20 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <ScrollReveal>
          <div className="text-left mb-14 sm:mb-20 max-w-xl">
            <SectionLabel>The Ritual</SectionLabel>
            <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl tracking-tight">
              Simple Steps,<br />Serious Results
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 items-center">
          {/* Steps */}
          <div className="space-y-0">
            {steps.map((s, i) => (
              <ScrollReveal key={i} delay={i * 0.12} direction="left">
                <motion.div
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.25 }}
                  className="flex gap-5 sm:gap-6 items-start py-6 sm:py-8 border-b border-[hsl(40,15%,18%)] last:border-0 group"
                >
                  <div className="shrink-0 w-8 text-right">
                    <span className="font-heading text-sm gold-text-gradient opacity-70">{s.num}</span>
                  </div>
                  <motion.div
                    className="w-px self-stretch bg-[hsl(40,15%,18%)] group-hover:bg-primary/40 transition-colors duration-500"
                  />
                  <div className="flex-1 pb-2">
                    <div className="flex items-center gap-3 mb-2">
                      <s.icon className="w-4 h-4 text-primary/50" />
                      <h3 className="font-heading text-lg sm:text-xl tracking-wide">{s.title}</h3>
                    </div>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>

          {/* Image — hidden on small, shown on lg */}
          <ScrollReveal direction="right">
            <motion.div
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.4 }}
              className="relative hidden sm:block"
            >
              <div className="absolute -inset-6 bg-primary/5 blur-3xl rounded-full" />
              <img
                src={HOW_TO_IMG}
                alt="Applying AURÉLIA serum"
                className="w-full max-w-md mx-auto rounded-sm relative z-10"
              />
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}