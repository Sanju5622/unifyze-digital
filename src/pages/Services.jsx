import { motion } from 'framer-motion';
import PageLayout from '../components/PageLayout';
import ServicesCarousel from '../components/ServicesCarousel';
import SectionDivider from '../components/SectionDivider';
import StatsSection from '../components/StatsSection';

export default function Services() {
  return (
    <PageLayout>
      <section className="pt-32 pb-16 px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">What We Offer</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Smart Solutions. <span className="text-primary">Creative Execution.</span>
          </h1>
        </motion.div>
      </section>
      <SectionDivider />
      <ServicesCarousel />
      <SectionDivider />
      <StatsSection />
    </PageLayout>
  );
}