import { motion } from 'framer-motion';
import { Sparkles, Heart, Award } from 'lucide-react';

const ABOUT_IMAGE = "https://media.base44.com/images/public/6a19b71c85ee52406ce8beb1/3e24ad985_Logo.png";

const features = [
  { icon: Sparkles, label: 'Innovation at the Core' },
  { icon: Heart, label: 'Customer First Approach' },
  { icon: Award, label: 'Excellence in Execution' },
];

export default function AboutSection() {
  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -30, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative rounded-2xl overflow-hidden border border-primary/10">
              <img
                src={ABOUT_IMAGE}
                alt="Chrome hand reaching toward a golden spark of data"
                className="w-full h-[350px] md:h-[450px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-background/30 to-transparent" />
            </div>
            {/* Decorative glow */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/10 rounded-full blur-[40px]" />
          </motion.div>

          {/* Right — Content */}
          <motion.div
            initial={{ opacity: 0, x: 30, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">About UNIFYZE</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6 leading-tight">
              We Turn Visions Into <span className="text-primary">Powerful Brands.</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              UNIFYZE is a modern digital solutions team dedicated to empowering startups, creators, students, and businesses through innovative design, strategic thinking, and impactful digital experiences. Blending creativity with technology, we deliver smart, youth-driven solutions that help brands grow, stand out, and thrive in the digital world.
            </p>
            <div className="space-y-4">
              {features.map((f, i) => (
                <motion.div
                  key={f.label}
                  className="flex items-center gap-4 group"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors duration-300">
                    <f.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">{f.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}