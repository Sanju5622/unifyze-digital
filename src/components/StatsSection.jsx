import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

function useCountUp(target, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = performance.now();
          const animate = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return [count, ref];
}

const stats = [
  { value: 30, suffix: '+', label: 'Happy Clients' },
  { value: 50, suffix: '+', label: 'Projects Delivered' },
  { value: 100, suffix: '%', label: 'Client Satisfaction' },
];

function StatItem({ stat }) {
  const [count, ref] = useCountUp(stat.value);
  return (
    <div ref={ref} className="text-center px-8 py-6 flex-1">
      <div className="text-4xl md:text-6xl font-bold text-primary mb-2 tabular-nums">
        {count}{stat.suffix}
      </div>
      <div className="text-xs md:text-sm text-muted-foreground tracking-[0.25em] uppercase">
        {stat.label}
      </div>
    </div>
  );
}

export default function StatsSection() {
  return (
    <motion.section
      className="w-full py-16 md:py-20 border-y border-primary/10 relative overflow-hidden"
      style={{ background: 'linear-gradient(90deg, hsl(0 0% 2%), hsl(0 0% 5%), hsl(0 0% 2%))' }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 animate-gold-pulse" />
      <div className="relative max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-around gap-8 md:gap-0 md:divide-x md:divide-primary/10">
        {stats.map((stat, i) => (
          <StatItem key={i} stat={stat} />
        ))}
      </div>
    </motion.section>
  );
}