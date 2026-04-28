import React from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Sparkles, TrendingUp, Shield, Droplets, Star } from "lucide-react";
import GoldButton from "./GoldButton";

const HERO_IMG = "https://media.base44.com/images/public/69ed51aedb81b4c4e0a62c55/26639e735_generated_2a4775cb.png";

const trustIcons = [
  { icon: TrendingUp, label: "Growth" },
  { icon: Shield, label: "Strength" },
  { icon: Sparkles, label: "Shine" },
  { icon: Droplets, label: "Hydration" },
];

const stagger = {
  container: { hidden: {}, show: { transition: { staggerChildren: 0.13 } } },
  item: {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  },
};

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-primary/4 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-24 sm:pt-32 pb-16 sm:pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-8 items-center">

          {/* ── Text LEFT ── */}
          <motion.div
            className="order-2 lg:order-1"
            variants={stagger.container}
            initial="hidden"
            animate="show"
          >
            <motion.span variants={stagger.item} className="font-body text-[10px] tracking-[0.4em] uppercase text-primary/70 block mb-4">
              [Your Tagline Here]
            </motion.span>

            <motion.h1 variants={stagger.item} className="font-heading text-4xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[1.0] tracking-tight mb-6 uppercase">
              [Hero Headline]<br />
              <span className="gold-text-gradient">[Value Proposition]</span>
            </motion.h1>

            <motion.p variants={stagger.item} className="font-body text-sm sm:text-base text-muted-foreground max-w-xs leading-relaxed mb-8">
              [Describe your product's key benefit in 1–2 sentences. What does it do, and why does it matter to your customer?]
            </motion.p>

            <motion.div variants={stagger.item} className="mb-10">
              <GoldButton href="#cta">
                <ShoppingBag className="w-4 h-4" /> Shop Now &nbsp;→
              </GoldButton>
            </motion.div>

            <motion.div variants={stagger.item} className="flex flex-wrap items-center gap-5 sm:gap-6 border-t border-border/30 pt-6 sm:pt-8">
              {trustIcons.map((t, i) => (
                <div key={i} className="flex flex-col items-start gap-1 group cursor-default">
                  <t.icon className="w-4 h-4 text-primary/60 mb-1" />
                  <span className="font-body text-[9px] tracking-[0.2em] uppercase text-muted-foreground leading-tight">{t.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Image RIGHT ── */}
          <motion.div
            className="order-1 lg:order-2 flex justify-center lg:justify-end overflow-hidden"
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative animate-float">
              <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl scale-75" />
              <img
                src={HERO_IMG}
                alt="AURÉLIA Premium Hair Serum"
                className="relative z-10 w-52 sm:w-72 lg:w-96 xl:w-[430px] drop-shadow-2xl"
              />

              {/* Rating badge */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute right-0 top-10 sm:top-16 bg-[hsl(0,0%,7%)]/90 backdrop-blur-md border border-[hsl(40,15%,18%)] rounded-xl px-2.5 py-2 z-20"
              >
                <div className="flex gap-0.5 mb-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-2.5 h-2.5 fill-primary text-primary" />)}
                </div>
                <p className="font-body text-[10px] text-muted-foreground">[X,000]+ Reviews</p>
              </motion.div>

              {/* Best seller badge */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -left-1 sm:-left-6 bottom-16 sm:bottom-24 bg-primary/10 border border-primary/25 backdrop-blur-md rounded-xl px-3 py-2.5 z-20"
              >
                <p className="font-body text-[10px] tracking-[0.18em] uppercase text-primary font-medium">✦ [Badge Text]</p>
                <p className="font-body text-[9px] text-muted-foreground mt-0.5">[Subtext]</p>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}