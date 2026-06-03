const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import { motion } from 'framer-motion';
import { Sparkles, Heart, Award } from 'lucide-react';

const ABOUT_IMAGE = "https://media.db.com/images/public/6a19b71c85ee52406ce8beb1/3e24ad985_Logo.png";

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