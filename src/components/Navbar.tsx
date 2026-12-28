import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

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
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3 px-4' : 'py-5 px-4 sm:px-6'
      }`}
    >
      <div
        className={`mx-auto max-w-7xl flex items-center justify-between transition-all duration-500 ${
          scrolled
            ? 'rounded-full bg-[#faf8f4]/85 backdrop-blur-2xl px-5 py-2.5 shadow-[0_12px_40px_-14px_rgba(11,23,54,0.18)] ring-1 ring-[#25408f]/10'
            : 'rounded-full bg-white/60 backdrop-blur-md px-4 py-2 ring-1 ring-white/80'
        }`}
      >
        <Link to="/" className="flex items-center shrink-0">
          <img
            src="/logo.png"
            alt="Al Amanah Medical Center"
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-1 rounded-full bg-[#0b1736]/[0.04] p-1 ring-1 ring-[#0b1736]/[0.06]">
          {links.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative px-4 py-1.5 text-[13px] font-medium rounded-full transition-colors whitespace-nowrap ${
                  active ? 'text-[#0b1736]' : 'text-slate-600 hover:text-[#25408f]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="navPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-white shadow-sm ring-1 ring-[#7ac143]/35"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-[#7ac143]" />}
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/book"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0b1736] via-[#25408f] to-[#0f5c5c] px-5 py-2.5 text-[13px] font-medium text-white shadow-[0_10px_24px_-10px_rgba(37,64,143,0.6)] hover:brightness-110 transition-all"
          >
            Book Visit
            <ArrowUpRight className="w-3.5 h-3.5 text-[#9be063]" />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0b1736] ring-1 ring-[#25408f]/15"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden mt-3 mx-auto max-w-md rounded-3xl bg-[#faf8f4]/95 backdrop-blur-2xl p-4 shadow-2xl ring-1 ring-[#25408f]/15"
          >
            <div className="flex flex-col gap-1">
              {links.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-[#0b1736] hover:bg-[#7ac143]/15"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/book"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#0b1736] to-[#25408f] px-5 py-3.5 text-sm font-medium text-white"
              >
                Book Appointment
                <ArrowUpRight className="w-4 h-4 text-[#9be063]" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}