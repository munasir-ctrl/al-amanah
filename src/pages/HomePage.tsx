import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  MessageCircle,
  Phone,
  Plus,
  Sparkles,
} from 'lucide-react';
import { SEO } from '@/components/SEO';
import { MedicalBoardSection } from '@/components/MedicalBoardSection';
import { siteConfig } from '@/data/siteConfig';
import { services, serviceCategories } from '@/data/services';
import { doctors } from '@/data/doctors';
import { whatsappMessages } from '@/lib/whatsapp';

const WHATSAPP_NUMBER = '971541442899';
const WHATSAPP_DISPLAY = '+971 54 144 2899';

function getWhatsAppHref(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const disciplines = [
  'Cardiology',
  'Internal Medicine',
  'General Practice',
  'Dentistry',
  'Unani',
  'Homoeopathy',
] as const;

export function HomePage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const whatsappHref = getWhatsAppHref(
    whatsappMessages?.general ??
      'Hello Al Amanah Medical Center, I would like to book an appointment.'
  );

  const categoryTabs = useMemo(() => {
    const base = Array.isArray(serviceCategories) ? serviceCategories : [];
    const hasAll = base.some((c) => c.id === 'all');
    return hasAll ? base : [{ id: 'all', label: 'All' }, ...base];
  }, []);

  const visibleServices = useMemo(() => {
    const list = Array.isArray(services) ? services : [];
    const filtered =
      activeCategory === 'all'
        ? list
        : list.filter((s) => s.category === activeCategory);
    return filtered.slice(0, 7);
  }, [activeCategory]);

  const boardDoctors = useMemo(() => {
    return Array.isArray(doctors) ? doctors.slice(0, 4) : [];
  }, []);

  const phoneDisplay = siteConfig?.phone ?? '06 561 55 45';
  const phoneRaw = siteConfig?.phoneRaw ?? '065615545';
  const addressFull =
    siteConfig?.address?.full ?? 'Al Mubarak Center, Sharjah, UAE';

  return (
    <>
      <SEO
        title="Al Amanah Medical Center — Sharjah"
        description="Multi-specialty medical and dental center in Sharjah, UAE."
        canonical="/"
      />

      {/* 1. Obsidian Atelier Hero */}
      <section className="atelier-hero-bg relative overflow-x-clip pt-20 pb-6 text-white sm:pt-24 sm:pb-10 lg:flex lg:min-h-[calc(100svh-4rem)] lg:flex-col lg:justify-between lg:pt-28 lg:pb-12">
        <div className="atelier-grid-line pointer-events-none absolute inset-0" />

        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 sm:px-8 lg:my-auto">
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
            {/* Left Display Column */}
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mb-3 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#b6f27e] sm:mb-5 sm:text-[11px]"
              >
                <span className="h-px w-5 bg-[#7ac143] sm:w-8" />
                <span>Sharjah &bull; Est. 2003</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="text-[2.25rem] font-normal leading-[1.02] tracking-[-0.04em] sm:text-[4rem] xl:text-[5.5rem]"
              >
                Medicine,
                <br />
                <span className="text-white/55">refined to</span>{' '}
                <span className="bg-gradient-to-r from-white via-[#b6f27e] to-[#7ac143] bg-clip-text text-transparent">
                  precision.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06 }}
                className="mt-3 max-w-md text-[13px] leading-relaxed text-white/70 sm:mt-4 sm:text-base"
              >
                Multi-specialty medical, dental, Unani, and homoeopathy care under one
                roof in Sharjah.
              </motion.p>

              {/* Thumb-Friendly CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12 }}
                className="mt-5 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
              >
                <Link
                  to="/book"
                  className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#7ac143] px-6 py-3 text-sm font-semibold text-[#060d1f] transition-all hover:bg-[#b6f27e] active:scale-[0.98] sm:min-h-[52px] sm:w-auto sm:px-7"
                >
                  <span>Reserve Consultation</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <div className="grid grid-cols-2 gap-2.5 sm:flex sm:gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp (${WHATSAPP_DISPLAY})`}
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2.5 text-xs font-medium text-white backdrop-blur transition-all hover:border-[#b6f27e]/60 active:scale-[0.98] sm:min-h-[50px] sm:px-5 sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#b6f27e]" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={`tel:${phoneRaw}`}
                    aria-label={`Call Desk (${phoneDisplay})`}
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-white/90 transition-all hover:text-white active:scale-[0.98] sm:min-h-[50px] sm:px-5 sm:text-sm"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#7ac143]" />
                    <span>Call Desk</span>
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right Reference-Matched Reception Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden rounded-[1.25rem] border-2 border-white/90 bg-white p-1 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.55)] sm:rounded-[1.85rem] sm:border-[3px] sm:p-1.5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[0.95rem] bg-white sm:rounded-[1.4rem]">
                  <img
                    src="/amanah.png"
                    alt="Al Amanah Medical Center Sharjah"
                    className="h-full w-full object-cover object-center"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-[11px] text-white/75 backdrop-blur sm:mt-4 sm:rounded-2xl sm:px-5 sm:py-3.5 sm:text-xs">
                <div className="flex items-center gap-3.5 sm:gap-6">
                  <div>
                    <span className="text-sm font-medium text-white sm:text-lg">20+</span>{' '}
                    <span>Years in Sharjah</span>
                  </div>
                  <div className="h-3.5 w-px bg-white/15 sm:h-4" />
                  <div>
                    <span className="text-sm font-medium text-[#b6f27e] sm:text-lg">6</span>{' '}
                    <span>Disciplines</span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.15em] text-[#b6f27e] sm:text-[11px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#7ac143]" />
                  Sat–Thu
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Discipline Ticker */}
        <div className="relative z-10 mx-auto mt-6 w-full max-w-[1380px] border-t border-white/10 px-4 pt-3 sm:mt-10 sm:px-8 sm:pt-4">
          <div className="swipe-track no-scrollbar flex items-center gap-x-4 overflow-x-auto whitespace-nowrap text-[11px] text-white/60 sm:gap-x-5 sm:text-xs">
            {disciplines.map((d, idx) => (
              <span key={d} className="inline-flex shrink-0 items-center gap-1.5">
                <span className="text-[10px] text-[#7ac143]">0{idx + 1}</span>
                <span className="text-white/85">{d}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Editorial Services Index */}
      <section className="overflow-x-clip bg-[#f5f4f0] py-10 text-[#060d1f] sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#060d1f]/15 pb-5 sm:gap-6 sm:pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#25408f] sm:mb-3 sm:text-[11px]">
                <Sparkles className="h-3.5 w-3.5 text-[#7ac143]" />
                <span>Clinical Directory</span>
              </p>
              <h2 className="text-2xl font-normal leading-[1.05] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
                Selected <span className="text-[#060d1f]/45">services</span>
              </h2>
            </div>

            <div className="swipe-track no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-0.5 snap-x sm:mx-0 sm:px-0">
              {categoryTabs.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    type="button"
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`min-h-[38px] shrink-0 snap-start rounded-full px-3.5 py-1.5 text-xs font-medium transition-all active:scale-95 sm:min-h-[40px] sm:px-4 sm:py-2 ${
                      active
                        ? 'bg-[#060d1f] text-[#b6f27e]'
                        : 'border border-[#060d1f]/15 bg-white/70 text-[#060d1f]/75 hover:border-[#25408f]/40'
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
                className="group grid grid-cols-12 items-center gap-2.5 px-1 py-3.5 transition-colors hover:bg-white/70 active:bg-white/80 sm:gap-4 sm:px-5 sm:py-6"
              >
                <span className="col-span-2 font-mono text-[11px] text-[#25408f] sm:col-span-1">
                  0{i + 1}
                </span>
                <div className="col-span-8 sm:col-span-6">
                  <h3 className="text-base font-normal tracking-[-0.02em] text-[#060d1f] transition-colors group-hover:text-[#25408f] sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-xs text-[#060d1f]/60 sm:mt-1 sm:text-sm">
                    {service.shortDescription}
                  </p>
                </div>
                <div className="hidden items-center gap-2 sm:col-span-3 sm:flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#7ac143]" />
                  <span className="text-xs uppercase tracking-[0.16em] text-[#060d1f]/65">
                    {service.category}
                  </span>
                </div>
                <div className="col-span-2 flex items-center justify-end gap-3">
                  {service.price ? (
                    <span className="hidden text-xs font-semibold text-[#25408f] md:inline">
                      {service.price}
                    </span>
                  ) : null}
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#060d1f]/15 transition-colors group-hover:bg-[#060d1f] group-hover:text-[#b6f27e] sm:h-10 sm:w-10">
                    <Plus className="h-4 w-4 sm:hidden" />
                    <ArrowUpRight className="hidden h-4 w-4 sm:block" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between gap-4 sm:mt-8">
            <span className="text-[11px] text-[#060d1f]/55 sm:text-xs">
              Walk-ins &amp; appointments welcome
            </span>
            <Link
              to="/services"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 text-xs font-semibold text-[#060d1f] hover:text-[#25408f] sm:min-h-[44px] sm:text-sm"
            >
              <span>All services</span>
              <ArrowRight className="h-4 w-4 text-[#7ac143]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Medical Board Section */}
      <MedicalBoardSection doctors={boardDoctors} />

      {/* 4. Closing Concierge Strip */}
      <section className="bg-[#f5f4f0] py-8 text-[#060d1f] sm:py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
          <div className="atelier-hero-bg flex flex-col justify-between gap-5 rounded-[1.5rem] border border-white/10 px-5 py-7 text-white sm:rounded-[2.25rem] sm:px-14 sm:py-12 lg:flex-row lg:items-center">
            <div>
              <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#b6f27e] sm:mb-2.5 sm:text-[11px]">
                {addressFull}
              </p>
              <h2 className="text-xl font-normal leading-tight tracking-[-0.03em] sm:text-5xl">
                Schedule your visit in Sharjah.
              </h2>
            </div>

            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row sm:gap-3">
              <Link
                to="/book"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#7ac143] px-6 py-3 text-sm font-semibold text-[#060d1f] transition-all hover:bg-[#b6f27e] active:scale-[0.98] sm:min-h-[52px] sm:px-7"
              >
                <Calendar className="h-4 w-4" />
                <span>Book Appointment</span>
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp Concierge (${WHATSAPP_DISPLAY})`}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-medium text-white transition-all hover:bg-white/10 active:scale-[0.98] sm:min-h-[52px] sm:px-6"
              >
                <MessageCircle className="h-4 w-4 text-[#b6f27e]" />
                <span>WhatsApp Concierge</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
