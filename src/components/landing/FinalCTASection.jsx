import React from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Star, Clock } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import GoldButton from "./GoldButton";

export default function FinalCTASection() {
  return (
    <section id="cta" className="py-24 sm:py-40 relative overflow-hidden">
      <div className="absolute inset-0 bg-[hsl(0,0%,6%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center relative z-10">
        <ScrollReveal>
          <motion.span
            className="font-body text-[10px] tracking-[0.4em] uppercase text-primary/60 block mb-5"
          >
            Ready to Transform
          </motion.span>

          <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl xl:text-7xl tracking-tight mb-6 sm:mb-8 leading-[1.1]">
            Your Best Hair<br />
            <span className="gold-text-gradient">Starts Today</span>
          </h2>

          <p className="font-body text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl mx-auto mb-8 sm:mb-10">
            Join over 28,000 customers who've made the switch. Backed by a 60-day money-back guarantee — risk free.
          </p>

          {/* Urgency */}
          <motion.div
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center gap-2 border border-primary/20 bg-primary/5 px-4 py-2 mb-8 sm:mb-10"
          >
            <Clock className="w-3.5 h-3.5 text-primary" />
            <span className="font-body text-xs tracking-wider text-primary">
              Limited stock — only 200 units remaining
            </span>
          </motion.div>

          {/* Stars */}
          <div className="flex items-center justify-center gap-2 mb-8 sm:mb-10">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-primary text-primary" />)}
            </div>
            <span className="font-body text-xs text-muted-foreground">4.9 · 28,000+ Reviews</span>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
            <GoldButton href="#">
              <ShoppingBag className="w-4 h-4" /> Shop the Serum — $64
            </GoldButton>
            <GoldButton href="#benefits" outline>
              Learn More
            </GoldButton>
          </div>

          <p className="font-body text-[11px] text-muted-foreground mt-6 sm:mt-8 leading-relaxed">
            Free shipping on orders over $60 &nbsp;·&nbsp; 60-Day money-back guarantee &nbsp;·&nbsp; Cruelty-free & vegan
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}