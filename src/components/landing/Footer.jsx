import React from "react";
import { motion } from "framer-motion";
import { Instagram, Youtube, Twitter } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const navColumns = [
  { heading: "Shop", links: ["Radiance Serum", "Repair Mask", "Scalp Treatment", "Gift Sets"] },
  { heading: "Learn", links: ["Ingredients", "How to Use", "Science", "Blog"] },
  { heading: "Company", links: ["Our Story", "Sustainability", "Press", "Careers"] },
  { heading: "Support", links: ["FAQ", "Shipping & Returns", "Contact Us", "Track Order"] },
];

const socials = [
  { icon: Instagram, label: "Instagram" },
  { icon: Youtube, label: "YouTube" },
  { icon: Twitter, label: "Twitter" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[hsl(40,15%,18%)] pt-14 sm:pt-20 pb-8 sm:pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-10 mb-12 sm:mb-16">
            {/* Brand */}
            <div className="col-span-2 sm:col-span-3 lg:col-span-1">
              <a href="#" className="font-heading text-2xl tracking-[0.15em] text-primary block mb-4">
                [Brand Name]
              </a>
              <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6 max-w-xs">
                [Short brand description — one or two sentences about what you make and why.]
              </p>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <motion.a
                    key={s.label}
                    href="#"
                    aria-label={s.label}
                    whileHover={{ scale: 1.1, borderColor: "hsl(var(--primary) / 0.5)" }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="w-9 h-9 rounded-full border border-[hsl(40,15%,18%)] flex items-center justify-center text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    <s.icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Nav columns */}
            {navColumns.map((col) => (
              <div key={col.heading}>
                <h4 className="font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-4 sm:mb-5">
                  {col.heading}
                </h4>
                <ul className="space-y-2.5 sm:space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="border-t border-[hsl(40,15%,18%)] pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-body text-xs text-muted-foreground">
              © {new Date().getFullYear()} [Brand Name]. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              {["Privacy Policy", "Terms of Service", "Cookie Settings"].map((l) => (
                <a key={l} href="#" className="font-body text-xs text-muted-foreground hover:text-foreground transition-colors">
                  {l}
                </a>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}