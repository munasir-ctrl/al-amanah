import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  HeartPulse,
  MapPin,
  MessageCircle,
  Phone,
  Shield,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react';
import { SEO } from '@/components/SEO';
import { siteConfig } from '@/data/siteConfig';
import { whatsappMessages } from '@/lib/whatsapp';

const WHATSAPP_NUMBER = '971541442899';
const WHATSAPP_DISPLAY = '+971 54 144 2899';

function getWhatsAppHref(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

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
      'Placing individual comfort, transparent communication, and empathetic healing at the center of our clinical practice.',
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
      'Conveniently housing medical departments, dental surgery, cardiology, internal medicine, and wellness under one roof.',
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
    transition: { staggerChildren: 0.08 },
  },
};

export function AboutPage() {
  const whatsappHref = getWhatsAppHref(whatsappMessages.general);

  return (
    <>
      <SEO
        title="About Us — Trusted Multi-Specialty Healthcare in Sharjah Since 2003"
        description="Discover Al Amanah Medical Center in Sharjah, UAE. Established in 2003, we provide expert care in cardiology, internal medicine, dentistry, Unani, homeopathy, and general practice."
        canonical="/about"
      />

      {/* Atelier Hero */}
      <section className="atelier-hero-bg relative overflow-hidden border-b border-white/10 py-14 sm:py-20 lg:py-24 text-white">
        <div className="atelier-grid-line pointer-events-none absolute inset-0 opacity-60" />

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="text-center lg:col-span-6 lg:text-left"
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b6f27e] backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-[#7ac143]" />
                <span>Established 2003 &bull; Sharjah, UAE</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.035em] leading-[1.06]">
                A Legacy of Clinical Excellence &amp;{' '}
                <span className="italic text-[#b6f27e]">Compassionate Care</span>
              </h1>

              <div className="mx-auto lg:mx-0 my-6 h-px w-20 bg-[#7ac143]" />

              <p className="mx-auto lg:mx-0 max-w-2xl text-base sm:text-lg leading-relaxed text-white/75">
                For over two decades, Al Amanah Medical Center has stood as a pillar of health and
                wellness in Sharjah—uniting experienced practitioners, modern clinical care, and
                patient-first dedication.
              </p>

              <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-3">
                <Link
                  to="/book"
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-full bg-[#7ac143] px-6 py-3 text-xs sm:text-sm font-semibold text-[#060d1f] hover:bg-[#b6f27e] transition-colors"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Book an Appointment</span>
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp Desk (${WHATSAPP_DISPLAY})`}
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3 text-xs sm:text-sm font-medium text-white hover:border-[#b6f27e]/60 transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#b6f27e]" />
                  <span>WhatsApp Desk</span>
                </a>
              </div>
            </motion.div>

            {/* Reference-Matched Full-Bleed Reception Frame */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden rounded-[1.85rem] border-[3px] border-white/90 bg-white p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.4rem] bg-white">
                  <img
                    src="/amanah.png"
                    alt="Al Amanah Medical Center reception and facility in Sharjah"
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Clinical Scope */}
      <section className="bg-[#f5f4f0] py-20 md:py-28 text-[#060d1f]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="mb-3 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#25408f]">
                <span className="h-px w-6 bg-[#7ac143]" />
                <span>Our Heritage &amp; Mission</span>
              </div>

              <h2 className="mb-6 text-3xl sm:text-4xl font-normal tracking-[-0.03em] leading-tight text-[#060d1f]">
                Dedicated to Elevating Community Health Standards in Sharjah
              </h2>

              <p className="mb-4 text-base leading-relaxed text-[#060d1f]/75">
                Our mission is to bridge the gap between high clinical standards and accessible
                care. Every consultation, diagnostic check, and treatment plan is shaped by seasoned
                specialists focused on lifelong wellbeing.
              </p>

              <p className="mb-8 text-base leading-relaxed text-[#060d1f]/75">
                From internal medicine and consultant cardiology to dental suites, pediatrics, and
                traditional Unani and homeopathy care, our facility brings multi-specialty support
                under one roof.
              </p>

              <div className="mb-8 grid gap-3 sm:grid-cols-2">
                {clinicalSpecialtiesList.map((spec) => (
                  <div
                    key={spec}
                    className="flex items-start gap-2.5 rounded-2xl bg-white px-4 py-3 ring-1 ring-[#060d1f]/10"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7ac143]" />
                    <span className="text-sm font-medium text-[#060d1f]">{spec}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/book"
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-full bg-[#7ac143] px-6 py-3 text-xs sm:text-sm font-semibold text-[#060d1f] hover:bg-[#b6f27e] active:scale-[0.98] transition-all"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Book an Appointment</span>
                </Link>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp Desk (${WHATSAPP_DISPLAY})`}
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-full bg-[#060d1f] px-6 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#25408f] active:scale-[0.98] transition-all"
                >
                  <MessageCircle className="h-4 w-4 text-[#b6f27e]" />
                  <span>WhatsApp Desk</span>
                </a>

                <Link
                  to="/doctors"
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-full border border-[#060d1f]/20 bg-white px-6 py-3 text-xs sm:text-sm font-medium text-[#060d1f] hover:border-[#25408f] active:scale-[0.98] transition-all"
                >
                  <span>Meet Our Doctors</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            {/* Facility Frame */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#060d1f] p-3 text-white shadow-[0_20px_50px_-24px_rgba(6,13,31,0.45)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.3rem] bg-white">
                  <img
                    src="/amanah.png"
                    alt="Al Amanah Medical Center Sharjah"
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                <div className="p-5">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#7ac143]/15 text-[#b6f27e] ring-1 ring-[#7ac143]/35">
                    <Building2 className="h-6 w-6" />
                  </div>

                  <h3 className="text-2xl font-normal tracking-tight text-white">
                    Al Amanah Medical Center
                  </h3>
                  <p className="mt-1 mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b6f27e]">
                    Sharjah, United Arab Emirates
                  </p>
                  <p className="mb-6 text-sm leading-relaxed text-white/70">
                    Serving patients across the Northern Emirates with health checkups, preventive
                    screenings, specialized treatments, and primary care.
                  </p>

                  <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/75">
                    <span>Established: 2003</span>
                    <span className="inline-flex items-center gap-1.5 text-[#b6f27e]">
                      <HeartPulse className="h-4 w-4 text-[#7ac143]" />
                      Multi-Specialty Care
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="border-y border-[#060d1f]/10 bg-white py-20 md:py-28 text-[#060d1f]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <div className="mb-3 flex items-center justify-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#25408f]">
              <span className="h-px w-6 bg-[#7ac143]" />
              <span>Our Evolution</span>
              <span className="h-px w-6 bg-[#7ac143]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.03em]">
              Milestones of Medical Trust
            </h2>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="grid gap-6 md:grid-cols-3"
          >
            {milestones.map((m) => (
              <motion.div
                key={m.year}
                variants={fadeIn}
                className="rounded-[1.75rem] bg-[#f5f4f0] p-7 ring-1 ring-[#060d1f]/10"
              >
                <div className="mb-3 text-3xl font-normal tracking-[-0.03em] text-[#25408f]">
                  {m.year}
                </div>
                <h3 className="mb-2.5 text-xl font-normal tracking-tight text-[#060d1f]">
                  {m.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#060d1f]/70">{m.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="bg-[#f5f4f0] py-20 md:py-28 text-[#060d1f]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <div className="mb-3 flex items-center justify-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#25408f]">
              <span className="h-px w-6 bg-[#7ac143]" />
              <span>Core Principles</span>
              <span className="h-px w-6 bg-[#7ac143]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.03em]">
              Our Guiding Values
            </h2>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {corePillars.map((v) => (
              <motion.div
                key={v.title}
                variants={fadeIn}
                className="group rounded-[1.75rem] bg-white p-7 text-center ring-1 ring-[#060d1f]/10 hover:ring-[#25408f]/35 transition-all"
              >
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#060d1f] text-[#b6f27e] group-hover:bg-[#7ac143] group-hover:text-[#060d1f] transition-colors">
                  <v.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-normal tracking-tight text-[#060d1f]">
                  {v.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#060d1f]/65">{v.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="atelier-hero-bg relative overflow-hidden py-20 md:py-28 text-white">
        <div className="atelier-grid-line pointer-events-none absolute inset-0 opacity-60" />

        <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-8 text-center">
          <span className="mb-5 inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b6f27e]">
            Visit Our Facility
          </span>

          <h2 className="mb-4 text-3xl sm:text-5xl font-normal tracking-[-0.035em] text-white">
            Experience Expert Care in Sharjah
          </h2>

          <p className="mx-auto mb-9 max-w-xl text-base sm:text-lg leading-relaxed text-white/75">
            {siteConfig.address.full}
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="min-h-[44px] inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs sm:text-sm font-semibold text-[#060d1f] hover:bg-[#f5f4f0] transition-colors"
            >
              <Phone className="h-4 w-4 text-[#25408f]" />
              <span>{siteConfig.phone}</span>
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp Chat (${WHATSAPP_DISPLAY})`}
              className="min-h-[44px] inline-flex items-center gap-2 rounded-full bg-[#7ac143] px-6 py-3 text-xs sm:text-sm font-semibold text-[#060d1f] hover:bg-[#b6f27e] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Chat</span>
            </a>

            <a
              href={siteConfig.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3 text-xs sm:text-sm font-medium text-white hover:border-[#b6f27e]/60 transition-colors"
            >
              <MapPin className="h-4 w-4 text-[#7ac143]" />
              <span>Get Directions</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
