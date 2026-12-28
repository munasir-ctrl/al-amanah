import { useState } from 'react';
import { ArrowUpRight, MessageCircle, Phone, Smile, Stethoscope } from 'lucide-react';
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/whatsapp';
import { siteConfig } from '@/data/siteConfig';

interface WhatsAppBookingToggleProps {
  variant?: 'gallery' | 'obsidian';
}

const DENTAL_PHONE_DISPLAY = '056 467 1652';
const DENTAL_PHONE_RAW = '971564671652';

export function WhatsAppBookingToggle({ variant = 'gallery' }: WhatsAppBookingToggleProps) {
  const [department, setDepartment] = useState<'general' | 'dental'>('general');
  const isObsidian = variant === 'obsidian';

  const isDental = department === 'dental';
  const currentNumber = isDental ? DENTAL_PHONE_DISPLAY : siteConfig.phone;
  const telHref = isDental ? `tel:${DENTAL_PHONE_RAW}` : `tel:${siteConfig.phoneRaw}`;

  const whatsappUrl = buildWhatsAppUrl(
    department,
    isDental ? whatsappMessages.dental : whatsappMessages.general
  );

  return (
    <div
      className={`mx-auto w-full max-w-md rounded-[1.75rem] p-5 sm:p-6 transition-all ${
        isObsidian
          ? 'border border-white/12 bg-[#0d1b3e]/95 text-white shadow-[0_20px_48px_-24px_rgba(0,0,0,0.75)]'
          : 'bg-white text-[#060d1f] ring-1 ring-[#060d1f]/10 shadow-[0_16px_40px_-24px_rgba(6,13,31,0.2)]'
      }`}
    >
      {/* Eyebrow & Heading */}
      <div className="text-center mb-5">
        <p
          className={`text-[10px] font-semibold uppercase tracking-[0.22em] mb-1.5 ${
            isObsidian ? 'text-[#b6f27e]' : 'text-[#25408f]'
          }`}
        >
          Instant Desk
        </p>
        <h3 className="text-lg sm:text-xl font-normal tracking-tight">
          Quick WhatsApp Booking
        </h3>
        <p
          className={`mt-1 text-xs ${
            isObsidian ? 'text-white/65' : 'text-[#060d1f]/65'
          }`}
        >
          Select a department to message our Sharjah reception directly.
        </p>
      </div>

      {/* Department Toggle */}
      <div
        role="tablist"
        aria-label="Select department"
        className={`grid grid-cols-2 gap-1.5 rounded-full p-1.5 mb-5 ${
          isObsidian
            ? 'bg-[#060d1f] ring-1 ring-white/10'
            : 'bg-[#f5f4f0] ring-1 ring-[#060d1f]/8'
        }`}
      >
        <button
          type="button"
          role="tab"
          aria-selected={!isDental}
          onClick={() => setDepartment('general')}
          className={`min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-all active:scale-[0.98] ${
            !isDental
              ? 'bg-[#7ac143] text-[#060d1f] shadow-[0_6px_18px_-6px_rgba(122,193,67,0.75)]'
              : isObsidian
                ? 'text-white/70 hover:text-white'
                : 'text-[#060d1f]/65 hover:text-[#060d1f]'
          }`}
        >
          <Stethoscope className="h-3.5 w-3.5 shrink-0" />
          <span>General &amp; Medical</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={isDental}
          onClick={() => setDepartment('dental')}
          className={`min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-all active:scale-[0.98] ${
            isDental
              ? 'bg-[#7ac143] text-[#060d1f] shadow-[0_6px_18px_-6px_rgba(122,193,67,0.75)]'
              : isObsidian
                ? 'text-white/70 hover:text-white'
                : 'text-[#060d1f]/65 hover:text-[#060d1f]'
          }`}
        >
          <Smile className="h-3.5 w-3.5 shrink-0" />
          <span>Dental Care</span>
        </button>
      </div>

      {/* Primary WhatsApp CTA */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#7ac143] px-5 py-3 text-xs sm:text-sm font-semibold text-[#060d1f] shadow-[0_12px_28px_-12px_rgba(122,193,67,0.75)] hover:bg-[#b6f27e] active:scale-[0.98] transition-all"
      >
        <MessageCircle className="h-4 w-4 shrink-0" />
        <span className="truncate">
          Chat {isDental ? 'Dental' : 'Medical'} &middot; {currentNumber}
        </span>
        <ArrowUpRight className="h-4 w-4 shrink-0" />
      </a>

      {/* Direct Call References */}
      <div
        className={`mt-4 grid grid-cols-2 gap-2 border-t pt-4 text-xs ${
          isObsidian ? 'border-white/10' : 'border-[#060d1f]/10'
        }`}
      >
        <a
          href={`tel:${siteConfig.phoneRaw}`}
          className={`min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-full px-3 transition-colors ${
            isObsidian
              ? 'border border-white/12 bg-white/[0.04] text-white/80 hover:border-[#b6f27e]/50 hover:text-white'
              : 'border border-[#060d1f]/12 bg-[#f5f4f0] text-[#060d1f]/80 hover:border-[#25408f]/40'
          }`}
        >
          <Phone className="h-3.5 w-3.5 text-[#7ac143] shrink-0" />
          <span className="truncate">{siteConfig.phone}</span>
        </a>

        <a
          href={telHref}
          className={`min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-full px-3 transition-colors ${
            isObsidian
              ? 'border border-white/12 bg-white/[0.04] text-white/80 hover:border-[#b6f27e]/50 hover:text-white'
              : 'border border-[#060d1f]/12 bg-[#f5f4f0] text-[#060d1f]/80 hover:border-[#25408f]/40'
          }`}
        >
          <Smile className="h-3.5 w-3.5 text-[#25408f] shrink-0" />
          <span className="truncate">{DENTAL_PHONE_DISPLAY}</span>
        </a>
      </div>
    </div>
  );
}