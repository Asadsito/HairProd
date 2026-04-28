import React from "react";
import { motion } from "framer-motion";
import { Star, ShoppingBag } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";

const PRODUCT_IMG = "https://media.base44.com/images/public/69ed51aedb81b4c4e0a62c55/fdb755799_generated_6ec94247.png";

const products = [
  { name: "Radiance Serum", desc: "Signature hair serum for shine, frizz control & strength", price: "$64", badge: "Best Seller" },
  { name: "Repair Mask", desc: "Intensive overnight treatment for damaged or over-processed hair", price: "$52", badge: null },
  { name: "Scalp Elixir", desc: "Lightweight scalp oil to boost circulation and support healthy growth", price: "$48", badge: "New" },
];

export default function ProductShowcase() {
  return (
    <section className="py-20 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <ScrollReveal>
          <div className="text-center mb-14 sm:mb-20">
            <SectionLabel>The Collection</SectionLabel>
            <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl tracking-tight">
              Every Product,<br />
              <span className="gold-text-gradient">One Standard</span>
            </h2>
            <p className="font-body text-sm text-muted-foreground max-w-md mx-auto mt-4 leading-relaxed">
              A complete hair care system designed to work together — or powerfully on its own.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="scale">
          <div className="relative mb-12 sm:mb-16">
            <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full pointer-events-none" />
            <img
              src={PRODUCT_IMG}
              alt="AURÉLIA full product collection"
              className="w-full max-w-3xl mx-auto rounded-sm relative z-10"
            />
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {products.map((p, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -5, borderColor: "hsl(var(--primary) / 0.35)" }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="group border border-[hsl(40,15%,18%)] p-6 sm:p-8 transition-colors duration-300 relative cursor-pointer"
              >
                {p.badge && (
                  <span className="absolute top-4 right-4 font-body text-[9px] tracking-[0.25em] uppercase text-primary/80 border border-primary/30 px-2 py-1">
                    {p.badge}
                  </span>
                )}
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, s) => <Star key={s} className="w-3 h-3 fill-primary text-primary" />)}
                </div>
                <h3 className="font-heading text-xl sm:text-2xl mb-1">{p.name}</h3>
                <p className="font-body text-xs text-muted-foreground mb-6">{p.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="font-heading text-xl gold-text-gradient">{p.price}</span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="font-body text-[10px] tracking-[0.2em] uppercase text-primary/70 hover:text-primary transition-colors flex items-center gap-1.5"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" /> Add
                  </motion.button>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}