import { motion } from 'framer-motion';

export default function SectionDivider() {
  return (
    <div className="relative py-4 flex items-center justify-center overflow-hidden">
      <motion.div
        className="h-px w-full max-w-7xl mx-6"
        style={{ background: 'linear-gradient(90deg, transparent, hsl(42 62% 56% / 0.4), transparent)' }}
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        viewport={{ once: true }}
      />
      <div className="absolute w-2 h-2 rounded-full bg-primary/40" />
    </div>
  );
}