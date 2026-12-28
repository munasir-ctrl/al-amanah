import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SEO } from '@/components/SEO';
import {
  ArrowRight,
  Stethoscope,
  HeartPulse,
  Sparkles,
  Activity,
  Smile,
  Calendar,
} from 'lucide-react';

const specialties = [
  {
    slug: 'dental-care',
    title: 'Dental Care',
    description: 'Tooth pain, cleaning, fillings, root canal, restorative and cosmetic dentistry.',
    icon: Smile,
  },
  {
    slug: 'internal-medicine',
    title: 'Internal Medicine',
    description: 'Diabetes, hypertension, chronic and general medical conditions.',
    icon: Stethoscope,
  },
  {
    slug: 'cardiology',
    title: 'Cardiology',
    description: 'Heart health and advanced cardiovascular consultations.',
    icon: HeartPulse,
  },
  {
    slug: 'general-practice',
    title: 'General Practice',
    description: 'Frontline primary care and routine health evaluations.',
    icon: Stethoscope,
  },
  {
    slug: 'unani-medicine',
    title: 'Unani Medicine',
    description: 'Traditional Unani medical treatments and natural regimen therapies.',
    icon: Activity,
  },
  {
    slug: 'homoeopathy',
    title: 'Homoeopathy',
    description: 'Holistic, individualized homeopathic healing solutions.',
    icon: Sparkles,
  },
];

export function SpecialtiesPage() {
  return (
    <>
      <SEO
        title="Medical Specialties — Al Amanah Medical Center Sharjah"
        description="Explore our elite medical specialties: Dental Care, Internal Medicine, Cardiology, General Practice, Unani Medicine, and Homoeopathy in Sharjah."
        canonical="/specialties"
      />

      {/* Editorial Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-blueLight/75 via-white to-white py-16 md:py-24 border-b border-slate-100">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-brand-green/15 blur-3xl animate-pulse-soft" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand-blue/10 blur-3xl animate-float-slow" />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="container-app relative text-center px-4 max-w-3xl mx-auto"
        >
          <span className="clinic-badge mb-5 shadow-soft">
            <Sparkles className="w-3.5 h-3.5 text-brand-greenDark" /> Centers of Excellence
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-brand-blue mb-5 tracking-tight leading-tight">
            Our Medical{' '}
            <span className="italic text-brand-greenDark">Specialties</span>
          </h1>
          <div className="w-20 h-1 rounded-full bg-gradient-to-r from-brand-blue to-brand-green mx-auto mb-6" />
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Dedicated departments driven by clinical excellence, compassionate expertise, and
            personalized patient care in Sharjah.
          </p>
        </motion.div>
      </section>

      {/* Specialties Grid Section */}
      <section className="py-16 sm:py-20 md:py-24 bg-slate-50/60">
        <div className="container-app">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {specialties.map((sp, i) => {
              const Icon = sp.icon;
              return (
                <motion.div
                  key={sp.slug}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to={`/services/${sp.slug}`}
                    className="group clinic-card relative p-7 flex flex-col justify-between h-full overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-blue to-brand-green opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <div>
                      <div className="w-14 h-14 rounded-2xl bg-brand-blue text-brand-green group-hover:bg-brand-green group-hover:text-white group-hover:rotate-3 flex items-center justify-center mb-5 shadow-soft transition-all duration-300">
                        <Icon className="w-6 h-6" />
                      </div>

                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-brand-blue group-hover:text-brand-greenDark transition-colors mb-2.5 tracking-tight">
                        {sp.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3 mb-6">
                        {sp.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-brand-blue group-hover:text-brand-greenDark transition-colors">
                      <span className="uppercase tracking-wider text-[11px] font-bold">
                        Explore Care
                      </span>
                      <div className="w-8 h-8 rounded-full bg-brand-blueLight flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-all">
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-14">
            <Link to="/book" className="btn btn-primary btn-sheen px-8 py-3.5">
              <Calendar className="w-4 h-4 text-brand-green" /> Book a Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}