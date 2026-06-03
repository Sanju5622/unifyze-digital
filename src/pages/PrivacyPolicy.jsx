const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageLayout from '../components/PageLayout';

const sections = [
  {
    number: '01',
    title: 'Information Usage',
    content: [
      'UNIFYZE collects information that you voluntarily provide when contacting us, requesting services, or interacting with our website.',
      'This information may include your name, email address, phone number, company details, and project-related information.',
      'We use this information solely to respond to inquiries, deliver agreed services, improve our offerings, and maintain professional communication.',
      'We do not sell, rent, or trade your personal information to third parties for commercial purposes.',
    ],
  },
  {
    number: '02',
    title: 'Data Protection',
    content: [
      'UNIFYZE takes reasonable technical and organizational measures to protect your personal data from unauthorized access, loss, misuse, or disclosure.',
      'While we strive to use commercially acceptable means to protect your information, no method of transmission over the internet or electronic storage is 100% secure.',
      'We retain your data only for as long as necessary to fulfill the purposes for which it was collected or as required by applicable law.',
      'You may request access to, correction of, or deletion of your personal data by contacting us at unifyze@gmail.com.',
    ],
  },
  {
    number: '03',
    title: 'Third-Party Services',
    content: [
      'Our website may contain links to third-party websites, platforms, or services. UNIFYZE is not responsible for the privacy practices of these external sites.',
      'We may engage trusted third-party service providers to assist in operating our website or delivering services, subject to confidentiality obligations.',
      'Third-party tools such as payment processors, hosting providers, or communication platforms may independently collect data per their own privacy policies.',
      'We encourage you to review the privacy policies of any third-party services you interact with through or alongside our services.',
    ],
  },
  {
    number: '04',
    title: 'Cookies and Analytics',
    content: [
      'Our website may use cookies and similar tracking technologies to enhance your browsing experience and analyze site usage patterns.',
      'Cookies are small data files stored on your device that help us understand how visitors interact with our website.',
      'You may choose to disable cookies through your browser settings; however, this may affect the functionality of certain features.',
      'We may use analytics tools to gather aggregated, non-identifiable data about website traffic and user behavior to improve our services.',
    ],
  },
  {
    number: '05',
    title: 'Portfolio and Marketing',
    content: [
      'UNIFYZE reserves the right to showcase completed client work in its portfolio, website, social media channels, and promotional materials.',
      'If you prefer that your project not be featured in our portfolio, please notify us in writing prior to project completion.',
      'Any testimonials or feedback provided may be used in marketing materials unless you explicitly request otherwise.',
      'We will not disclose confidential business information or sensitive client data in any public-facing portfolio content.',
    ],
  },
  {
    number: '06',
    title: 'Policy Updates',
    content: [
      'UNIFYZE reserves the right to update or modify this Privacy Policy at any time without prior notice.',
      'Any changes will be reflected on this page with an updated effective date.',
      'Continued use of our website or services following the posting of changes constitutes your acceptance of the updated policy.',
      'We encourage you to review this Privacy Policy periodically to stay informed about how we protect your information.',
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <PageLayout>
      <div className="min-h-screen pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://media.db.com/images/public/6a19b71c85ee52406ce8beb1/b711adaf1_Logo.png"
              alt="UNIFYZE"
              className="h-16 w-16 object-contain mx-auto mb-6"
            />
            <p className="text-primary text-xs tracking-[0.35em] uppercase mb-3">Legal Document</p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Privacy <span className="text-primary">Policy</span>
            </h1>
            <p className="text-muted-foreground text-sm tracking-widest uppercase">Effective Date: 31/05/2026</p>
            <div className="mt-6 w-24 h-px bg-primary/40 mx-auto" />
          </motion.div>

          {/* Intro */}
          <motion.div
            className="mb-12 p-6 border border-primary/15 rounded-lg bg-card/30"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-muted-foreground leading-relaxed">
              UNIFYZE ("we", "our", "us") is committed to protecting the privacy of our clients, website visitors, and users. This Privacy Policy outlines how we collect, use, protect, and handle your personal information when you visit our website or engage our services. By using our website or services, you agree to the terms of this policy.
            </p>
          </motion.div>

          {/* Sections */}
          <div className="space-y-8">
            {sections.map((section, i) => (
              <motion.div
                key={section.number}
                className="border border-primary/10 rounded-lg overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * i + 0.3 }}
              >
                <div className="flex items-center gap-4 px-6 py-4 bg-card/40 border-b border-primary/10">
                  <span className="text-primary font-bold text-sm tracking-widest">{section.number}</span>
                  <h2 className="text-lg font-semibold text-foreground">{section.title}</h2>
                </div>
                <div className="px-6 py-5 space-y-3">
                  {section.content.map((para, j) => (
                    <div key={j} className="flex gap-3">
                      <span className="text-primary/40 mt-1.5 flex-shrink-0">•</span>
                      <p className="text-muted-foreground leading-relaxed text-sm">{para}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Footer note */}
          <motion.div
            className="mt-12 p-6 border border-primary/20 rounded-lg text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            <p className="text-muted-foreground text-sm mb-1">For privacy-related inquiries, contact us at</p>
            <p className="text-primary font-medium">unifyze@gmail.com</p>
          </motion.div>

          {/* Back to Home */}
          <motion.div
            className="mt-10 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-8 py-3 border border-primary/40 text-primary text-xs tracking-[0.2em] uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-500"
            >
              ← Back to Home
            </Link>
          </motion.div>
        </div>
      </div>
    </PageLayout>
  );
}