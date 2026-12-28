import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import type { Doctor } from '@/data/doctors';

interface MedicalBoardSectionProps {
  doctors: Doctor[];
}

export function MedicalBoardSection({ doctors }: MedicalBoardSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const handleScroll = () => {
      const firstCard = el.querySelector<HTMLElement>('[data-doctor-card]');
      if (!firstCard) return;
      const step = firstCard.offsetWidth + 16;
      if (step <= 0) return;
      const next = Math.min(
        doctors.length - 1,
        Math.max(0, Math.round(el.scrollLeft / step))
      );
      setActiveIndex(next);
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, [doctors.length]);

  const scrollToCard = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>('[data-doctor-card]');
    cards[index]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'start',
      block: 'nearest',
    });
  };

  return (
    <section className="relative bg-[#060d1f] py-16 sm:py-24 lg:py-32 text-white overflow-x-clip">
      {/* Soft atelier ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#7ac143]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-14">
          <div>
            <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] text-[#b6f27e] mb-3">
              <Sparkles className="h-3.5 w-3.5 text-[#7ac143]" />
              <span>Medical Board</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.04em] leading-[1.02]">
              Practitioners <span className="text-white/45">in residence</span>
            </h2>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            {/* Mobile swipe cue */}
            <span className="inline-flex lg:hidden items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1.5 text-[11px] text-[#b6f27e]">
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
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-white/80 hover:text-[#b6f27e] transition-colors"
            >
              View all doctors <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Smooth mobile track / 4-col desktop grid */}
        <div
          ref={trackRef}
          className="-mx-4 px-4 sm:mx-0 sm:px-0 flex lg:grid lg:grid-cols-4 gap-4 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-proximity touch-pan-x overscroll-x-contain scroll-smooth pb-3"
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
                  delay: i * 0.06,
                }}
                whileTap={{ scale: 0.98 }}
                className={`snap-start shrink-0 w-[82vw] sm:w-[48vw] lg:w-auto group relative aspect-[3/4] overflow-hidden rounded-[1.75rem] bg-[#0d1b3e] border transition-all duration-300 ${
                  isFocused
                    ? 'border-[#b6f27e]/50 shadow-[0_20px_50px_-20px_rgba(122,193,67,0.28)]'
                    : 'border-white/10'
                }`}
              >
                <Link to={`/doctors/${doctor.slug}`} className="block h-full w-full">
                  {doctor.image ? (
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-6xl font-light text-[#b6f27e]">
                      {doctor.name.replace('Dr. ', '').charAt(0)}
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#050a18] via-[#050a18]/25 to-transparent" />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                    <span className="rounded-full bg-[#060d1f]/80 backdrop-blur px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#b6f27e] border border-white/10">
                      {doctor.category}
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/12 backdrop-blur text-white transition-all duration-300 group-hover:bg-[#7ac143] group-hover:text-[#060d1f]">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5">
                    <h3 className="text-lg sm:text-xl font-normal tracking-tight text-white group-hover:text-[#b6f27e] transition-colors">
                      {doctor.name}
                    </h3>
                    <p className="text-xs text-white/70 mt-0.5 line-clamp-1">
                      {doctor.title}
                    </p>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>

        {/* Interactive pagination pills on mobile */}
        <div className="mt-4 flex lg:hidden items-center justify-center gap-2">
          {doctors.map((doctor, i) => {
            const active = i === activeIndex;
            return (
              <button
                key={doctor.slug}
                type="button"
                aria-label={`View ${doctor.name}`}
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
      </div>
    </section>
  );
}