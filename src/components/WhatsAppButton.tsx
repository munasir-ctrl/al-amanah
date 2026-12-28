import { Calendar, Mail, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '@/data/siteConfig';
import { whatsappMessages } from '@/lib/whatsapp';

const WHATSAPP_NUMBER = '971541442899';

function getWhatsAppHref(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function WhatsAppButton() {
  const whatsappHref = getWhatsAppHref(whatsappMessages.general);

  return (
    <>
      {/* Desktop Edge Enquiry Tab */}
      <Link
        to="/book"
        aria-label="Send Enquiry"
        style={{ writingMode: 'vertical-rl' }}
        className="hidden xl:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 items-center gap-1.5 rounded-l-2xl border border-r-0 border-white/15 bg-[#060d1f]/90 px-2.5 py-4 text-white backdrop-blur-xl shadow-[0_16px_40px_-14px_rgba(0,0,0,0.75)] hover:border-[#b6f27e]/60 hover:text-[#b6f27e] transition-all"
      >
        <Mail className="h-3.5 w-3.5 rotate-90 text-[#7ac143]" />
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em]">
          Enquiry
        </span>
      </Link>

      {/* Desktop Floating WhatsApp Capsule */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (+971 54 144 2899)"
        className="group fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full border border-[#7ac143]/50 bg-[#060d1f]/95 p-3.5 text-[#b6f27e] backdrop-blur-xl shadow-[0_18px_44px_-14px_rgba(0,0,0,0.8)] hover:bg-[#7ac143] hover:text-[#060d1f] active:scale-95 transition-all"
      >
        <MessageCircle className="h-5 w-5 shrink-0" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap px-0 text-xs font-semibold transition-all duration-300 group-hover:max-w-xs group-hover:pr-1.5">
          Chat with us
        </span>
      </a>
    </>
  );
}

export function MobileStickyBar() {
  const whatsappHref = getWhatsAppHref(whatsappMessages.general);

  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-40 lg:hidden border-t border-white/10 bg-[#060d1f]/92 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-xl shadow-[0_-12px_32px_-12px_rgba(0,0,0,0.75)]"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={`tel:${siteConfig.phoneRaw}`}
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] text-xs font-medium text-white hover:border-[#b6f27e]/50 active:scale-95 transition-all"
        >
          <Phone className="h-3.5 w-3.5 text-[#7ac143]" />
          <span>Call</span>
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp (+971 54 144 2899)"
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full border border-[#7ac143]/45 bg-[#7ac143]/15 text-xs font-semibold text-[#b6f27e] hover:bg-[#7ac143] hover:text-[#060d1f] active:scale-95 transition-all"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>WhatsApp</span>
        </a>

        <Link
          to="/book"
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full bg-[#7ac143] text-xs font-semibold text-[#060d1f] shadow-[0_8px_20px_-8px_rgba(122,193,67,0.75)] hover:bg-[#b6f27e] active:scale-95 transition-all"
        >
          <Calendar className="h-3.5 w-3.5" />
          <span>Book</span>
        </Link>
      </div>
    </div>
  );
}