import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock } from 'lucide-react';
import type { Service } from '@/data/services';

interface ServiceCardProps {
  service: Service;
  variant?: 'gallery' | 'obsidian';
}

export function ServiceCard({ service, variant = 'gallery' }: ServiceCardProps) {
  const isObsidian = variant === 'obsidian';

  return (
    <Link
      to={`/services/${service.slug}`}
      className={`group flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] p-3 transition-all duration-300 ${
        isObsidian
          ? 'border border-white/10 bg-[#0d1b3e]/90 text-white hover:border-[#b6f27e]/45 shadow-[0_18px_44px_-24px_rgba(0,0,0,0.65)]'
          : 'bg-white text-[#060d1f] ring-1 ring-[#060d1f]/10 hover:ring-[#25408f]/40 shadow-[0_16px_40px_-24px_rgba(6,13,31,0.2)]'
      }`}
    >
      <div>
        {/* Media Frame */}
        {service.image && (
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.35rem] bg-[#060d1f]">
            <img
              src={service.image}
              alt={service.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050a18]/75 via-transparent to-transparent" />

            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
              {service.category ? (
                <span className="rounded-full border border-white/15 bg-[#060d1f]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#b6f27e] backdrop-blur-md">
                  {service.category}
                </span>
              ) : (
                <span />
              )}

              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition-colors group-hover:bg-[#7ac143] group-hover:text-[#060d1f]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </div>
        )}

        {/* Copy */}
        <div className="px-2 pt-4 pb-2">
          {!service.image && service.category && (
            <span
              className={`mb-2 inline-block rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${
                isObsidian
                  ? 'border border-white/15 bg-white/[0.06] text-[#b6f27e]'
                  : 'bg-[#25408f]/10 text-[#25408f]'
              }`}
            >
              {service.category}
            </span>
          )}

          <h3
            className={`text-lg sm:text-xl font-normal tracking-tight leading-snug transition-colors ${
              isObsidian
                ? 'text-white group-hover:text-[#b6f27e]'
                : 'text-[#060d1f] group-hover:text-[#25408f]'
            }`}
          >
            {service.title}
          </h3>

          <p
            className={`mt-2 line-clamp-3 text-xs sm:text-sm leading-relaxed ${
              isObsidian ? 'text-white/70' : 'text-[#060d1f]/65'
            }`}
          >
            {service.shortDescription}
          </p>
        </div>
      </div>

      {/* Footer Meta */}
      <div
        className={`mt-3 flex items-center justify-between border-t px-2 pt-3 pb-1 text-xs ${
          isObsidian ? 'border-white/10' : 'border-[#060d1f]/10'
        }`}
      >
        <span
          className={`inline-flex items-center gap-1.5 ${
            isObsidian ? 'text-white/65' : 'text-[#060d1f]/60'
          }`}
        >
          {service.duration && (
            <>
              <Clock className="h-3.5 w-3.5 text-[#7ac143]" />
              <span>{service.duration}</span>
            </>
          )}
        </span>

        <span
          className={`inline-flex items-center gap-1 font-semibold transition-colors ${
            isObsidian
              ? 'text-[#b6f27e] group-hover:text-white'
              : 'text-[#25408f] group-hover:text-[#060d1f]'
          }`}
        >
          Explore
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}