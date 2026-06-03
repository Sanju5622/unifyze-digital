const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageLayout from '../components/PageLayout';

const sections = [
  {
    number: '01',
    title: 'General',
    content: [
      'UNIFYZE provides digital solutions including website development, branding, graphic design, content creation, social media management, digital marketing, consulting, and related creative services.',
      'UNIFYZE reserves the right to accept, reject, suspend, or terminate any project at its sole discretion.',
    ],
  },
  {
    number: '02',
    title: 'Service Scope',
    content: [
      'All services are provided based on mutually agreed deliverables.',
      'Any request beyond the agreed scope may be subject to additional charges and revised timelines.',
      'Project requirements may not be altered after approval without prior agreement from UNIFYZE.',
    ],
  },
  {
    number: '03',
    title: 'Payments',
    content: [
      'Project work may commence only after the required payment or advance payment has been received.',
      'All payments made to UNIFYZE are non-refundable unless otherwise agreed in writing.',
      'Delayed payments may result in project suspension, delayed delivery, or service termination.',
      'Outstanding payments must be settled before final project handover.',
    ],
  },
  {
    number: '04',
    title: 'Revisions',
    content: [
      'Revisions will be provided as outlined in the agreed service package.',
      'Excessive revisions or requests outside the approved scope may incur additional charges.',
      'UNIFYZE reserves the right to determine whether a request constitutes a revision or a new requirement.',
    ],
  },
  {
    number: '05',
    title: 'Intellectual Property',
    content: [
      'Ownership of final approved deliverables is transferred only after full payment has been received.',
      'Drafts, concepts, source files, strategies, templates, frameworks, and unused designs remain the intellectual property of UNIFYZE unless otherwise agreed.',
      'UNIFYZE retains the right to showcase completed work in its portfolio and promotional materials.',
    ],
  },
  {
    number: '06',
    title: 'Timelines and Delivery',
    content: [
      'Delivery timelines are estimates and may vary depending on project complexity and operational requirements.',
      'UNIFYZE shall not be liable for delays caused by technical issues, third-party services, force majeure events, or circumstances beyond reasonable control.',
    ],
  },
  {
    number: '07',
    title: 'Limitation of Liability',
    content: [
      'UNIFYZE shall not be responsible for indirect, incidental, consequential, or financial losses arising from the use of its services.',
      'UNIFYZE shall not be liable for losses resulting from third-party platforms, hosting providers, social media platforms, advertising networks, software providers, or external service interruptions.',
      'The maximum liability of UNIFYZE shall not exceed the amount paid for the specific service in question.',
    ],
  },
  {
    number: '08',
    title: 'Website Usage',
    content: [
      'Users shall not misuse, copy, reproduce, distribute, modify, or exploit any content, design elements, branding assets, or intellectual property belonging to UNIFYZE without written authorization.',
      'Unauthorized use of website content may result in legal action.',
    ],
  },
  {
    number: '09',
    title: 'Confidentiality',
    content: [
      'UNIFYZE maintains professional confidentiality regarding project-related information and business communications.',
      'Confidentiality obligations do not apply to information that is publicly available or legally required to be disclosed.',
    ],
  },
  {
    number: '10',
    title: 'Termination',
    content: [
      'UNIFYZE reserves the right to suspend or terminate services without prior notice in cases involving non-payment, misuse, unlawful activity, abusive conduct, or violation of these terms.',
    ],
  },
  {
    number: '11',
    title: 'Governing Law',
    content: [
      'These Terms and Conditions shall be governed by the laws of India.',
      'Any disputes arising from the use of the website or services shall be subject to the exclusive jurisdiction of the courts of Chennai, Tamil Nadu.',
    ],
  },
  {
    number: '12',
    title: 'Amendments',
    content: [
      'UNIFYZE reserves the right to update, modify, or revise these Terms and Conditions at any time.',
      'Continued use of the website or services constitutes acceptance of the revised Terms and Conditions.',
    ],
  },
  {
    number: '13',
    title: 'Contact',
    content: [
      'For any service-related inquiries, communication may be directed to unifyze@gmail.com.',
    ],
  },
];

export default function TermsAndConditions() {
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
              Terms <span className="text-primary">&amp; Conditions</span>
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
              By accessing the UNIFYZE website or engaging UNIFYZE services, all visitors, clients, and users agree to the following Terms and Conditions. Please read them carefully before proceeding.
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
                transition={{ duration: 0.5, delay: 0.05 * i + 0.3 }}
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
            <p className="text-muted-foreground text-sm mb-1">For service-related inquiries, contact us at</p>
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
              Back to Home
            </Link>
          </motion.div>
        </div>
      </div>
    </PageLayout>
  );
}