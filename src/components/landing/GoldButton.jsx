import { motion } from "framer-motion";

export default function GoldButton({ children, href = "#", outline = false, className = "" }) {
  const base =
    "inline-flex items-center justify-center gap-2 font-body text-xs tracking-[0.2em] uppercase px-10 py-4 transition-all duration-300 cursor-pointer";
  const filled =
    "gold-gradient text-[#0a0a0a] hover:opacity-90 gold-glow-sm hover:gold-glow";
  const outlineStyle =
    "border border-border/60 text-foreground hover:border-primary/60 hover:text-primary";

  return (
    <motion.a
      href={href}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${base} ${outline ? outlineStyle : filled} ${className}`}
    >
      {children}
    </motion.a>
  );
}