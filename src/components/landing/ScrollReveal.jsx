import { motion } from "framer-motion";

export default function ScrollReveal({ children, className = "", delay = 0, direction = "up" }) {
  const initial = {
    up: { opacity: 0, y: 36 },
    left: { opacity: 0, x: -36 },
    right: { opacity: 0, x: 36 },
    fade: { opacity: 0 },
    scale: { opacity: 0, scale: 0.94 },
  }[direction] ?? { opacity: 0, y: 36 };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}