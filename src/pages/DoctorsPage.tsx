import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  Clock,
  Globe,
  MessageCircle,
  Phone,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { SEO } from '@/components/SEO';
import { doctors, doctorCategories } from '@/data/doctors';
import { siteConfig } from '@/data/siteConfig';
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/whatsapp';

export function DoctorsPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [query, setQuery] = useState('');

  const filteredDoctors = useMemo(() => {
    const q = query.trim().toLowerCase();
    return doctors.filter((doc) => {
      const matchesCat = activeCategory === 'all' || doc.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        doc.name.toLowerCase().includes(q) ||
        doc.title.toLowerCase().includes(q) ||
        doc.category.toLowerCase().includes(q) ||
        doc.qualifications.toLowerCase().includes(q) ||
        doc.expertise.some((item) => item.toLowerCase().includes(q)) ||
        doc.languages.some((lang) => lang.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, query]);

  return (
    <>
      <SEO
        title="Our Doctors — Al Amanah Medical Center Sharjah"
        description="Meet our specialist cardiologists, internal medicine physicians, general practitioners, dentists, Unani, and homeopathy doctors in Sharjah."
        canonical="/doctors"
      />

      {/* 1. Obsidian Atelier Hero */}
      <section className="atelier-hero-bg relative pt-28 pb-12 sm:pt-36 sm:pb-16 text-white overflow-x-clip">
        <div className="atelier-grid-line pointer-events-none absolute inset-0" />

        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.26em] text-[#b6f27e] mb-5"
              >
                <span className="h-px w-6 sm:w-8 bg-[#7ac143]" />
                Medical Board &bull; Sharjah
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-[2.6rem] sm:text-6xl lg:text-[5rem] font-normal tracking-[-0.045em] leading-[0.98]"
              >
                Practitioners{' '}
                <span className="bg-gradient-to-r from-white via-[#b6f27e] to-[#7ac143] bg-clip-text text-transparent">
                  in residence.
                </span>
              </motion.h1>

              <p className="mt-4 text-sm sm:text-base text-white/70 max-w-xl leading-relaxed">
                Consult directly with experienced clinicians across Cardiology, Internal Medicine,
                General Practice, Dentistry, Unani, and Homoeopathy.
              </p>
            </div>

            {/* Live Count Pill + Search */}
            <div className="w-full lg:w-[380px] space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-white/50 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search doctor, specialty, or symptom..."
                  className="w-full min-h-[50px] rounded-full bg-white/[0.07] border border-white/15 pl-11 pr-10 text-sm text-white placeholder:text-white/45 backdrop-blur-md focus:outline-none focus:border-[#b6f27e]/60 transition-colors"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/60 hover:text-white p-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between px-2 text-[11px] uppercase tracking-[0.2em] text-white/55">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#b6f27e]" />
                  {filteredDoctors.length} {filteredDoctors.length === 1 ? 'Doctor' : 'Doctors'}
                </span>
                <span>Walk-ins &amp; Bookings</span>
              </div>
            </div>
          </div>

          {/* Swipeable Category Filter Bar */}
          <div className="-mx-4 px-4 sm:mx-0 sm:px-0 mt-10 flex gap-2 overflow-x-auto no-scrollbar snap-x pb-1">
            {doctorCategories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  type="button"
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`snap-start shrink-0 min-h-[42px] rounded-full px-5 py-2 text-xs font-semibold transition-all active:scale-95 ${
                    active
                      ? 'bg-[#7ac143] text-[#060d1f] shadow-[0_10px_25px_-10px_rgba(122,193,67,0.65)]'
                      : 'border border-white/15 bg-white/[0.04] text-white/80 hover:border-[#b6f27e]/50 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Doctors Gallery Grid */}
      <section className="bg-[#f5f4f0] py-12 sm:py-20 pb-28 sm:pb-24 text-[#060d1f] min-h-[55svh]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
          {filteredDoctors.length === 0 ? (
            <div className="rounded-[2rem] border border-[#060d1f]/10 bg-white py-20 px-6 text-center">
              <p className="text-xl font-normal text-[#060d1f]">No matching doctors found</p>
              <p className="text-sm text-[#060d1f]/60 mt-2">
                Try clearing your search or selecting another department.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('all');
                }}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#060d1f] px-6 py-3 text-xs font-semibold text-[#b6f27e]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredDoctors.map((doc, idx) => (
                  <motion.article
                    key={doc.slug}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, delay: idx * 0.03 }}
                    className="group flex flex-col justify-between rounded-[1.75rem] bg-white p-3 ring-1 ring-[#060d1f]/10 hover:ring-[#25408f]/40 shadow-[0_16px_40px_-24px_rgba(6,13,31,0.2)] transition-all"
                  >
                    <div>
                      {/* Portrait */}
                      <Link
                        to={`/doctors/${doc.slug}`}
                        className="block relative aspect-[4/5] overflow-hidden rounded-[1.35rem] bg-[#0d1b3e]"
                      >
                        <img
                          src={doc.image}
                          alt={doc.name}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#060d1f]/80 via-transparent to-transparent" />

                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[#060d1f]/75 backdrop-blur-md px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#b6f27e] border border-white/10">
                            {doc.category}
                          </span>
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 backdrop-blur-md text-white group-hover:bg-[#7ac143] group-hover:text-[#060d1f] transition-colors">
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </div>

                        <div className="absolute bottom-3 left-3 right-3 text-white">
                          <p className="text-[11px] font-medium text-[#b6f27e]">
                            {doc.qualifications}
                          </p>
                          <h2 className="text-xl font-normal tracking-tight leading-snug">
                            {doc.name}
                          </h2>
                        </div>
                      </Link>

                      {/* Info Body */}
                      <div className="px-2 pt-4 pb-2">
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#25408f]">
                          {doc.title}
                        </p>
                        <p className="text-xs text-[#060d1f]/65 mt-2 line-clamp-2 leading-relaxed">
                          {doc.bio}
                        </p>

                        <div className="mt-4 pt-3 border-t border-[#060d1f]/8 space-y-2 text-[11px] text-[#060d1f]/70">
                          <div className="flex items-center gap-2">
                            <Globe className="w-3.5 h-3.5 text-[#7ac143] shrink-0" />
                            <span className="truncate">{doc.languages.join(' · ')}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5 text-[#25408f] shrink-0" />
                            <span className="truncate">{doc.schedule}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-3 px-2 pb-1 flex items-center gap-2">
                      <Link
                        to={`/book?doctor=${doc.slug}`}
                        className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full bg-[#060d1f] text-xs font-semibold text-white hover:bg-[#25408f] active:scale-[0.98] transition-all"
                      >
                        <Calendar className="w-3.5 h-3.5 text-[#b6f27e]" />
                        Book Visit
                      </Link>
                      <Link
                        to={`/doctors/${doc.slug}`}
                        className="min-h-[44px] px-4 inline-flex items-center justify-center rounded-full border border-[#060d1f]/15 text-xs font-semibold text-[#060d1f] hover:border-[#25408f] hover:text-[#25408f] transition-colors"
                      >
                        Profile
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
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