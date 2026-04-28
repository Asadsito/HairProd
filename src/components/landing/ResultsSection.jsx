import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";

const BEFORE_AFTER_IMG = "https://media.base44.com/images/public/69ed51aedb81b4c4e0a62c55/c504b85f9_generated_image.png";

const testimonials = [
  {
    name: "James R.",
    role: "Verified Buyer",
    text: "After just three weeks my hair looks completely transformed — thicker, shinier, and actually manageable for the first time in years. I wasn't expecting this level of results.",
    stars: 5,
  },
  {
    name: "Sofia M.",
    role: "Verified Buyer",
    text: "I've tried every serum on the market. Nothing came close to this. My hair stopped breaking, the frizz is gone, and people keep asking what I changed. Absolutely worth it.",
    stars: 5,
  },
];

const stats = [
  { value: "94%", label: "Saw visible results in 30 days" },
  { value: "3x", label: "Increase in hair shine" },
  { value: "28k+", label: "Happy customers" },
];

export default function ResultsSection() {
  return (
    <section id="results" className="py-20 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <ScrollReveal>
          <div className="text-center mb-14 sm:mb-20">
            <SectionLabel>Real Results</SectionLabel>
            <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl tracking-tight">
              The Numbers<br />
              <span className="gold-text-gradient">Speak for Themselves</span>
            </h2>
            <p className="font-body text-sm sm:text-base text-muted-foreground max-w-lg mx-auto mt-4 leading-relaxed">
              Real customers, real results. No filters, no retouching — just hair that speaks for itself.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 items-center">
          {/* Before / After */}
          <ScrollReveal direction="left">
            <motion.div
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.4 }}
              className="relative"
            >
              <img
                src={BEFORE_AFTER_IMG}
                alt="[Before and after transformation image]"
                className="w-full rounded-sm"
              />
              <div className="absolute bottom-0 left-0 right-0 flex">
                <div className="flex-1 bg-[#0a0a0a]/80 backdrop-blur-sm py-3 text-center">
                  <span className="font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground">Before</span>
                </div>
                <div className="flex-1 bg-primary/15 backdrop-blur-sm py-3 text-center border-t border-primary/30">
                  <span className="font-body text-[10px] tracking-[0.3em] uppercase text-primary">After [X] Days</span>
                </div>
              </div>
            </motion.div>
          </ScrollReveal>

          {/* Testimonials + stats */}
          <div className="space-y-8 sm:space-y-10">
            {testimonials.map((t, i) => (
              <ScrollReveal key={i} delay={i * 0.15} direction="right">
                <motion.div
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.25 }}
                  className="border-l-2 border-primary/30 pl-5 sm:pl-6 py-1"
                >
                  <div className="flex gap-0.5 mb-3">
                    {[...Array(t.stars)].map((_, s) => (
                      <Star key={s} className="w-3.5 h-3.5 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="font-body text-sm sm:text-base text-foreground/85 leading-relaxed italic mb-3 sm:mb-4">
                    "{t.text}"
                  </p>
                  <div>
                    <span className="font-body text-xs font-medium text-foreground">{t.name}</span>
                    <span className="font-body text-xs text-muted-foreground ml-2">— {t.role}</span>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}

            <ScrollReveal delay={0.3}>
              <div className="flex items-center gap-4 sm:gap-8 pt-5 sm:pt-6 border-t border-[hsl(40,15%,18%)]">
                {stats.map((s, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && <div className="w-px h-10 sm:h-12 bg-[hsl(40,15%,18%)]" />}
                    <motion.div
                      whileInView={{ opacity: 1 }}
                      initial={{ opacity: 0 }}
                      viewport={{ once: true }}
                    >
                      <p className="font-heading text-2xl sm:text-3xl gold-text-gradient">{s.value}</p>
                      <p className="font-body text-[9px] sm:text-[10px] tracking-widest uppercase text-muted-foreground mt-1">
                        {s.label}
                      </p>
                    </motion.div>
                  </React.Fragment>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}