import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, Clock, Globe } from 'lucide-react';
import type { Doctor } from '@/data/doctors';

interface DoctorCardProps {
  doctor: Doctor;
  variant?: 'gallery' | 'obsidian';
}

export function DoctorCard({ doctor, variant = 'gallery' }: DoctorCardProps) {
  const isObsidian = variant === 'obsidian';
  const hasExperience =
    doctor.experience && !doctor.experience.trim().startsWith('X+');

  return (
    <article
      className={`group relative flex h-full flex-col justify-between rounded-[1.75rem] p-3 transition-all duration-300 ${
        isObsidian
          ? 'border border-white/10 bg-[#0d1b3e]/90 text-white hover:border-[#b6f27e]/45 shadow-[0_18px_44px_-24px_rgba(0,0,0,0.65)]'
          : 'bg-white text-[#060d1f] ring-1 ring-[#060d1f]/10 hover:ring-[#25408f]/40 shadow-[0_16px_40px_-24px_rgba(6,13,31,0.2)]'
      }`}
    >
      <div>
        {/* Portrait Monolith */}
        <Link
          to={`/doctors/${doctor.slug}`}
          className="relative block aspect-[4/5] overflow-hidden rounded-[1.35rem] bg-[#060d1f]"
        >
          {doctor.image ? (
            <img
              src={doctor.image}
              alt={doctor.name}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0b1736] via-[#25408f] to-[#0f5c5c] text-6xl font-light text-[#b6f27e]">
              {doctor.name.replace('Dr. ', '').charAt(0)}
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050a18]/90 via-[#050a18]/20 to-transparent" />

          {/* Top Pills */}
          <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2">
            <span className="rounded-full border border-white/15 bg-[#060d1f]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#b6f27e] backdrop-blur-md">
              {doctor.category}
            </span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition-colors group-hover:bg-[#7ac143] group-hover:text-[#060d1f]">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>

          {/* Bottom Portrait Meta */}
          <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 text-white">
            {(doctor.qualifications || doctor.qualification) && (
              <p className="truncate text-[11px] font-medium text-[#b6f27e]">
                {doctor.qualifications || doctor.qualification}
              </p>
            )}
            <h3 className="text-lg sm:text-xl font-normal tracking-tight leading-snug">
              {doctor.name}
            </h3>
          </div>
        </Link>

        {/* Details */}
        <div className="px-2 pt-4 pb-2">
          <p
            className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${
              isObsidian ? 'text-[#b6f27e]/90' : 'text-[#25408f]'
            }`}
          >
            {doctor.title}
          </p>

          {doctor.bio && (
            <p
              className={`mt-1.5 line-clamp-2 text-xs leading-relaxed ${
                isObsidian ? 'text-white/70' : 'text-[#060d1f]/65'
              }`}
            >
              {doctor.bio}
            </p>
          )}

          {/* Compact Meta Rows */}
          <div
            className={`mt-3.5 space-y-1.5 border-t pt-3 text-[11px] ${
              isObsidian
                ? 'border-white/10 text-white/75'
                : 'border-[#060d1f]/10 text-[#060d1f]/75'
            }`}
          >
            {hasExperience && (
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] uppercase tracking-[0.14em] opacity-65">
                  Experience
                </span>
                <span className="font-medium">{doctor.experience}</span>
              </div>
            )}

            {doctor.languages?.length > 0 && (
              <div className="flex items-center gap-2">
                <Globe className="h-3.5 w-3.5 shrink-0 text-[#7ac143]" />
                <span className="truncate">{doctor.languages.join(' · ')}</span>
              </div>
            )}

            {doctor.schedule && (
              <div className="flex items-center gap-2">
                <Clock
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isObsidian ? 'text-[#b6f27e]' : 'text-[#25408f]'
                  }`}
                />
                <span className="truncate">{doctor.schedule}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Thumb-Zone Actions */}
      <div className="mt-3 flex items-center gap-2 px-2 pb-1">
        <Link
          to={`/book?doctor=${doctor.slug}`}
          className={`flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full text-xs font-semibold transition-all active:scale-[0.98] ${
            isObsidian
              ? 'bg-[#7ac143] text-[#060d1f] hover:bg-[#b6f27e]'
              : 'bg-[#060d1f] text-white hover:bg-[#25408f]'
          }`}
        >
          <Calendar className="h-3.5 w-3.5" />
          Book Visit
        </Link>

        <Link
          to={`/doctors/${doctor.slug}`}
          className={`min-h-[44px] px-4 inline-flex items-center justify-center rounded-full text-xs font-semibold transition-colors ${
            isObsidian
              ? 'border border-white/15 bg-white/[0.04] text-white hover:border-[#b6f27e]/60'
              : 'border border-[#060d1f]/15 text-[#060d1f] hover:border-[#25408f] hover:text-[#25408f]'
          }`}
        >
          Profile
        </Link>
      </div>
    </article>
  );
}