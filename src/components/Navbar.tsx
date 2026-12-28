import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Calendar, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '@/data/siteConfig';
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/whatsapp';

const links = [
  { label: 'Services', to: '/services' },
  { label: 'Doctors', to: '/doctors' },
  { label: 'Specialties', to: '/specialties' },
  { label: 'Insurance', to: '/insurance' },
  { label: 'Health Guide', to: '/health-guide' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-2.5 px-3 sm:px-6'
          : 'py-4 px-3 sm:px-6 pt-[calc(1rem+env(safe-area-inset-top))] sm:pt-4'
      }`}
    >
      <div
        className={`mx-auto max-w-[1380px] flex items-center justify-between gap-3 rounded-full transition-all duration-500 ${
          scrolled
            ? 'bg-[#060d1f]/90 backdrop-blur-2xl px-3.5 sm:px-5 py-2 shadow-[0_16px_44px_-16px_rgba(0,0,0,0.75)] ring-1 ring-white/15'
            : 'bg-[#060d1f]/75 backdrop-blur-xl px-3.5 sm:px-5 py-2.5 ring-1 ring-white/10'
        }`}
      >
        {/* Logo Pill (preserves cobalt/lime mark contrast) */}
        <Link
          to="/"
          className="inline-flex items-center shrink-0 rounded-full bg-[#f5f4f0] px-3 py-1.5 ring-1 ring-white/15"
        >
          <img
            src="/logo.png"
            alt={siteConfig.name || 'Al Amanah Medical Center'}
            className="h-7 sm:h-8 w-auto object-contain"
          />
        </Link>

        {/* Desktop Pill Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-0.5 rounded-full bg-white/[0.06] p-1 ring-1 ring-white/10"
        >
          {links.map((item) => {
            const active =
              pathname === item.to ||
              (item.to !== '/' && pathname.startsWith(item.to));
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative px-4 py-1.5 text-[13px] font-medium rounded-full transition-colors whitespace-nowrap ${
                  active
                    ? 'text-[#060d1f]'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="navPill"
                    transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#7ac143] shadow-[0_6px_18px_-6px_rgba(122,193,67,0.7)]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-[#060d1f]" />}
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={buildWhatsAppUrl(whatsappMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="hidden xl:inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#7ac143]/40 bg-[#7ac143]/15 px-3.5 text-xs font-semibold text-[#b6f27e] hover:bg-[#7ac143] hover:text-[#060d1f] transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp
          </a>

          <Link
            to="/book"
            className="hidden sm:inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#7ac143] px-5 py-2 text-[13px] font-semibold text-[#060d1f] shadow-[0_10px_24px_-10px_rgba(122,193,67,0.65)] hover:bg-[#b6f27e] active:scale-[0.98] transition-all"
          >
            <Calendar className="w-3.5 h-3.5" />
            Book Visit
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white hover:border-[#b6f27e]/60 active:scale-95 transition-all"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Floating Atelier Sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden mt-2.5 mx-auto max-w-md rounded-[1.75rem] bg-[#060d1f]/95 backdrop-blur-2xl p-4 text-white shadow-[0_24px_60px_-18px_rgba(0,0,0,0.85)] ring-1 ring-white/15"
          >
            <div className="flex flex-col gap-1">
              {links.map((item) => {
                const active =
                  pathname === item.to ||
                  (item.to !== '/' && pathname.startsWith(item.to));
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#7ac143]/15 text-[#b6f27e] ring-1 ring-[#7ac143]/35'
                        : 'text-white/80 hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-60" />
                  </Link>
                );
              })}

              <Link
                to="/book"
                className="mt-2 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#7ac143] px-5 py-3 text-sm font-semibold text-[#060d1f] active:scale-[0.98]"
              >
                <Calendar className="w-4 h-4" />
                Book Appointment
              </Link>

              <div className="mt-1.5 grid grid-cols-2 gap-2">
                <a
                  href={buildWhatsAppUrl(whatsappMessages.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-full border border-[#7ac143]/40 bg-[#7ac143]/15 text-xs font-semibold text-[#b6f27e]"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] text-xs font-medium text-white"
                >
                  <Phone className="w-3.5 h-3.5 text-[#7ac143]" />
                  Call
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}