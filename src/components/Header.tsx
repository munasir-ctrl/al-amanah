import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { navLinks, siteConfig } from '@/data/siteConfig';
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/whatsapp';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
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
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-200 ${
          scrolled ? 'shadow-premium' : 'border-b border-slate-200/80'
        }`}
      >
        <div className="h-1 bg-gradient-to-r from-brand-green via-brand-greenDark to-brand-blue" />

        {/* Top Brand & Utility Row */}
        <div className="container-app h-[60px] sm:h-[68px] flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center shrink-0 focus:outline-none">
            <img
              src="/logo.png"
              alt={siteConfig.name || 'Al Amanah Medical Center'}
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </Link>

          <div className="hidden lg:flex items-center gap-4 text-xs font-semibold">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="flex items-center gap-1.5 text-brand-blue hover:text-brand-greenDark transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-brand-green" />
              <span>{siteConfig.phone}</span>
            </a>
            <a
              href={buildWhatsAppUrl(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp py-2 px-3.5 text-xs"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
            <Link to="/book" className="btn btn-accent py-2 px-4 text-xs">
              Book Now
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 rounded-lg text-brand-blue hover:bg-brand-blueLight transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Desktop Nav Strip */}
        <div className="hidden lg:block border-t border-slate-100 bg-slate-50/70">
          <div className="container-app h-11 flex items-center justify-between">
            <nav className="flex items-center gap-1">
              {navLinks.map((link) => {
                const active =
                  location.pathname === link.path ||
                  (link.path !== '/' && location.pathname.startsWith(link.path));
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-brand-blue text-white'
                        : 'text-slate-700 hover:text-brand-blue hover:bg-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <span className="text-[11px] font-medium text-slate-500">
              Sharjah • Est. {siteConfig.established}
            </span>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed right-0 top-0 bottom-0 w-[85%] max-w-sm bg-white shadow-2xl animate-slide-in flex flex-col">
            <div className="flex items-center justify-between px-4 h-16 border-b border-slate-100">
              <img
                src="/logo.png"
                alt={siteConfig.name || 'Al Amanah Medical Center'}
                className="h-10 w-auto object-contain"
              />
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-lg text-slate-700 hover:bg-slate-100"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto p-3 space-y-1">
              {navLinks.map((link) => {
                const active = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`block px-4 py-3 rounded-lg text-sm font-semibold ${
                      active
                        ? 'bg-brand-blueLight text-brand-blue'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-slate-100 space-y-2">
              <Link to="/book" className="btn btn-accent w-full">
                Book Appointment
              </Link>
              <a
                href={buildWhatsAppUrl(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp w-full"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
              <a href={`tel:${siteConfig.phoneRaw}`} className="btn btn-outline w-full">
                <Phone className="w-4 h-4" /> {siteConfig.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}