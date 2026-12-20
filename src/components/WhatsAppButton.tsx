import { Phone, MessageCircle, Calendar, Mail } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/whatsapp';
import { Link } from 'react-router-dom';

export function WhatsAppButton() {
  return (
    <>
      <Link
        to="/book"
        className="hidden xl:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 bg-brand-blue hover:bg-brand-blueDark text-white px-2 py-3.5 rounded-l-md shadow-premium items-center gap-1.5 transition-colors"
        style={{ writingMode: 'vertical-rl' }}
        aria-label="Send Enquiry"
      >
        <Mail className="w-3.5 h-3.5 rotate-90 text-brand-green" />
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">Enquiry</span>
      </Link>

      <a
        href={buildWhatsAppUrl(whatsappMessages.general)}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-40 bg-[#25D366] text-white p-3.5 rounded-full shadow-lg hover:bg-[#1da851] hover:scale-105 active:scale-95 transition-all flex items-center gap-2 group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 text-xs font-semibold px-0 group-hover:px-1.5">
          Chat with us
        </span>
      </a>
    </>
  );
}

export function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 flex items-center gap-2 lg:hidden shadow-[0_-4px_16px_rgba(25,43,97,0.08)]">
      <a
        href={`tel:${siteConfig.phoneRaw}`}
        className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg border border-brand-blue/20 text-brand-blue text-xs font-semibold"
      >
        <Phone className="w-3.5 h-3.5 text-brand-green" />
        <span>Call</span>
      </a>

      <a
        href={buildWhatsAppUrl(whatsappMessages.general)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#25D366] text-white text-xs font-semibold"
      >
        <MessageCircle className="w-3.5 h-3.5 fill-current" />
        <span>WhatsApp</span>
      </a>

      <Link
        to="/book"
        className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-brand-blue text-white text-xs font-semibold"
      >
        <Calendar className="w-3.5 h-3.5 text-brand-green" />
        <span>Book</span>
      </Link>
    </div>
  );
}