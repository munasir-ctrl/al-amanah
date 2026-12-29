import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import type { Doctor } from '@/data/doctors';

interface MedicalBoardSectionProps {
  doctors: Doctor[];
  className?: string;
}

export function MedicalBoardSection({
  doctors,
  className = '',
}: MedicalBoardSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const syncActiveIndex = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const cards = Array.from(
      el.querySelectorAll<HTMLElement>('[data-doctor-card]')
    );
    if (cards.length === 0) return;

    const trackRect = el.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;

    let closestIdx = 0;
    let closestDist = Number.POSITIVE_INFINITY;

    cards.forEach((card, idx) => {
      const rect = card.getBoundingClientRect();
      const cardCenter = rect.left + rect.width / 2;
      const dist = Math.abs(cardCenter - trackCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    setActiveIndex(closestIdx);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const onScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        syncActiveIndex();
      });
    };

    syncActiveIndex();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [doctors.length, syncActiveIndex]);

  const scrollToCard = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>('[data-doctor-card]');
    cards[index]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  };

  if (!Array.isArray(doctors) || doctors.length === 0) return null;

  return (
    <section
      aria-labelledby="medical-board-heading"
      className={`relative overflow-x-clip bg-[#060d1f] py-16 text-white sm:py-24 lg:py-32 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#7ac143]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-14 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#b6f27e] sm:text-[11px]">
              <Sparkles className="h-3.5 w-3.5 text-[#7ac143]" />
              <span>Medical Board</span>
            </div>
            <h2
              id="medical-board-heading"
              className="text-3xl font-normal leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-6xl"
            >
              Practitioners <span className="text-white/45">in residence</span>
            </h2>
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1.5 text-[11px] text-[#b6f27e] lg:hidden">
              <span>Swipe</span>
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
                className="inline-flex"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </motion.span>
            </span>

            <Link
              to="/doctors"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-xs text-white/80 transition-colors hover:text-[#b6f27e] sm:text-sm"
            >
              <span>View all doctors</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Mobile Swipe Track / Desktop 4-Col Grid */}
        <div
          ref={trackRef}
          role="region"
          aria-label="Featured practitioners"
          className="swipe-track no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:gap-5 sm:px-0 lg:grid lg:grid-cols-4 lg:snap-none"
        >
          {doctors.map((doctor, i) => {
            const isFocused = i === activeIndex;
            return (
              <motion.article
                key={doctor.slug}
                data-doctor-card
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 24,
                  delay: Math.min(i, 3) * 0.06,
                }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.985 }}
                className={`group relative aspect-[3/4] w-[82vw] shrink-0 snap-center overflow-hidden rounded-[1.75rem] border bg-[#0d1b3e] transition-all duration-300 sm:w-[48vw] lg:w-auto lg:snap-align-none ${
                  isFocused
                    ? 'border-[#b6f27e]/50 shadow-[0_20px_50px_-20px_rgba(122,193,67,0.28)]'
                    : 'border-white/10'
                }`}
              >
                <Link
                  to={`/doctors/${doctor.slug}`}
                  className="block h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b6f27e]"
                >
                  {doctor.image ? (
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      loading={i === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-6xl font-light text-[#b6f27e]">
                      {doctor.name.replace(/^Dr\.\s*/i, '').charAt(0)}
                    </div>
                  )}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050a18] via-[#050a18]/25 to-transparent" />

                  <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/10 bg-[#060d1f]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#b6f27e] backdrop-blur">
                      {doctor.category}
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/12 text-white backdrop-blur transition-all duration-300 group-hover:bg-[#7ac143] group-hover:text-[#060d1f]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="absolute right-4 bottom-4 left-4 sm:right-5 sm:bottom-5 sm:left-5">
                    <h3 className="text-lg font-normal tracking-tight text-white transition-colors group-hover:text-[#b6f27e] sm:text-xl">
                      {doctor.name}
                    </h3>
                    <p className="mt-0.5 line-clamp-1 text-xs text-white/70">
                      {doctor.title}
                    </p>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>

        {/* Mobile Pagination Dots */}
        {doctors.length > 1 ? (
          <div className="mt-4 flex items-center justify-center gap-2 lg:hidden">
            {doctors.map((doctor, i) => {
              const active = i === activeIndex;
              return (
                <button
                  key={doctor.slug}
                  type="button"
                  aria-label={`View ${doctor.name}`}
                  aria-current={active ? 'true' : undefined}
                  onClick={() => scrollToCard(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active
                      ? 'w-7 bg-[#7ac143]'
                      : 'w-2 bg-white/25 hover:bg-white/45'
                  }`}
                />
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default MedicalBoardSection;     