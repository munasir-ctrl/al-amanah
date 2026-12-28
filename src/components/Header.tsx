import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Calendar, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { navLinks, siteConfig } from '@/data/siteConfig';
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/whatsapp';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#060d1f]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_14px_40px_-22px_rgba(0,0,0,0.75)]'
            : 'bg-[#060d1f]/70 backdrop-blur-md border-b border-white/[0.06]'
        }`}
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Logo Pill (preserves cobalt/lime mark contrast over obsidian) */}
          <Link
            to="/"
            className="inline-flex items-center shrink-0 rounded-xl bg-[#f5f4f0] px-3 py-1.5 ring-1 ring-white/15 focus:outline-none"
          >
            <img
              src="/logo.png"
              alt={siteConfig.name || 'Al Amanah Medical Center'}
              className="h-7 sm:h-8 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const active =
                location.pathname === link.path ||
                (link.path !== '/' && location.pathname.startsWith(link.path));
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-3.5 py-2 rounded-full text-xs font-medium tracking-wide transition-colors ${
                    active
                      ? 'bg-white/12 text-[#b6f27e] ring-1 ring-[#b6f27e]/30'
                      : 'text-white/75 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="min-h-[40px] inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 text-xs font-medium text-white/85 hover:border-[#b6f27e]/50 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#7ac143]" />
              <span>{siteConfig.phone}</span>
            </a>

            <a
              href={buildWhatsAppUrl(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="min-h-[40px] inline-flex items-center gap-1.5 rounded-full border border-[#7ac143]/40 bg-[#7ac143]/15 px-3.5 text-xs font-semibold text-[#b6f27e] hover:bg-[#7ac143] hover:text-[#060d1f] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            <Link
              to="/book"
              className="min-h-[40px] inline-flex items-center gap-1.5 rounded-full bg-[#7ac143] px-4 text-xs font-semibold text-[#060d1f] hover:bg-[#b6f27e] active:scale-[0.98] transition-all"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Now</span>
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white hover:border-[#b6f27e]/60 active:scale-95 transition-all"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Atelier Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="fixed inset-0 bg-[#040814]/75 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 w-[86%] max-w-sm bg-[#060d1f] text-white border-l border-white/10 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-5 h-16 border-b border-white/10">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center rounded-xl bg-[#f5f4f0] px-3 py-1.5"
              >
                <img
                  src="/logo.png"
                  alt={siteConfig.name || 'Al Amanah Medical Center'}
                  className="h-7 w-auto object-contain"
                />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="min-h-[42px] min-w-[42px] inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white/85 hover:text-white"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-5 space-y-1">
              {navLinks.map((link) => {
                const active =
                  location.pathname === link.path ||
                  (link.path !== '/' && location.pathname.startsWith(link.path));
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center justify-between px-4 py-3.5 rounded-2xl text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#7ac143]/15 text-[#b6f27e] border border-[#7ac143]/35'
                        : 'text-white/80 hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-60" />
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-white/10 space-y-2.5 pb-[calc(1rem+env(safe-area-inset-bottom))]">
              <Link
                to="/book"
                className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#7ac143] text-sm font-semibold text-[#060d1f] active:scale-[0.98]"
              >
                <Calendar className="w-4 h-4" />
                Book Appointment
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={buildWhatsAppUrl(whatsappMessages.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full border border-[#7ac143]/40 bg-[#7ac143]/15 text-xs font-semibold text-[#b6f27e]"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] text-xs font-medium text-white"
                >
                  <Phone className="w-3.5 h-3.5 text-[#7ac143]" />
                  Call
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}