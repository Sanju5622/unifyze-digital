import PageLayout from '../components/PageLayout';
import HeroSection from '../components/HeroSection';
import SectionDivider from '../components/SectionDivider';
import WhatWeDoSection from '../components/WhatWeDoSection';
import AboutSection from '../components/AboutSection';
import StatsSection from '../components/StatsSection';
import ServicesCarousel from '../components/ServicesCarousel';
import TestimonialsSection from '../components/TestimonialsSection';
import ContactSection from '../components/ContactSection';

export default function Home() {
  return (
    <PageLayout>
      <HeroSection />
      <SectionDivider />
      <WhatWeDoSection />
      <SectionDivider />
      <AboutSection />
      <SectionDivider />
      <StatsSection />
      <SectionDivider />
      <ServicesCarousel />
      <SectionDivider />
      <TestimonialsSection />
      <SectionDivider />
      <ContactSection />
    </PageLayout>
  );
}