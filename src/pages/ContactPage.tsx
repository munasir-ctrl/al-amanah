import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, MapPin, Mail, Clock, Check, Send, Sparkles } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { siteConfig } from '@/data/siteConfig';
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/whatsapp';

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', mobile: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <SEO
        title="Contact Us — Al Amanah Medical Center Sharjah"
        description="Contact Al Amanah Medical Center in Sharjah. Call us, send a WhatsApp message, or visit us at Suite #308, Al Mubarak Center, Sharjah, UAE."
        canonical="/contact"
      />

      {/* Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-blueLight/75 via-white to-white py-12 md:py-16 border-b border-slate-100">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-brand-green/15 blur-3xl animate-pulse-soft" />
        <div className="container-app relative text-center max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="clinic-badge mb-4 shadow-soft">
              <Sparkles className="w-3.5 h-3.5 text-brand-greenDark" /> Get in Touch
            </span>
            <h1 className="text-3xl md:text-5xl font-semibold text-brand-blue mb-3 tracking-tight">
              Contact Us
            </h1>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              We are here to help you. Reach out via phone, WhatsApp, or drop us a message using the
              form below.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-slate-50/60">
        <div className="container-app">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="text-2xl sm:text-3xl font-semibold text-brand-blue mb-6 tracking-tight">
                Contact Information
              </h2>
              <div className="space-y-4 mb-8">
                <div className="clinic-card flex items-start gap-4 p-5">
                  <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-blue text-brand-green shrink-0 shadow-soft">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-greenDark mb-1">
                      Clinic Address
                    </p>
                    <p className="text-sm font-semibold text-brand-blue leading-relaxed">
                      {siteConfig.address.full}
                    </p>
                  </div>
                </div>

                <div className="clinic-card flex items-start gap-4 p-5">
                  <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-blue text-brand-green shrink-0 shadow-soft">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-greenDark mb-1">
                      Phone Numbers
                    </p>
                    <a
                      href={`tel:${siteConfig.phoneRaw}`}
                      className="text-sm font-bold text-brand-blue hover:text-brand-greenDark transition-colors block mb-1"
                    >
                      {siteConfig.phone}
                    </a>
                    <p className="text-xs text-slate-500 font-medium">
                      Dental: 056 467 1652 &bull; ENT: 050 980 34 34
                    </p>
                  </div>
                </div>

                <div className="clinic-card flex items-start gap-4 p-5">
                  <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-blue text-brand-green shrink-0 shadow-soft">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-greenDark mb-1">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-sm font-bold text-brand-blue hover:text-brand-greenDark transition-colors break-all"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                <div className="clinic-card flex items-start gap-4 p-5">
                  <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-blue text-brand-green shrink-0 shadow-soft">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-greenDark mb-1.5">
                      Working Hours
                    </p>
                    <div className="space-y-1">
                      {siteConfig.hours.map((h) => (
                        <p
                          key={h.day}
                          className="text-sm font-semibold text-brand-blue flex justify-between gap-4"
                        >
                          <span>{h.day}:</span>
                          <span className="text-slate-600 font-normal">{h.time}</span>
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a href={`tel:${siteConfig.phoneRaw}`} className="btn btn-primary px-6 py-3">
                  <Phone className="w-4 h-4 text-brand-green" /> Call Now
                </a>
                <a
                  href={buildWhatsAppUrl(whatsappMessages.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp px-6 py-3"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp Chat
                </a>
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline px-6 py-3"
                >
                  <MapPin className="w-4 h-4" /> Get Directions
                </a>
              </div>
            </motion.div>

            {/* Form Box */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="clinic-card p-6 md:p-8 relative"
            >
              <h2 className="text-2xl sm:text-3xl font-semibold text-brand-blue mb-6 tracking-tight">
                Send Us a Message
              </h2>
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-10"
                  >
                    <div className="flex items-center justify-center w-20 h-20 rounded-full bg-brand-greenLight border border-brand-green/40 mx-auto mb-6 shadow-soft">
                      <Check className="w-10 h-10 text-brand-greenDark stroke-[2.5]" />
                    </div>
                    <h3 className="text-2xl font-semibold text-brand-blue mb-2">
                      Message Sent Successfully!
                    </h3>
                    <p className="text-sm text-slate-600 mb-8 max-w-sm mx-auto">
                      Thank you for reaching out. Our reception team will get back to you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ name: '', mobile: '', email: '', message: '' });
                      }}
                      className="btn btn-outline px-6 py-3"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-brand-blue mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-brand-blue focus:border-brand-green focus:ring-4 focus:ring-brand-green/15 outline-none transition-all text-sm"
                        placeholder="e.g. Fatima Al Ali"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-brand-blue mb-1.5">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.mobile}
                        onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-brand-blue focus:border-brand-green focus:ring-4 focus:ring-brand-green/15 outline-none transition-all text-sm"
                        placeholder="e.g. 050 123 4567"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-brand-blue mb-1.5">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-brand-blue focus:border-brand-green focus:ring-4 focus:ring-brand-green/15 outline-none transition-all text-sm"
                        placeholder="your.email@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-brand-blue mb-1.5">
                        Message *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-brand-blue focus:border-brand-green focus:ring-4 focus:ring-brand-green/15 outline-none transition-all resize-none text-sm"
                        placeholder="How can our team assist you?"
                      />
                    </div>
                    <button type="submit" className="btn btn-primary btn-sheen w-full py-3.5">
                      <Send className="w-4 h-4 text-brand-green" /> Send Message
                    </button>
                    <p className="text-[11px] text-slate-400 text-center leading-relaxed pt-2">
                      Please note: We do not collect private medical diagnosis through this contact
                      form. For health consultations, kindly book an appointment.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-14 bg-white border-t border-slate-100">
        <div className="container-app">
          <div className="rounded-3xl overflow-hidden shadow-premium border border-slate-200/80">
            <iframe
              src={siteConfig.mapsEmbed}
              title="Al Amanah Medical Center location"
              className="w-full h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}