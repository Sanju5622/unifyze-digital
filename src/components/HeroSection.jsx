import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const HERO_IMAGE = "https://media.base44.com/images/public/6a19b71c85ee52406ce8beb1/eba158a2d_image.png";

export default function HeroSection() {
  const sparksRef = useRef(null);

  useEffect(() => {
    const container = sparksRef.current;
    if (!container) return;
    const colors = ['#ff4500', '#ff6a00', '#ff8c00', '#ffd700', '#ff2200'];
    // @ts-ignore
    const sparks = [];

    const createSpark = () => {
      const el = document.createElement('div');
      const size = Math.random() * 3 + 1.5;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const left = Math.random() * 100;
      const duration = Math.random() * 3 + 2;
      const drift = (Math.random() - 0.5) * 60;
      el.style.cssText = `position:absolute;width:${size}px;height:${size}px;border-radius:50%;background:${color};box-shadow:0 0 ${size * 2}px ${color};left:${left}%;bottom:0;pointer-events:none;animation:heroSparkRise ${duration}s ease-out forwards;--drift:${drift}px;`;
      // @ts-ignore
      container.appendChild(el);
      sparks.push(el);
      setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, duration * 1000);
    };

    const interval = setInterval(createSpark, 400);
    for (let i = 0; i < 6; i++) setTimeout(createSpark, i * 200);
    return () => {
      clearInterval(interval);
      // @ts-ignore
      sparks.forEach(s => { if (s.parentNode) s.parentNode.removeChild(s); });
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <style>{`@keyframes heroSparkRise { 0%{transform:translateX(0) translateY(0) scale(1);opacity:1} 100%{transform:translateX(var(--drift)) translateY(-90vh) scale(0.1);opacity:0} }`}</style>

      {/* Fire sparks container */}
      <div ref={sparksRef} className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 1 }} />

      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-card" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      </div>

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-primary/30 animate-float"
          style={{
            left: `${15 + i * 15}%`,
            top: `${20 + (i % 3) * 25}%`,
            animationDelay: `${i * 0.8}s`,
            animationDuration: `${4 + i * 0.5}s`,
          }}
        />
      ))}

      <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-20 w-full" style={{ zIndex: 2 }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left side */}
          <motion.div
            initial={{ opacity: 0, x: -40, filter: 'blur(10px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <p className="text-primary text-xs tracking-[0.35em] uppercase mb-8 font-medium">
              Build Beyond Ordinary.
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-[1.05] mb-8 tracking-tight">
              UNIFIED
              <br />
              SOLUTIONS.
              <br />
              <span className="text-primary">EXCEPTIONAL</span>
              <br />
              RESULTS.
            </h1>
            <p className="text-muted-foreground text-base md:text-lg max-w-xl leading-relaxed mb-10">
              Unifyze empowers businesses by unifying technology, creativity, branding, and strategy to drive growth, efficiency, and lasting impact.
            </p>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-semibold tracking-[0.15em] uppercase text-sm hover:shadow-[0_0_40px_rgba(212,166,74,0.3)] transition-all duration-500 relative overflow-hidden"
            >
              <span className="relative z-10">Get Started</span>
              <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </Link>
          </motion.div>

          {/* Right side — Horse hologram */}
          <motion.div
            className="relative flex items-center justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.85, filter: 'blur(20px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.2, delay: 0.5 }}
          >
            {/* Energy rings */}
            <div className="absolute w-[320px] h-[320px] md:w-[460px] md:h-[460px] rounded-full border border-primary/10" style={{ animation: 'spin 30s linear infinite' }} />
            <div className="absolute w-[280px] h-[280px] md:w-[400px] md:h-[400px] rounded-full border border-primary/5" style={{ animation: 'spin 25s linear infinite reverse' }} />

            <img
              src={HERO_IMAGE}
              alt="UNIFYZE futuristic horse hologram floating above a golden platform"
              className="relative w-[340px] md:w-[520px] lg:w-[580px] animate-float"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
