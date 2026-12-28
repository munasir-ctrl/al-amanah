import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  MessageCircle,
  Phone,
  Calendar,
  Plus,
} from 'lucide-react';
import { SEO } from '@/components/SEO';
import { siteConfig } from '@/data/siteConfig';
import { services, serviceCategories } from '@/data/services';
import { doctors } from '@/data/doctors';
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/whatsapp';

const disciplines = [
  'Cardiology',
  'Internal Medicine',
  'General Practice',
  'Dentistry',
  'Unani',
  'Homoeopathy',
];

export function HomePage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleServices = useMemo(() => {
    const list =
      activeCategory === 'all'
        ? services
        : services.filter((s) => s.category === activeCategory);
    return list.slice(0, 7);
  }, [activeCategory]);

  const boardDoctors = useMemo(() => doctors.slice(0, 4), []);

  return (
    <>
      <SEO
        title="Al Amanah Medical Center — Sharjah"
        description="Multi-specialty medical and dental center in Sharjah, UAE."
        canonical="/"
      />

      {/* 1. Mobile-First Obsidian Atelier Hero */}
      <section className="atelier-hero-bg relative min-h-[100svh] text-white overflow-x-clip pt-24 pb-10 sm:pt-28 sm:pb-14 flex flex-col justify-between">
        <div className="atelier-grid-line pointer-events-none absolute inset-0" />

        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-8 relative z-10 my-auto">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-8 items-end">
            {/* Left Display Column */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="flex items-center gap-2.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.24em] text-[#b6f27e] mb-5 sm:mb-7"
              >
                <span className="h-px w-6 sm:w-8 bg-[#7ac143]" />
                Sharjah &bull; Est. 2003
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="text-[2.45rem] sm:text-[4.4rem] xl:text-[6.1rem] font-normal tracking-[-0.045em] leading-[0.98]"
              >
                Medicine,
                <br />
                <span className="text-white/55">refined to</span>{' '}
                <span className="bg-gradient-to-r from-white via-[#b6f27e] to-[#7ac143] bg-clip-text text-transparent">
                  precision.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="mt-4 text-sm sm:text-base text-white/70 max-w-md leading-relaxed"
              >
                Multi-specialty medical, dental, Unani, and homoeopathy care under one roof in
                Sharjah.
              </motion.p>

              {/* Full-width thumb-friendly CTAs on mobile */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.14 }}
                className="mt-7 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4"
              >
                <Link
                  to="/book"
                  className="group w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#7ac143] px-7 py-3.5 text-sm font-semibold text-[#060d1f] active:scale-[0.98] hover:bg-[#b6f27e] transition-all"
                >
                  Reserve Consultation
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <div className="grid grid-cols-2 sm:flex gap-3">
                  <a
                    href={buildWhatsAppUrl(whatsappMessages.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-3 text-xs sm:text-sm font-medium text-white backdrop-blur active:scale-[0.98] hover:border-[#b6f27e]/60 transition-all"
                  >
                    <MessageCircle className="w-4 h-4 text-[#b6f27e] shrink-0" />
                    WhatsApp
                  </a>

                  <a
                    href={`tel:${siteConfig.phoneRaw}`}
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-xs sm:text-sm font-medium text-white/85 active:scale-[0.98] hover:text-white transition-all"
                  >
                    <Phone className="w-4 h-4 text-[#7ac143] shrink-0" />
                    Call Desk
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right Monolith Visual (compact on mobile so CTA stays above fold) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5] overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] border border-white/15 bg-[#0d1b3e]">
                <img
                  src="/images/clinic-reception.jpg"
                  alt="Al Amanah Medical Center Sharjah"
                  className="h-full w-full object-cover opacity-90"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050a18] via-[#050a18]/20 to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/80">
                  <span>Al Mubarak Center</span>
                  <span className="inline-flex items-center gap-1.5 text-[#b6f27e]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7ac143]" />
                    Sat–Thu
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 grid grid-cols-2 gap-4 border-t border-white/15 pt-3.5 sm:pt-5">
                  <div>
                    <p className="text-2xl sm:text-3xl font-normal tracking-tight text-white">20+</p>
                    <p className="text-[11px] sm:text-xs text-white/65">Years in Sharjah</p>
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-normal tracking-tight text-[#b6f27e]">6</p>
                    <p className="text-[11px] sm:text-xs text-white/65">Disciplines</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Horizontal Swipe Ticker on Mobile */}
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-8 relative z-10 mt-10 sm:mt-14 border-t border-white/10 pt-4">
          <div className="flex items-center gap-x-5 overflow-x-auto no-scrollbar whitespace-nowrap pb-1 text-xs text-white/60">
            {disciplines.map((d, idx) => (
              <span key={d} className="inline-flex items-center gap-1.5 shrink-0">
                <span className="text-[10px] text-[#7ac143]">0{idx + 1}</span>
                <span className="text-white/85">{d}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Editorial Services Index (Swipeable Filter Pills on Mobile) */}
      <section className="bg-[#f5f4f0] py-16 sm:py-24 lg:py-32 text-[#060d1f] overflow-x-clip">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-12 border-b border-[#060d1f]/15">
            <div>
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] text-[#25408f] mb-3">
                Clinical Directory
              </p>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.04em] leading-[1.02]">
                Selected <span className="text-[#060d1f]/45">services</span>
              </h2>
            </div>

            {/* Single-row horizontal scroll filter bar on mobile */}
            <div className="-mx-4 px-4 sm:mx-0 sm:px-0 flex gap-2 overflow-x-auto no-scrollbar snap-x">
              {serviceCategories.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    type="button"
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`snap-start shrink-0 min-h-[40px] rounded-full px-4 py-2 text-xs font-medium transition-all active:scale-95 ${
                      active
                        ? 'bg-[#060d1f] text-[#b6f27e]'
                        : 'border border-[#060d1f]/15 text-[#060d1f]/75 bg-white/50'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-[#060d1f]/12">
            {visibleServices.map((service, i) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group grid grid-cols-12 items-center gap-3 sm:gap-4 py-5 sm:py-7 px-1 sm:px-5 active:bg-white/80 hover:bg-white/70 transition-colors"
              >
                <span className="col-span-2 sm:col-span-1 text-[11px] font-mono text-[#25408f]">
                  0{i + 1}
                </span>
                <div className="col-span-8 sm:col-span-6">
                  <h3 className="text-lg sm:text-2xl font-normal tracking-[-0.02em] text-[#060d1f] group-hover:text-[#25408f] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#060d1f]/60 mt-1 line-clamp-1">
                    {service.shortDescription}
                  </p>
                </div>
                <div className="hidden sm:flex sm:col-span-3 items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#7ac143]" />
                  <span className="text-xs uppercase tracking-[0.16em] text-[#060d1f]/65">
                    {service.category}
                  </span>
                </div>
                <div className="col-span-2 flex items-center justify-end gap-3">
                  {service.price && (
                    <span className="hidden md:inline text-xs font-semibold text-[#25408f]">
                      {service.price}
                    </span>
                  )}
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#060d1f]/15 group-hover:bg-[#060d1f] group-hover:text-[#b6f27e] transition-colors shrink-0">
                    <Plus className="w-4 h-4 sm:hidden" />
                    <ArrowUpRight className="w-4 h-4 hidden sm:block" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between gap-4">
            <span className="text-[11px] sm:text-xs text-[#060d1f]/55">
              Walk-ins &amp; appointments welcome
            </span>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#060d1f] hover:text-[#25408f] shrink-0"
            >
              All services <ArrowUpRight className="w-4 h-4 text-[#7ac143]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Doctors Carousel on Mobile / 4-Col Grid on Desktop */}
      <section className="bg-[#060d1f] py-16 sm:py-24 lg:py-32 text-white overflow-x-clip">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
            <div>
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] text-[#b6f27e] mb-3">
                Medical Board
              </p>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.04em] leading-[1.02]">
                Practitioners <span className="text-white/45">in residence</span>
              </h2>
            </div>
            <Link
              to="/doctors"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-white/80 hover:text-[#b6f27e] transition-colors"
            >
              View all doctors <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Native snap-swipe cards on phones, crisp 4-col grid on lg+ */}
          <div className="-mx-4 px-4 sm:mx-0 sm:px-0 flex lg:grid lg:grid-cols-4 gap-4 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
            {boardDoctors.map((doctor, i) => (
              <motion.article
                key={doctor.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="snap-start shrink-0 w-[78vw] sm:w-[46vw] lg:w-auto group relative aspect-[3/4] overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] bg-[#0d1b3e] border border-white/10"
              >
                <Link to={`/doctors/${doctor.slug}`} className="block h-full w-full">
                  {doctor.image ? (
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-6xl font-light text-[#b6f27e]">
                      {doctor.name.replace('Dr. ', '').charAt(0)}
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#050a18] via-[#050a18]/25 to-transparent" />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                    <span className="rounded-full bg-[#060d1f]/75 backdrop-blur px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#b6f27e] border border-white/10">
                      {doctor.category}
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 backdrop-blur text-white">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5">
                    <h3 className="text-lg sm:text-xl font-normal tracking-tight text-white">
                      {doctor.name}
                    </h3>
                    <p className="text-xs text-white/65 mt-0.5 line-clamp-1">
                      {doctor.title}
                    </p>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Closing Concierge Strip (extra bottom padding on mobile for sticky bar) */}
      <section className="bg-[#f5f4f0] pt-14 pb-28 sm:py-20 text-[#060d1f]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
          <div className="atelier-hero-bg rounded-[1.75rem] sm:rounded-[2.25rem] px-6 py-10 sm:px-14 sm:py-14 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-white/10">
            <div>
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b6f27e] mb-2.5">
                {siteConfig.address.full}
              </p>
              <h2 className="text-2xl sm:text-5xl font-normal tracking-[-0.035em] leading-tight">
                Schedule your visit in Sharjah.
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                to="/book"
                className="min-h-[52px] inline-flex items-center justify-center gap-2 rounded-full bg-[#7ac143] px-7 py-3.5 text-sm font-semibold text-[#060d1f] active:scale-[0.98] hover:bg-[#b6f27e] transition-all"
              >
                <Calendar className="w-4 h-4" />
                Book Appointment
              </Link>
              <a
                href={buildWhatsAppUrl(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[52px] inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-medium text-white active:scale-[0.98] hover:bg-white/10 transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#b6f27e]" />
                WhatsApp Concierge
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile-Only Sticky Bottom Thumb Action Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#060d1f]/90 backdrop-blur-xl border-t border-white/10 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={`tel:${siteConfig.phoneRaw}`}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] text-xs font-medium text-white active:scale-95"
          >
            <Phone className="w-3.5 h-3.5 text-[#b6f27e]" />
            Call
          </a>
          <a
            href={buildWhatsAppUrl(whatsappMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full border border-[#7ac143]/40 bg-[#7ac143]/15 text-xs font-medium text-[#b6f27e] active:scale-95"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp
          </a>
          <Link
            to="/book"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full bg-[#7ac143] text-xs font-semibold text-[#060d1f] active:scale-95"
          >
            <Calendar className="w-3.5 h-3.5" />
            Book
          </Link>
        </div>
      </div>
    </>
  );
}