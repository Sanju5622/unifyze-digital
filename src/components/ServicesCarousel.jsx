import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Check, Globe, Palette, GraduationCap, PenTool, Video } from 'lucide-react';

const services = [
  { icon: Globe, title: 'Digital Service', items: ['Website', 'Portfolio', 'Landing Page', 'UI/UX'] },
  { icon: Palette, title: 'Branding & Design', items: ['Logo', 'Business Cards', 'Stickers', 'Posters / Banners', 'Brochures / Flyers', 'Social Media Kits'] },
  { icon: GraduationCap, title: 'Academic Support', items: ['College Projects', 'PPTs', 'Reports', 'Documentations', 'Resume', 'LinkedIn Optimization'] },
  { icon: PenTool, title: 'Writing Service', items: ['Ghost Writing', 'Blogs / Captions', 'LinkedIn Content'] },
  { icon: Video, title: 'Video Editing', items: ['Instagram Reels', 'YouTube Videos / Shorts', 'Promotion Videos', 'Product Shoot'] },
];

export default function ServicesCarousel() {
  const scrollRef = useRef(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    // @ts-ignore
    setCanLeft(el.scrollLeft > 10);
    // @ts-ignore
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => { checkScroll(); }, []);

  // @ts-ignore
  const scroll = (dir) => {
    // @ts-ignore
    scrollRef.current?.scrollBy({ left: dir * 360, behavior: 'smooth' });
    setTimeout(checkScroll, 400);
  };

  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <motion.div
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div>
            <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">Our Services</p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              Smart Solutions. <span className="text-primary">Creative Execution.</span>
            </h2>
          </div>
          <div className="flex gap-3">
            <button onClick={() => scroll(-1)} disabled={!canLeft} className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary/10 transition-all duration-300 disabled:opacity-20">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={() => scroll(1)} disabled={!canRight} className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary/10 transition-all duration-300 disabled:opacity-20">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>

      <div
        ref={scrollRef}
        onScroll={checkScroll}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory pl-6 md:pl-[max(1.5rem,calc((100vw-1280px)/2+1.5rem))] pr-6 pb-4"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
      >
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            viewport={{ once: true }}
            className="group flex-none w-[300px] md:w-[340px] snap-start p-8 rounded-xl border border-primary/10 bg-gradient-to-b from-card/80 to-card/30 backdrop-blur-sm hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_80px_rgba(212,166,74,0.45),0_0_120px_rgba(212,166,74,0.2)] hover:scale-[1.02] cursor-default"
          >
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-500">
              <service.icon className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-6 text-foreground">{service.title}</h3>
            <ul className="space-y-3">
              {service.items.map(item => (
                <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Check className="w-4 h-4 text-primary flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}