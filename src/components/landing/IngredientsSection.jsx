import React from "react";
import { motion } from "framer-motion";
import { Droplets, Flower2, FlaskConical, Heart } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";

const INGREDIENTS_IMG = "https://media.base44.com/images/public/69ed51aedb81b4c4e0a62c55/fc5bb79a6_generated_4a6b941a.png";

const ingredients = [
  {
    icon: Droplets,
    name: "Argan Oil",
    tag: "Deep Hydration",
    desc: "Cold-pressed from Moroccan argan kernels, it penetrates deep into the hair shaft to restore moisture and eliminate dryness.",
  },
  {
    icon: Flower2,
    name: "Camellia Extract",
    tag: "Shine & Softness",
    desc: "Rich in oleic acid, this Japanese botanical smooths the cuticle surface for unrivaled silkiness and a glossy finish.",
  },
  {
    icon: FlaskConical,
    name: "Keratin Complex",
    tag: "Strength & Repair",
    desc: "A bioavailable keratin blend that rebuilds broken protein bonds, reducing breakage and visibly thickening each strand.",
  },
  {
    icon: Heart,
    name: "Rosehip Seed Oil",
    tag: "Scalp Health",
    desc: "Packed with vitamins A and C, it nourishes the scalp, reduces inflammation, and promotes a healthy environment for growth.",
  },
];

export default function IngredientsSection() {
  return (
    <section id="ingredients" className="py-20 sm:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-[hsl(0,0%,6%)] to-background pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative">
        <ScrollReveal>
          <div className="text-right mb-14 sm:mb-20 ml-auto max-w-xl">
            <SectionLabel>What's Inside</SectionLabel>
            <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl tracking-tight">
              Ingredients That<br />
              <span className="gold-text-gradient">Actually Work</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 items-center">
          <ScrollReveal direction="left">
            <motion.div
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.4 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-primary/5 blur-3xl rounded-full" />
              <img
                src={INGREDIENTS_IMG}
                alt="Premium natural ingredients on dark marble"
                className="w-full rounded-sm relative z-10"
              />
            </motion.div>
          </ScrollReveal>

          <div className="space-y-6 sm:space-y-8">
            {ingredients.map((ing, i) => (
              <ScrollReveal key={i} delay={i * 0.1} direction="right">
                <motion.div
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.25 }}
                  className="flex gap-4 sm:gap-5 items-start group"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, borderColor: "hsl(var(--primary) / 0.5)" }}
                    transition={{ duration: 0.25 }}
                    className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-full border border-[hsl(40,15%,18%)] flex items-center justify-center"
                  >
                    <ing.icon className="w-4 h-4 text-primary/60 group-hover:text-primary transition-colors duration-300" />
                  </motion.div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-heading text-base sm:text-lg">{ing.name}</h3>
                      <span className="font-body text-[9px] tracking-[0.2em] uppercase text-primary/60 border border-primary/20 px-2 py-0.5 whitespace-nowrap">
                        {ing.tag}
                      </span>
                    </div>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">{ing.desc}</p>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}