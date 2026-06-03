import { motion } from 'framer-motion';
import { Lightbulb, Cpu, Settings, TrendingUp } from 'lucide-react';

const cards = [
  { icon: Lightbulb, title: 'Strategy & Consulting', desc: 'Data-driven strategies that align your vision with market opportunities for sustainable growth.' },
  { icon: Cpu, title: 'Technology Integration', desc: 'Seamless technology solutions that modernize operations and amplify your digital presence.' },
  { icon: Settings, title: 'Process Optimization', desc: 'Streamlined workflows and systems that maximize efficiency and minimize friction.' },
  { icon: TrendingUp, title: 'Growth Enablement', desc: 'Scalable solutions that unlock new revenue streams and accelerate business expansion.' },
];

export default function WhatWeDoSection() {
  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">What We Do</p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            One Vision. One Strategy.<br />
            <span className="text-primary">Infinite Possibilities.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="group relative p-8 rounded-xl border border-primary/10 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500 hover:shadow-[0_0_30px_rgba(212,166,74,0.08)] hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-500">
                <card.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-3 text-foreground">{card.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{card.desc}</p>
              <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/0 to-transparent group-hover:via-primary/30 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}