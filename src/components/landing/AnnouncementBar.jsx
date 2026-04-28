import { motion } from "framer-motion";

export default function AnnouncementBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-[60] bg-primary/90 backdrop-blur-sm py-2 text-center"
    >
      <p className="font-body text-[10px] tracking-[0.3em] uppercase text-primary-foreground font-medium">
        [Announcement — e.g. Free shipping on orders over $75]
      </p>
    </motion.div>
  );
}