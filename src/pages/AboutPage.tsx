import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Calendar,
  MessageCircle,
  Phone,
  MapPin,
  Award,
  Users,
  Stethoscope,
  Shield,
  Building2,
  Sparkles,
  CheckCircle2,
  HeartPulse,
  ArrowRight,
} from 'lucide-react';
import { SEO } from '@/components/SEO';
import { siteConfig } from '@/data/siteConfig';
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/whatsapp';

const milestones = [
  {
    year: '2003',
    title: 'Foundation & Heritage',
    description:
      'Established in Sharjah, UAE, Al Amanah Medical Center began with a vision to deliver compassionate, world-class healthcare to the community.',
  },
  {
    year: 'Expansion',
    title: 'Trusted Regional Care',
    description:
      'Grew into a comprehensive multi-specialty clinical destination serving families across Sharjah and the Northern Emirates.',
  },
  {
    year: 'Present',
    title: 'Advanced Clinical Excellence',
    description:
      'Featuring specialized physicians, modern dental suites, advanced diagnostics, and holistic alternative care solutions.',
  },
];

const corePillars = [
  {
    icon: Users,
    title: 'Patient-First Philosophy',
    description:
      'Placing individual comfort, transparent communication, and empathetic healing at the absolute center of our clinical practice.',
  },
  {
    icon: Award,
    title: 'Clinical Rigor & Standards',
    description:
      'Adhering strictly to international healthcare protocols, infection control guidelines, and evidence-based medicine.',
  },
  {
    icon: Stethoscope,
    title: 'Multi-Specialty Synergy',
    description:
      'Conveniently housing diverse medical departments, dental surgery, cardiology, internal medicine, and wellness under one roof.',
  },
  {
    icon: Shield,
    title: 'Two Decades of Trust',
    description:
      'Building a lasting legacy of reliability, safety, and accessible medical leadership for families throughout Sharjah.',
  },
];

const clinicalSpecialtiesList = [
  'Consultant Cardiology & Heart Care',
  'Specialist Internal Medicine & Chronic Disease Management',
  'Advanced General & Cosmetic Dentistry',
  'Traditional Unani Medicine & Holistic Healing',
  'Gentle Homeopathy Practitioner Care',
  'Comprehensive General Practice & Family Consultations',
  'ENT (Ear, Nose, and Throat) Diagnostics',
  'Pediatrics & Child Wellness',
];

