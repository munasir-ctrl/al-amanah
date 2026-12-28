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
      <section className="atelier-hero-bg relative flex min-h-[100svh] flex-col justify-between overflow-x-clip pt-24 pb-10 text-white sm:pt-28 sm:pb-14">
        <div className="atelier-grid-line pointer-events-none absolute inset-0" />

        <div className="relative z-10 my-auto mx-auto w-full max-w-[1380px] px-4 sm:px-8">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            {/* Left Display Column */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="mb-5 flex items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.24em] text-[#b6f27e] sm:mb-7 sm:text-[11px]"
              >
                <span className="h-px w-6 bg-[#7ac143] sm:w-8" />
                <span>Sharjah &bull; Est. 2003</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="text-[2.45rem] font-normal leading-[0.98] tracking-[-0.045em] sm:text-[4.4rem] xl:text-[6.1rem]"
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
                className="mt-4 max-w-md text-sm leading-relaxed text-white/70 sm:text-base"
              >
                Multi-specialty medical, dental, Unani, and homoeopathy care under one
                roof in Sharjah.
              </motion.p>

              {/* Thumb-Friendly CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.14 }}
                className="mt-7 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
              >
                <Link
                  to="/book"
                  className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#7ac143] px-7 py-3.5 text-sm font-semibold text-[#060d1f] transition-all hover:bg-[#b6f27e] active:scale-[0.98] sm:w-auto"
                >
                  <span>Reserve Consultation</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <div className="grid grid-cols-2 gap-3 sm:flex">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp (${WHATSAPP_DISPLAY})`}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-3 text-xs font-medium text-white backdrop-blur transition-all hover:border-[#b6f27e]/60 active:scale-[0.98] sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#b6f27e]" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={`tel:${phoneRaw}`}
                    aria-label={`Call Desk (${phoneDisplay})`}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-xs font-medium text-white/85 transition-all hover:text-white active:scale-[0.98] sm:text-sm"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#7ac143]" />
                    <span>Call Desk</span>
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right Monolith Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-white/15 bg-[#0d1b3e] sm:aspect-[16/10] sm:rounded-[2rem] lg:aspect-[4/5]">
                <img
                  src="/amanah.png"
                  alt="Al Amanah Medical Center Sharjah"
                  className="h-full w-full object-cover object-center"
                  loading="eager"
                  decoding="async"
                />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#050a18]/75 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#050a18] via-[#050a18]/65 to-transparent" />

                <div className="absolute top-4 right-4 left-4 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-white/85 sm:text-[11px]">
                  <span>Al Mubarak Center</span>
                  <span className="inline-flex items-center gap-1.5 text-[#b6f27e]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7ac143]" />
                    Sat–Thu
                  </span>
                </div>

                <div className="absolute right-4 bottom-4 left-4 grid grid-cols-2 gap-4 border-t border-white/15 pt-3.5 sm:right-6 sm:bottom-6 sm:left-6 sm:pt-5">
                  <div>
                    <p className="text-2xl font-normal tracking-tight text-white sm:text-3xl">
                      20+
                    </p>
                    <p className="text-[11px] text-white/70 sm:text-xs">
                      Years in Sharjah
                    </p>
                  </div>
                  <div>
                    <p className="text-2xl font-normal tracking-tight text-[#b6f27e] sm:text-3xl">
                      6
                    </p>
                    <p className="text-[11px] text-white/70 sm:text-xs">Disciplines</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Discipline Ticker */}
        <div className="relative z-10 mx-auto mt-10 w-full max-w-[1380px] border-t border-white/10 px-4 pt-4 sm:mt-14 sm:px-8">
          <div className="swipe-track no-scrollbar flex items-center gap-x-5 overflow-x-auto whitespace-nowrap pb-1 text-xs text-white/60">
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
      <section className="overflow-x-clip bg-[#f5f4f0] py-16 text-[#060d1f] sm:py-24 lg:py-32">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#060d1f]/15 pb-8 sm:pb-12 lg:flex-row lg:items-end">
            <div>
              <p className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#25408f] sm:text-[11px]">
                <Sparkles className="h-3.5 w-3.5 text-[#7ac143]" />
                <span>Clinical Directory</span>
              </p>
              <h2 className="text-3xl font-normal leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                Selected <span className="text-[#060d1f]/45">services</span>
              </h2>
            </div>

            <div className="swipe-track no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 snap-x sm:mx-0 sm:px-0">
              {categoryTabs.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    type="button"
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`min-h-[40px] shrink-0 snap-start rounded-full px-4 py-2 text-xs font-medium transition-all active:scale-95 ${
                      active
                        ? 'bg-[#060d1f] text-[#b6f27e]'
                        : 'border border-[#060d1f]/15 bg-white/60 text-[#060d1f]/75 hover:border-[#25408f]/40'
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
                className="group grid grid-cols-12 items-center gap-3 px-1 py-5 transition-colors hover:bg-white/70 active:bg-white/80 sm:gap-4 sm:px-5 sm:py-7"
              >
                <span className="col-span-2 font-mono text-[11px] text-[#25408f] sm:col-span-1">
                  0{i + 1}
                </span>
                <div className="col-span-8 sm:col-span-6">
                  <h3 className="text-lg font-normal tracking-[-0.02em] text-[#060d1f] transition-colors group-hover:text-[#25408f] sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-xs text-[#060d1f]/60 sm:text-sm">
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
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#060d1f]/15 transition-colors group-hover:bg-[#060d1f] group-hover:text-[#b6f27e]">
                    <Plus className="h-4 w-4 sm:hidden" />
                    <ArrowUpRight className="hidden h-4 w-4 sm:block" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between gap-4">
            <span className="text-[11px] text-[#060d1f]/55 sm:text-xs">
              Walk-ins &amp; appointments welcome
            </span>
            <Link
              to="/services"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-xs font-semibold text-[#060d1f] hover:text-[#25408f] sm:text-sm"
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
      <section className="bg-[#f5f4f0] py-14 text-[#060d1f] sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
          <div className="atelier-hero-bg flex flex-col justify-between gap-6 rounded-[1.75rem] border border-white/10 px-6 py-10 text-white sm:rounded-[2.25rem] sm:px-14 sm:py-14 lg:flex-row lg:items-center">
            <div>
              <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#b6f27e] sm:text-[11px]">
                {addressFull}
              </p>
              <h2 className="text-2xl font-normal leading-tight tracking-[-0.035em] sm:text-5xl">
                Schedule your visit in Sharjah.
              </h2>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link
                to="/book"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#7ac143] px-7 py-3.5 text-sm font-semibold text-[#060d1f] transition-all hover:bg-[#b6f27e] active:scale-[0.98]"
              >
                <Calendar className="h-4 w-4" />
                <span>Book Appointment</span>
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp Concierge (${WHATSAPP_DISPLAY})`}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-medium text-white transition-all hover:bg-white/10 active:scale-[0.98]"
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