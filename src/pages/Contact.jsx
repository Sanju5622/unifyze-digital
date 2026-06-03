import { motion } from 'framer-motion';
import PageLayout from '../components/PageLayout';
import ContactSection from '../components/ContactSection';

export default function Contact() {
  return (
    <PageLayout>
      <section className="pt-32 pb-16 px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">Contact</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Let's <span className="text-primary">Connect</span>
          </h1>
        </motion.div>
      </section>
      <ContactSection />
    </PageLayout>
  );
}