const fadeIn = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export function AboutPage() {
  return (
    <>
      <SEO
        title="About Us — Trusted Multi-Specialty Healthcare in Sharjah Since 2003"
        description="Discover Al Amanah Medical Center in Sharjah, UAE. Established in 2003, we provide expert care in cardiology, internal medicine, dentistry, Unani, homeopathy, and general practice."
        canonical="/about"
      />

      {/* Editorial Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-blueLight/75 via-white to-white py-20 md:py-28 border-b border-slate-100">
        <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-brand-green/15 blur-3xl animate-pulse-soft" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-brand-blue/10 blur-3xl animate-float-slow" />

        <div className="container-app relative">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="clinic-badge mb-6 shadow-soft">
              <Sparkles className="w-3.5 h-3.5 text-brand-greenDark" />
              Established 2003 &bull; Sharjah, UAE
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold text-brand-blue mb-6 tracking-tight leading-tight">
              A Legacy of Clinical Excellence &amp;{' '}
              <span className="italic text-brand-greenDark">Compassionate Care</span>
            </h1>
            <div className="w-20 h-1 rounded-full bg-gradient-to-r from-brand-blue to-brand-green mx-auto mb-8" />
            <p className="text-base md:text-xl text-slate-600 leading-relaxed font-normal max-w-3xl mx-auto">
              For over two decades, Al Amanah Medical Center has stood as a pillar of health and
              wellness in Sharjah—uniting experienced practitioners, advanced medical technology,
              and patient-first dedication.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Clinical Scope Section */}
      <section className="py-20 md:py-28 bg-slate-50/70">
        <div className="container-app max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand-greenDark mb-3 block">
                Our Heritage &amp; Mission
              </span>
              <h2 className="text-3xl md:text-4xl font-semibold text-brand-blue mb-6 tracking-tight leading-snug">
                Dedicated to Elevating Community Health Standards in Sharjah
              </h2>
              <p className="text-base text-slate-600 leading-relaxed mb-4">
                Our core mission is to bridge the gap between premium medical standards and
                affordable accessibility. Every consultation, diagnostic procedure, and treatment plan
                is shaped by seasoned specialists who value your lifelong wellbeing.
              </p>
              <p className="text-base text-slate-600 leading-relaxed mb-8">
                From expert internal medicine and consultant cardiology to modern dental suites,
                specialized pediatrics, and traditional Unani and homeopathy practices, our
                multi-disciplinary facility provides holistic solutions under one roof.
              </p>

              <div className="grid sm:grid-cols-2 gap-3.5 mb-8">
                {clinicalSpecialtiesList.map((spec) => (
                  <div
                    key={spec}
                    className="flex items-start gap-2.5 rounded-xl bg-white/80 border border-slate-200/70 px-3.5 py-2.5 shadow-soft"
                  >
                    <CheckCircle2 className="w-5 h-5 text-brand-greenDark shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-brand-blue">{spec}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3.5">
                <Link to="/book" className="btn btn-primary btn-sheen px-7 py-3.5 text-sm">
                  <Calendar className="w-4 h-4 text-brand-green" /> Book an Appointment
                </Link>
                <a
                  href={buildWhatsAppUrl(whatsappMessages.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp px-7 py-3.5 text-sm"
                >
                  <MessageCircle className="w-4 h-4" /> Connect on WhatsApp
                </a>
                <Link to="/doctors" className="btn btn-outline px-6 py-3.5 text-sm">
                  Meet Our Doctors <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="clinic-card p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-blue via-primary-500 to-brand-green" />
                <div className="w-16 h-16 rounded-2xl bg-brand-blue text-brand-green flex items-center justify-center mb-6 shadow-soft">
                  <Building2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-semibold text-brand-blue mb-1.5">
                  Al Amanah Medical Center
                </h3>
                <p className="text-xs uppercase tracking-[0.14em] font-bold text-brand-greenDark mb-4">
                  Sharjah, United Arab Emirates
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Serving patients across the Northern Emirates with comprehensive health checkups,
                  preventive screenings, specialized treatments, and emergency-ready primary care.
                </p>
                <div className="pt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-semibold">
                  <span>Established: 2003</span>
                  <span className="flex items-center gap-1.5 text-brand-blue">
                    <HeartPulse className="w-4 h-4 text-brand-greenDark" /> Multi-Specialty Care
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 md:py-28 bg-white border-y border-slate-100">
        <div className="container-app max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="clinic-badge mb-3">Our Evolution</span>
            <h2 className="text-3xl md:text-4xl font-semibold text-brand-blue tracking-tight">
              Milestones of Medical Trust
            </h2>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-7"
          >
            {milestones.map((m) => (
              <motion.div
                key={m.year}
                variants={fadeIn}
                className="clinic-card p-8 flex flex-col justify-between relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-blue to-brand-green" />
                <div>
                  <div className="text-3xl font-serif font-semibold text-brand-greenDark mb-3 tracking-tight">
                    {m.year}
                  </div>
                  <h3 className="text-xl font-semibold text-brand-blue mb-3">{m.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{m.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Core Pillars Section */}
      <section className="py-20 md:py-28 bg-brand-blueLight/40">
        <div className="container-app">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand-greenDark mb-3 block">
              Core Principles
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold text-brand-blue tracking-tight">
              Our Guiding Values
            </h2>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {corePillars.map((v) => (
              <motion.div
                key={v.title}
                variants={fadeIn}
                className="clinic-card p-8 text-center flex flex-col items-center group"
              >
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-blue text-brand-green group-hover:bg-brand-green group-hover:text-white group-hover:rotate-3 mb-5 shadow-soft transition-all duration-300">
                  <v.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-brand-blue mb-2">{v.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="relative overflow-hidden py-20 md:py-28 bg-gradient-to-br from-navy-950 via-brand-blue to-navy-900 text-white">
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-brand-green/15 blur-3xl" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:18px_18px] pointer-events-none" />

        <div className="container-app text-center relative z-10 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-4 py-1 text-xs font-bold uppercase tracking-[0.16em] text-brand-green mb-5">
            Visit Our Facility
          </span>
          <h2 className="text-3xl md:text-5xl font-semibold text-white mb-4 tracking-tight">
            Experience Expert Care in Sharjah
          </h2>
          <p className="text-white/80 text-base md:text-lg mb-9 max-w-xl mx-auto leading-relaxed">
            {siteConfig.address.full}
          </p>

          <div className="flex flex-wrap justify-center gap-3.5">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="btn bg-white text-brand-blue hover:bg-brand-blueLight px-7 py-3.5"
            >
              <Phone className="w-4 h-4 text-brand-greenDark" /> {siteConfig.phone}
            </a>
            <a
              href={buildWhatsAppUrl(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp px-7 py-3.5"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Chat
            </a>
            <a
              href={siteConfig.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn border border-white/25 bg-white/10 text-white hover:bg-white/20 px-7 py-3.5"
            >
              <MapPin className="w-4 h-4 text-brand-green" /> Get Directions
            </a>
          </div>
        </div>
      </section>
    </>
  );
}