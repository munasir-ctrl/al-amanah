import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Stethoscope,
  Ear,
  HeartPulse,
  Baby,
  ClipboardCheck,
  Smile,
  Search,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Check,
  Calendar,
  MessageCircle,
  Phone,
  MapPin,
  Shield,
  Award,
  Users,
  Building2,
  Star,
  Activity,
  Droplet,
  Sparkles,
  Brush,
  AlertCircle,
  Clock,
} from 'lucide-react';
import { SEO } from '@/components/SEO';
import { SectionHeading } from '@/components/SectionHeading';
import { ServiceCard } from '@/components/ServiceCard';
import { DoctorCard } from '@/components/DoctorCard';
import { StatCounter } from '@/components/StatCounter';
import { helpCards, symptomSearch } from '@/data/helpCards';
import { services } from '@/data/services';
import { doctors } from '@/data/doctors';
import { insuranceProviders, insuranceDisclaimer } from '@/data/insurance';
import { articles } from '@/data/healthGuide';
import { siteConfig } from '@/data/siteConfig';
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/whatsapp';

const iconMap: Record<string, typeof Stethoscope> = {
  Stethoscope,
  Ear,
  HeartPulse,
  Baby,
  ClipboardCheck,
  Smile,
  Activity,
  Droplet,
  Sparkles,
  Brush,
};

const trustIndicators = [
  { icon: Award, label: 'Established in 2003' },
  { icon: Users, label: 'Experienced Doctors' },
  { icon: Stethoscope, label: 'Medical & Dental Care' },
  { icon: Shield, label: 'Insurance Accepted' },
];

const whyAlAmanah = [
  {
    icon: Building2,
    title: 'Established in 2003',
    description: 'Over 20 years of trusted healthcare service to the Sharjah community.',
  },
  {
    icon: Users,
    title: 'Experienced Medical Team',
    description:
      'Specialists in internal medicine, cardiology, dentistry, Unani, homeopathy, and more.',
  },
  {
    icon: Stethoscope,
    title: 'Medical + Dental Services',
    description: 'Comprehensive care under one roof — from routine checkups to specialist care.',
  },
  {
    icon: MapPin,
    title: 'Central Sharjah Location',
    description: 'Conveniently located in Al Mubarak Center for easy Northern Emirates access.',
  },
  {
    icon: Shield,
    title: 'Multiple Insurance Networks',
    description: 'We work with a wide range of insurance providers for accessible care.',
  },
  {
    icon: Calendar,
    title: 'Online Appointment Requests',
    description: 'Book online in minutes or connect directly with our reception desk.',
  },
];

// Reusable scroll animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

