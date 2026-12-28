import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SEO } from '@/components/SEO';
import {
  Shield,
  Check,
  MessageCircle,
  AlertCircle,
  Building,
  Hash,
  Stethoscope,
  PhoneCall,
  Sparkles,
  Lock,
} from 'lucide-react';
import { insuranceProviders, insuranceDisclaimer } from '@/data/insurance';
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/whatsapp';

export function InsurancePage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ provider: '', memberNumber: '', department: '', mobile: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <SEO
        title="Accepted Insurance Providers — Al Amanah Medical Center Sharjah"
        description="Check your insurance coverage at Al Amanah Medical Center in Sharjah. We work with leading insurance networks to provide seamless, affordable healthcare."
        canonical="/insurance"
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-brand-blue to-navy-900 py-16 md:py-24 text-white">
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-brand-green/20 blur-3xl animate-pulse-soft" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-primary-400/15 blur-3xl animate-float-slow" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:18px_18px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="container-app relative z-10 text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-brand-green text-xs font-bold tracking-[0.16em] uppercase mb-5 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5" /> Comprehensive Coverage
          </div>
          <h1 className="text-4xl md:text-6xl font-semibold text-white tracking-tight mb-5 leading-tight">
            Your Insurance. Your Care.{' '}
            <span className="italic text-brand-green">Made Simple.</span>
          </h1>
          <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            We partner with leading insurance networks across the UAE to ensure your medical and
            dental care remains seamless and accessible.
          </p>
        </motion.div>
      </section>

      {/* Accepted Insurance Grid Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-app">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="clinic-badge mb-3">Our Network</span>
            <h2 className="text-3xl md:text-4xl font-semibold text-brand-blue mb-3">
              Accepted Insurance Partners
            </h2>
            <p className="text-sm text-slate-600">
              Browse our accepted network providers below or submit your card details for instant
              verification.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {insuranceProviders.map((provider, i) => (
              <motion.div
                key={provider}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: i * 0.03 }}
                className="clinic-card group flex flex-col items-center justify-center p-5 text-center"
              >
                <div className="w-11 h-11 rounded-2xl bg-brand-blueLight text-brand-blue group-hover:bg-brand-green group-hover:text-white flex items-center justify-center mb-3 transition-all duration-300 shadow-soft">
                  <Shield className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-brand-blue leading-snug">{provider}</span>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2.5 mt-10 max-w-2xl mx-auto p-4 rounded-2xl bg-brand-blueLight/60 border border-slate-200/80">
            <AlertCircle className="w-4 h-4 text-brand-blue shrink-0" />
            <p className="text-xs text-slate-600 italic text-center">{insuranceDisclaimer}</p>
          </div>
        </div>
      </section>

      {/* Insurance Check Form Section */}
      <section className="py-16 md:py-24 bg-slate-50/70 border-t border-slate-100">
        <div className="container-app max-w-xl">
          <div className="clinic-card p-6 md:p-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-blue via-primary-500 to-brand-green" />

            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-blue text-brand-green shrink-0 shadow-soft">
                <Shield className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-brand-blue">Instant Coverage Check</h2>
                <p className="text-sm text-slate-600">
                  Submit your details and our administration team will verify your policy.
                </p>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-center py-8"
                >
                  <div className="flex items-center justify-center w-20 h-20 rounded-full bg-brand-greenLight text-brand-greenDark mx-auto mb-5 shadow-soft border border-brand-green/40">
                    <Check className="w-10 h-10 stroke-[2.5]" />
                  </div>
                  <h3 className="text-2xl font-semibold text-brand-blue mb-2">
                    Request Submitted Successfully
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto mb-8 leading-relaxed">
                    Thank you. Our insurance desk is reviewing your details and will contact you
                    shortly to confirm coverage availability.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href={buildWhatsAppUrl(whatsappMessages.insurance)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp py-3 px-6"
                    >
                      <MessageCircle className="w-4 h-4" /> Chat via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ provider: '', memberNumber: '', department: '', mobile: '' });
                      }}
                      className="btn btn-outline py-3 px-6"
                    >
                      Check Another Card
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brand-blue mb-1.5">
                      Insurance Provider <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
                        <Building className="w-4 h-4" />
                      </span>
                      <select
                        required
                        value={form.provider}
                        onChange={(e) => setForm({ ...form, provider: e.target.value })}
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 bg-white text-brand-blue font-medium focus:border-brand-green focus:ring-4 focus:ring-brand-green/15 outline-none transition-all text-sm"
                      >
                        <option value="">Select your insurance provider</option>
                        {insuranceProviders.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                        <option value="Other">Other Network Provider</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brand-blue mb-1.5">
                      Member ID / Card Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
                        <Hash className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        required
                        value={form.memberNumber}
                        onChange={(e) => setForm({ ...form, memberNumber: e.target.value })}
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 bg-white text-brand-blue font-medium focus:border-brand-green focus:ring-4 focus:ring-brand-green/15 outline-none transition-all text-sm"
                        placeholder="e.g. INS-987654321"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brand-blue mb-1.5">
                      Required Department <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
                        <Stethoscope className="w-4 h-4" />
                      </span>
                      <select
                        required
                        value={form.department}
                        onChange={(e) => setForm({ ...form, department: e.target.value })}
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 bg-white text-brand-blue font-medium focus:border-brand-green focus:ring-4 focus:ring-brand-green/15 outline-none transition-all text-sm"
                      >
                        <option value="">Select specialty department</option>
                        <option value="Dental">Dental Care</option>
                        <option value="Internal Medicine">Internal Medicine</option>
                        <option value="Cardiology">Cardiology</option>
                        <option value="General Practice">General Practice</option>
                        <option value="ENT">ENT (Ear, Nose, Throat)</option>
                        <option value="Pediatrics">Pediatrics</option>
                        <option value="Health Checkup">Comprehensive Health Checkup</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brand-blue mb-1.5">
                      Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
                        <PhoneCall className="w-4 h-4" />
                      </span>
                      <input
                        type="tel"
                        required
                        value={form.mobile}
                        onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 bg-white text-brand-blue font-medium focus:border-brand-green focus:ring-4 focus:ring-brand-green/15 outline-none transition-all text-sm"
                        placeholder="e.g. 050 123 4567"
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary btn-sheen w-full py-3.5 text-sm mt-2">
                    <Shield className="w-4 h-4 text-brand-green" /> Verify My Coverage Now
                  </button>

                  <p className="text-[11px] text-slate-400 text-center leading-relaxed pt-2 flex items-center justify-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 shrink-0 text-brand-greenDark" />
                    We only request basic card info to confirm eligibility — no personal medical notes are collected here.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
}