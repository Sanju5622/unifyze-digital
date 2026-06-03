import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { toast } from 'sonner';
import SocialIcons from './SocialIcons';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [agreed, setAgreed] = useState(false);
  const [sending, setSending] = useState(false);

  // @ts-ignore
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!agreed) { toast.error('Please agree to the Privacy Policy and Terms & Conditions.'); return; }
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all required fields.');
      return;
    }
    setSending(true);
    const text = encodeURIComponent(`Hi UNIFYZE!\n\nName: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject || 'General Inquiry'}\n\nMessage: ${form.message}`);
    window.open(`https://wa.me/919841025250?text=${text}`, '_blank');
    toast.success("Opening WhatsApp — your message is ready to send!");
    setForm({ name: '', email: '', subject: '', message: '' });
    setSending(false);
  };

  // @ts-ignore
  const update = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const inputCls = "w-full bg-transparent border-b border-muted-foreground/20 focus:border-primary py-3 text-foreground outline-none transition-colors duration-500 placeholder:text-muted-foreground/40";

  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
          <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">Get In Touch</p>
          <h2 className="text-3xl md:text-5xl font-bold">
            Let's Build Something <span className="text-primary">Extraordinary.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div className="space-y-8" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Ready to transform your brand? Reach out and let's discuss how UNIFYZE can elevate your business to the next level.
            </p>
            <div className="space-y-6">
              {[
                { icon: Phone, label: 'Phone', value: '+91 97895 67336' },
                { icon: Mail, label: 'Email', value: 'unifyze@gmail.com' },
                { icon: MapPin, label: 'Office', value: 'Chennai, TamilNadu, India' },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">{item.label}</p>
                    <p className="text-foreground">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
            <SocialIcons />
          </motion.div>

          <motion.form onSubmit={handleSubmit} className="space-y-6" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <input value={form.name} onChange={update('name')} className={inputCls} placeholder="Your name *" />
              <input type="email" value={form.email} onChange={update('email')} className={inputCls} placeholder="your@email.com *" />
            </div>
            <input value={form.subject} onChange={update('subject')} className={inputCls} placeholder="Subject" />
            <textarea value={form.message} onChange={update('message')} rows={4} className={`${inputCls} resize-none`} placeholder="Tell us about your project... *" />
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={e => setAgreed(e.target.checked)}
                className="mt-1 w-4 h-4 accent-primary flex-shrink-0"
              />
              <span className="text-xs text-muted-foreground leading-relaxed">
                I have read and agree to the{' '}
                <a href="/privacy-policy" target="_blank" className="text-primary hover:underline">Privacy Policy</a>
                {' '}and{' '}
                <a href="/terms-and-conditions" target="_blank" className="text-primary hover:underline">Terms &amp; Conditions</a>
                {' '}of UNIFYZE.
              </span>
            </label>
            <button type="submit" disabled={sending || !agreed} className={`group relative px-8 py-4 bg-primary text-primary-foreground font-semibold tracking-[0.15em] uppercase text-sm overflow-hidden transition-all duration-500 hover:shadow-[0_0_30px_rgba(212,166,74,0.3)] flex items-center gap-3 ${!agreed ? 'opacity-50 cursor-not-allowed' : ''}`}>
              <span className="relative z-10">{sending ? 'Sending...' : 'Send Message'}</span>
              <Send className="w-4 h-4 relative z-10" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}