export function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statsVisible, setStatsVisible] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const statsRef = useRef<HTMLDivElement>(null);

  const visibleCount = 4;
  const maxCarouselIndex = Math.max(0, services.length - visibleCount);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const filteredSymptoms = searchQuery
    ? symptomSearch.filter((s) => s.label.toLowerCase().includes(searchQuery.toLowerCase()))
    : symptomSearch;

  const carouselServices = services.slice(carouselIndex, carouselIndex + visibleCount);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I book an appointment at Al Amanah Medical Center?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'You can book an appointment online through our website, via WhatsApp, or by calling us at 06 561 55 45.',
        },
      },
      {
        '@type': 'Question',
        name: 'What insurance providers do you accept?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We work with a wide range of insurance providers including Nextcare, ADNIC, AXA, Daman, NAS, MSH, and many more. Please confirm your coverage with our team.',
        },
      },
      {
        '@type': 'Question',
        name: 'Where is Al Amanah Medical Center located?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We are located at Suite #308, Al Mubarak Center, Sharjah, UAE.',
        },
      },
    ],
  };

  return (
    <>
      <SEO
        title="Best Physician & Medical Center in Sharjah"
        description="Al Amanah Medical Center in Sharjah — trusted healthcare since 2003. Internal medicine, cardiology, general practice, Unani, homeopathy, dental care. Book an appointment online today."
        structuredData={faqSchema}
      />

      {/* ========== HERO SECTION ========== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#eef3fb]/80 via-white to-white pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-slate-100">
        {/* Ambient Clinic Glow Orbs */}
        <div className="pointer-events-none absolute -top-28 -right-24 h-96 w-96 rounded-full bg-brand-green/15 blur-3xl animate-pulse-soft" />
        <div className="pointer-events-none absolute top-24 -left-28 h-80 w-80 rounded-full bg-brand-blue/10 blur-3xl animate-float-slow" />

        <div className="container-app relative">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="lg:col-span-7"
            >
              <motion.div
                variants={fadeUp}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-brand-green/35 shadow-soft mb-6"
              >
                <span className="h-2 w-2 rounded-full bg-brand-green animate-pulse" />
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-blue">
                  Sharjah, UAE &bull; Est. 2003
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                custom={0.08}
                className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.12] tracking-tight text-brand-blue mb-5"
              >
                Healthcare You Can Trust.{' '}
                <span className="italic text-brand-greenDark">Care You Can Feel.</span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                custom={0.16}
                className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-2xl"
              >
                Al Amanah Medical Center is a multi-specialty medical and dental clinic in Sharjah
                offering cardiology, internal medicine, general practice, dentistry, Unani, and
                homeopathy under one roof.
              </motion.p>

              <motion.div
                variants={fadeUp}
                custom={0.24}
                className="flex flex-col sm:flex-row flex-wrap gap-3 mb-8"
              >
                <Link to="/book" className="btn btn-primary btn-sheen px-7 py-3.5 shadow-glowBlue">
                  <Calendar className="w-4 h-4 text-brand-green" /> Book Appointment
                </Link>
                <a
                  href={buildWhatsAppUrl(whatsappMessages.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp px-7 py-3.5"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp Desk
                </a>
                <Link to="/doctors" className="btn btn-outline px-6 py-3.5">
                  Find a Doctor <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>

              <motion.div
                variants={fadeUp}
                custom={0.32}
                className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-6 border-t border-slate-200/70"
              >
                {trustIndicators.map((item) => (
                  <div key={item.label} className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-full bg-brand-greenLight text-brand-greenDark flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <span className="text-xs font-semibold text-brand-blue leading-tight">
                      {item.label}
                    </span>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Visual Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-3xl overflow-hidden border border-white shadow-premium aspect-[4/3] lg:aspect-[4/4.2] bg-brand-blueLight">
                <img
                  src="/amanah.webp"
                  alt="Doctor consulting a patient at Al Amanah Medical Center in Sharjah"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/35 via-transparent to-transparent" />
              </div>

              {/* Floating Aesthetic Glass Badge */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.6 }}
                className="hidden sm:flex items-center gap-3.5 absolute -bottom-5 -left-5 rounded-2xl border border-white/80 bg-white/95 backdrop-blur-md px-5 py-3.5 shadow-premium animate-float-slow"
              >
                <div className="w-11 h-11 rounded-xl bg-brand-blue text-brand-green flex items-center justify-center shrink-0">
                  <HeartPulse className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-blue">20+ Years of Excellence</p>
                  <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                    <Clock className="w-3 h-3 text-brand-greenDark" /> Open 6 Days a Week
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========== SERVICES CAROUSEL ========== */}
      <section className="py-14 sm:py-18 bg-brand-blueLight/50 border-b border-slate-200/60">
        <div className="container-app">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="clinic-badge mb-3">
                <Sparkles className="w-3.5 h-3.5" /> Core Specialties
              </span>
              <h2 className="text-3xl sm:text-4xl text-brand-blue">Our Services</h2>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setCarouselIndex((p) => Math.max(0, p - 1))}
                disabled={carouselIndex === 0}
                className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-brand-blue hover:border-brand-green hover:bg-brand-greenLight disabled:opacity-35 transition-all"
                aria-label="Previous services"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setCarouselIndex((p) => Math.min(maxCarouselIndex, p + 1))}
                disabled={carouselIndex >= maxCarouselIndex}
                className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-brand-blue hover:border-brand-green hover:bg-brand-greenLight disabled:opacity-35 transition-all"
                aria-label="Next services"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {carouselServices.map((service, idx) => (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <Link
                  to={`/services/${service.slug}`}
                  className="clinic-card p-7 flex flex-col items-center text-center group h-full"
                >
                  <div className="w-16 h-16 rounded-2xl bg-brand-blue text-white group-hover:bg-brand-green group-hover:rotate-3 flex items-center justify-center mb-5 shadow-soft transition-all duration-300">
                    <Stethoscope className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-xl text-brand-blue group-hover:text-brand-greenDark transition-colors">
                    {service.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-slate-400 group-hover:text-brand-blue transition-colors">
                    Explore <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== STATS STRIP ========== */}
      <section
        ref={statsRef}
        className="relative overflow-hidden bg-gradient-to-r from-navy-950 via-brand-blue to-navy-900 text-white py-10 sm:py-12"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(122,193,67,0.14),transparent_50%)]" />
        <div className="container-app relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <StatCounter value={20} suffix="+" label="Years of Service" visible={statsVisible} />
            <StatCounter value={8} label="Expert Doctors" visible={statsVisible} />
            <StatCounter value={12} label="Services Offered" visible={statsVisible} />
            <StatCounter value={14} suffix="+" label="Insurance Partners" visible={statsVisible} />
          </div>
        </div>
      </section>

      {/* ========== HOW CAN WE HELP ========== */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-app">
          <SectionHeading
            eyebrow="Departments"
            title="How Can We Help You Today?"
            subtitle="Select a department to explore care options and specialists."
          />
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {helpCards.map((card) => {
              const Icon = iconMap[card.icon] || Stethoscope;
              return (
                <motion.div key={card.id} variants={fadeUp}>
                  <Link
                    to={card.link}
                    className="clinic-card p-7 flex flex-col justify-between h-full group"
                  >
                    <div>
                      <div className="w-13 h-13 p-3.5 rounded-2xl bg-brand-greenLight text-brand-greenDark group-hover:bg-brand-blue group-hover:text-white inline-flex items-center justify-center mb-5 transition-all duration-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-serif text-2xl text-brand-blue mb-2.5 group-hover:text-brand-greenDark transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-5">
                        {card.description}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-greenDark">
                      Explore Care{' '}
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ========== SYMPTOM SEARCH ========== */}
      <section className="py-14 sm:py-18 bg-gradient-to-br from-brand-greenLight/70 via-white to-brand-blueLight/50 border-y border-brand-green/20">
        <div className="container-app max-w-3xl">
          <SectionHeading
            eyebrow="Quick Navigation"
            title="Tell Us What You Need"
            subtitle="Search a symptom or condition to route directly to the right department."
          />
          <div className="relative mb-6">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-blue/50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search: chest checkup, tooth pain, diabetes, joint pain..."
              className="w-full pl-13 pr-5 py-4 pl-12 rounded-2xl border border-slate-200 bg-white/95 shadow-soft text-sm text-brand-blue focus:border-brand-green focus:ring-4 focus:ring-brand-green/15 outline-none transition-all"
              aria-label="Search symptoms or conditions"
            />
          </div>
          <div className="flex flex-wrap gap-2.5 justify-center">
            {filteredSymptoms.map((symptom) => (
              <Link
                key={symptom.label}
                to={`/services/${symptom.serviceSlug}`}
                className="px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-semibold text-brand-blue shadow-sm hover:-translate-y-0.5 hover:border-brand-green hover:bg-brand-greenLight hover:text-brand-greenDark transition-all"
              >
                {symptom.label}
              </Link>
            ))}
          </div>
          <div className="flex items-start gap-2.5 mt-6 bg-white/90 p-4 rounded-2xl border border-slate-200/80 text-xs text-slate-600">
            <AlertCircle className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
            <span>Orientation only — does not replace professional clinical evaluation.</span>
          </div>
        </div>
      </section>

      {/* ========== FEATURED SERVICES ========== */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-app">
          <SectionHeading
            eyebrow="Featured Services"
            title="Comprehensive Care, Under One Roof"
            subtitle="Modern medicine, dentistry, Unani, and homeopathy in Sharjah."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 9).map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services" className="btn btn-outline px-8 py-3.5">
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========== DOCTORS ========== */}
      <section className="py-16 sm:py-20 bg-slate-50/80 border-t border-slate-200/60">
        <div className="container-app">
          <SectionHeading
            eyebrow="Our Team"
            title="Meet Our Doctors & Practitioners"
            subtitle="Experienced medical, dental, and holistic professionals."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {doctors.slice(0, 8).map((doctor) => (
              <DoctorCard key={doctor.slug} doctor={doctor} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/doctors" className="btn btn-primary px-8 py-3.5">
              View All Doctors <ArrowRight className="w-4 h-4 text-brand-green" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========== INSURANCE ========== */}
      <section className="relative overflow-hidden py-16 sm:py-20 bg-gradient-to-br from-navy-950 via-brand-blue to-navy-900 text-white">
        <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-brand-green/15 blur-3xl" />
        <div className="container-app relative">
          <SectionHeading
            eyebrow="Insurance Network"
            title="Your Insurance. Your Care. Made Simple."
            subtitle="We coordinate with major UAE insurance providers."
            light
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3.5 mb-8">
            {insuranceProviders.map((provider) => (
              <div
                key={provider}
                className="flex items-center justify-center px-3 py-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 hover:bg-white/20 hover:border-brand-green/50 transition-all text-center"
              >
                <span className="text-xs font-bold uppercase tracking-wider">{provider}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-white/75 text-center max-w-2xl mx-auto mb-7 italic">
            {insuranceDisclaimer}
          </p>
          <div className="flex flex-wrap justify-center gap-3.5">
            <Link to="/insurance" className="btn btn-accent btn-sheen px-7 py-3.5">
              <Shield className="w-4 h-4" /> Check My Insurance
            </Link>
            <a
              href={buildWhatsAppUrl(whatsappMessages.insurance)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp px-7 py-3.5"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Insurance Desk
            </a>
          </div>
        </div>
      </section>

      {/* ========== WHY AL AMANAH ========== */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-app">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Al Amanah Medical Center"
            subtitle="Over two decades of trusted clinical excellence in Sharjah."
          />
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {whyAlAmanah.map((item) => (
              <motion.div key={item.title} variants={fadeUp} className="clinic-card p-7">
                <div className="w-12 h-12 rounded-2xl bg-brand-blue text-brand-green flex items-center justify-center mb-5 shadow-soft">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl text-brand-blue mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ========== REVIEWS ========== */}
      <section className="py-16 sm:py-20 bg-slate-50/80 border-t border-slate-200/60">
        <div className="container-app">
          <SectionHeading
            eyebrow="Patient Reviews"
            title="Trusted by Patients Across Sharjah"
            subtitle="Verified patient feedback on our medical and dental care."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {
                text: 'The doctor was very thorough and took the time to explain everything clearly. Highly recommended for anyone looking for a premier physician in Sharjah.',
                author: 'Verified Patient',
                source: 'Google',
              },
              {
                text: 'Excellent dental service. The staff were professional and the clinic was exceptionally clean. My root canal treatment was completely painless.',
                author: 'Verified Patient',
                source: 'Google',
              },
              {
                text: 'I visited the clinic for specialized care. Very experienced practitioners and the treatment was highly effective. Thank you Al Amanah.',
                author: 'Verified Patient',
                source: 'Google',
              },
            ].map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="clinic-card p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 text-brand-green fill-brand-green" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed mb-6">"{review.text}"</p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs font-bold uppercase tracking-wider text-brand-blue">
                  <span>{review.author}</span>
                  <span className="text-brand-greenDark">{review.source}</span>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline px-8 py-3.5"
            >
              Read More Reviews <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ========== URGENT CARE CTA ========== */}
      <section className="py-14 sm:py-18 bg-white border-t border-slate-200/60">
        <div className="container-app">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative overflow-hidden p-8 sm:p-9 rounded-3xl bg-gradient-to-br from-navy-950 via-brand-blue to-primary-600 text-white shadow-premium flex flex-col justify-between">
              <div className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-brand-green/20 blur-2xl" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-3">
                  <HeartPulse className="w-7 h-7 text-brand-green" />
                  <h3 className="font-serif text-2xl sm:text-3xl text-white">
                    Need Medical Attention?
                  </h3>
                </div>
                <p className="text-sm text-white/85 mb-7 max-w-md">
                  Contact our desk immediately to check the earliest available consultation slot.
                </p>
              </div>
              <div className="relative flex flex-wrap gap-3">
                <a href={`tel:${siteConfig.phoneRaw}`} className="btn btn-accent px-6 py-3">
                  <Phone className="w-4 h-4" /> Call Now
                </a>
                <a
                  href={buildWhatsAppUrl(whatsappMessages.medical)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp px-6 py-3"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
              </div>
            </div>

            <div className="relative overflow-hidden p-8 sm:p-9 rounded-3xl bg-gradient-to-br from-brand-green to-accent-600 text-white shadow-premium flex flex-col justify-between">
              <div className="pointer-events-none absolute -bottom-12 -right-12 h-40 w-40 rounded-full bg-white/20 blur-2xl" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-3">
                  <Smile className="w-7 h-7 text-brand-blue" />
                  <h3 className="font-serif text-2xl sm:text-3xl text-white">
                    Having Dental Pain?
                  </h3>
                </div>
                <p className="text-sm text-white/95 mb-7 max-w-md">
                  Coordinate directly with our dental department for priority scheduling.
                </p>
              </div>
              <div className="relative flex flex-wrap gap-3">
                <a href={`tel:${siteConfig.phoneRaw}`} className="btn btn-primary px-6 py-3">
                  <Phone className="w-4 h-4 text-brand-green" /> Call Now
                </a>
                <a
                  href={buildWhatsAppUrl(whatsappMessages.dental, siteConfig.whatsapp.dental)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn bg-white text-brand-blue hover:bg-slate-100 px-6 py-3"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" /> Dental Desk
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== HEALTH GUIDE ========== */}
      <section className="py-16 sm:py-20 bg-slate-50/80 border-t border-slate-200/60">
        <div className="container-app">
          <SectionHeading
            eyebrow="Health Guide"
            title="Latest Health Articles & Tips"
            subtitle="Clinical guidance and preventive advice from our team."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {articles.slice(0, 3).map((article) => (
              <Link
                key={article.slug}
                to={`/health-guide/${article.slug}`}
                className="group clinic-card p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="clinic-badge">{article.category}</span>
                    <span className="text-xs text-slate-500">{article.publishedDate}</span>
                  </div>
                  <h3 className="font-serif text-xl text-brand-blue mb-2.5 group-hover:text-brand-greenDark transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 mb-6">
                    {article.excerpt}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                  <span className="text-slate-500">{article.author || 'Al Amanah Team'}</span>
                  <span className="inline-flex items-center gap-1 text-brand-blue">
                    Read{' '}
                    <ArrowRight className="w-3.5 h-3.5 text-brand-green transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link to="/health-guide" className="btn btn-outline px-8 py-3.5">
              View All Articles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}