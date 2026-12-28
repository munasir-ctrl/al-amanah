import { ArrowUpRight, Check, MessageCircle, Sparkles, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Offer } from '@/data/offers';
import { offerDisclaimer } from '@/data/offers';
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/whatsapp';

interface OfferCardProps {
  offer: Offer;
  variant?: 'gallery' | 'obsidian';
}

export function OfferCard({ offer, variant = 'gallery' }: OfferCardProps) {
  const isObsidian = variant === 'obsidian';
  const isHighlighted = Boolean(offer.popular || offer.badge === 'Free');
  const showBadge = Boolean(offer.popular || offer.badge);

  const badgeText =
    offer.badge === 'Free' ? 'Complimentary' : offer.badge === 'New' ? 'New' : 'Popular';
  const BadgeIcon = offer.badge === 'New' ? Sparkles : Star;
  const isFree = offer.price.trim().toLowerCase() === 'free';

  return (
    <article
      className={`group relative flex h-full flex-col justify-between rounded-[1.75rem] p-5 sm:p-6 transition-all duration-300 ${
        isObsidian
          ? `border bg-[#0d1b3e]/90 text-white shadow-[0_18px_44px_-24px_rgba(0,0,0,0.7)] ${
              isHighlighted
                ? 'border-[#7ac143]/60 ring-1 ring-[#7ac143]/35'
                : 'border-white/10 hover:border-[#b6f27e]/45'
            }`
          : `bg-white text-[#060d1f] shadow-[0_16px_40px_-24px_rgba(6,13,31,0.2)] ${
              isHighlighted
                ? 'ring-2 ring-[#7ac143]'
                : 'ring-1 ring-[#060d1f]/10 hover:ring-[#25408f]/40'
            }`
      }`}
    >
      <div>
        {/* Category & Status Row */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span
            className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${
              isObsidian
                ? 'border border-white/15 bg-white/[0.06] text-white/80'
                : offer.category === 'Dental'
                  ? 'bg-[#7ac143]/15 text-[#060d1f]'
                  : 'bg-[#25408f]/10 text-[#25408f]'
            }`}
          >
            {offer.category}
          </span>

          {showBadge && (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${
                offer.badge === 'Free' || offer.popular
                  ? 'bg-[#7ac143] text-[#060d1f]'
                  : 'bg-[#25408f] text-white'
              }`}
            >
              <BadgeIcon className="h-3 w-3" />
              {badgeText}
            </span>
          )}
        </div>

        {/* Title & Pricing */}
        <h3
          className={`text-lg sm:text-xl font-normal tracking-tight leading-snug transition-colors ${
            isObsidian ? 'text-white group-hover:text-[#b6f27e]' : 'text-[#060d1f] group-hover:text-[#25408f]'
          }`}
        >
          {offer.treatment}
        </h3>

        <div className="mt-3 mb-5 flex items-baseline gap-2.5 border-b pb-4 border-current/10">
          <span
            className={`text-2xl sm:text-3xl font-normal tracking-tight ${
              isFree
                ? 'text-[#7ac143]'
                : isObsidian
                  ? 'text-[#b6f27e]'
                  : 'text-[#060d1f]'
            }`}
          >
            {offer.price}
          </span>
          {offer.duration && (
            <span
              className={`text-xs ${
                isObsidian ? 'text-white/55' : 'text-[#060d1f]/55'
              }`}
            >
              &middot; {offer.duration}
            </span>
          )}
        </div>

        {/* Inclusions */}
        <ul className="space-y-2.5 mb-6">
          {offer.included.map((item) => (
            <li
              key={item}
              className={`flex items-start gap-2.5 text-xs sm:text-sm leading-snug ${
                isObsidian ? 'text-white/80' : 'text-[#060d1f]/75'
              }`}
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#7ac143]/20 text-[#7ac143]">
                <Check className="h-3 w-3 stroke-[2.75]" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Thumb-Zone Actions */}
      <div className="flex items-center gap-2 pt-2">
        <Link
          to={`/book?service=${offer.slug}`}
          className={`flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full text-xs font-semibold transition-all active:scale-[0.98] ${
            isObsidian
              ? 'bg-[#7ac143] text-[#060d1f] hover:bg-[#b6f27e]'
              : 'bg-[#060d1f] text-white hover:bg-[#25408f]'
          }`}
        >
          <span>Book Now</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>

        <a
          href={buildWhatsAppUrl(whatsappMessages.general)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp about ${offer.treatment}`}
          className={`min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border transition-colors active:scale-95 ${
            isObsidian
              ? 'border-[#7ac143]/40 bg-[#7ac143]/15 text-[#b6f27e] hover:bg-[#7ac143] hover:text-[#060d1f]'
              : 'border-[#060d1f]/15 bg-[#f5f4f0] text-[#060d1f] hover:border-[#7ac143] hover:bg-[#7ac143]/15'
          }`}
        >
          <MessageCircle className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}

export function OfferDisclaimer({ variant = 'gallery' }: { variant?: 'gallery' | 'obsidian' }) {
  return (
    <p
      className={`mt-6 text-center text-xs italic ${
        variant === 'obsidian' ? 'text-white/50' : 'text-[#060d1f]/55'
      }`}
    >
      {offerDisclaimer}
    </p>
  );
}