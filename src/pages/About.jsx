import { motion } from 'framer-motion';
import PageLayout from '../components/PageLayout';
import AboutSection from '../components/AboutSection';
import StatsSection from '../components/StatsSection';
import SectionDivider from '../components/SectionDivider';
import WhatWeDoSection from '../components/WhatWeDoSection';

export default function About() {
  return (
    <PageLayout>
      <section className="pt-32 pb-16 px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">About Us</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            The Story Behind <span className="text-primary">UNIFYZE</span>
          </h1>
        </motion.div>
      </section>
      <SectionDivider />
      <AboutSection />
      <SectionDivider />
      <WhatWeDoSection />
      <SectionDivider />
      <StatsSection />
    </PageLayout>
  );
}