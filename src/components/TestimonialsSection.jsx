import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  { name: 'Akshit', text: 'UNIFYZE transformed our brand identity and digital presence. Their strategic approach and creative execution exceeded all expectations.' },
  { name: 'Sweta', text: 'Working with UNIFYZE was a game-changer. They understood our vision and delivered a brand experience that truly resonates with our audience.' },
  { name: 'Srija', text: 'The team at UNIFYZE is exceptional. They delivered our project ahead of schedule with incredible attention to detail and premium quality.' },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent(c => (c + 1) % testimonials.length), 6000);
    return () => clearInterval(timer);
  }, []);

  const t = testimonials[current];

  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
          <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">Testimonials</p>
          <h2 className="text-3xl md:text-5xl font-bold">What Our <span className="text-primary">Clients</span> Say</h2>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
              transition={{ duration: 0.5 }}
              className="text-center p-8 md:p-12 rounded-2xl border border-primary/10 bg-card/40 backdrop-blur-sm"
            >
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-primary text-primary" />)}
              </div>
              <p className="text-lg md:text-xl text-foreground/90 leading-relaxed mb-8 italic max-w-2xl mx-auto">
                "{t.text}"
              </p>
              <div className="w-12 h-12 rounded-full bg-primary/15 flex items-center justify-center mx-auto mb-3 text-primary font-bold">
                {t.name.charAt(0)}
              </div>
              <p className="font-semibold text-foreground">{t.name}</p>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center items-center gap-4 mt-8">
            <button onClick={() => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)} className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-primary hover:bg-primary/10 transition-all">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)} className={`h-1.5 rounded-full transition-all duration-500 ${i === current ? 'bg-primary w-8' : 'bg-primary/20 w-1.5'}`} />
              ))}
            </div>
            <button onClick={() => setCurrent(c => (c + 1) % testimonials.length)} className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-primary hover:bg-primary/10 transition-all">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}