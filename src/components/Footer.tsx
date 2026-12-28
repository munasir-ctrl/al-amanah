import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Clock,
  Facebook,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { siteConfig, navLinks } from '@/data/siteConfig';
import { whatsappMessages } from '@/lib/whatsapp';
import { services } from '@/data/services';

const WHATSAPP_NUMBER = '971541442899';
const WHATSAPP_DISPLAY = '+971 54 144 2899';

function getWhatsAppHref(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function Footer() {
  const whatsappHref = getWhatsAppHref(whatsappMessages.general);

  return (
    <footer className="atelier-hero-bg relative border-t border-white/10 text-white overflow-x-clip">
      <div className="atelier-grid-line pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8 pt-14 pb-28 md:pb-12">
        {/* Top Atelier Strip */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-10">
          <div>
            <p className="mb-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#b6f27e]">
              Al Mubarak Center &bull; Sharjah
            </p>
            <h2 className="text-2xl sm:text-4xl font-normal tracking-[-0.03em] text-white">
              Precision care, anchored in trust.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/book"
              className="min-h-[44px] inline-flex items-center gap-2 rounded-full bg-[#7ac143] px-6 py-2.5 text-xs font-semibold text-[#060d1f] hover:bg-[#b6f27e] active:scale-[0.98] transition-all"
            >
              Book Appointment
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp Desk (${WHATSAPP_DISPLAY})`}
              className="min-h-[44px] inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-2.5 text-xs font-medium text-white hover:border-[#b6f27e]/60 active:scale-[0.98] transition-all"
            >
              <MessageCircle className="h-4 w-4 text-[#b6f27e]" />
              WhatsApp Desk
            </a>
          </div>
        </div>

        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-9 py-12">
          {/* Brand & Social */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="inline-flex items-center rounded-2xl bg-[#f5f4f0] px-4 py-2.5 ring-1 ring-white/15"
            >
              <img
                src="/logo.png"
                alt={siteConfig.name || 'Al Amanah Medical Center'}
                className="h-8 w-auto object-contain"
              />
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-white/70">
              Trusted healthcare in Sharjah since {siteConfig.established}. Multi-specialty
              medical, dental, and holistic care with a patient-first approach.
            </p>

            <div className="flex items-center gap-2 pt-1">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white/80 hover:border-[#b6f27e]/60 hover:text-[#b6f27e] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white/80 hover:border-[#b6f27e]/60 hover:text-[#b6f27e] transition-colors"
                aria-label="Call Clinic"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#7ac143]/40 bg-[#7ac143]/15 text-[#b6f27e] hover:bg-[#7ac143] hover:text-[#060d1f] transition-colors"
                aria-label={`WhatsApp (${WHATSAPP_DISPLAY})`}
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b6f27e]">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/75 hover:text-white transition-colors"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#7ac143]/70 group-hover:bg-[#b6f27e]" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b6f27e]">
              Specialties
            </h3>
            <ul className="space-y-2.5">
              {services.slice(0, 7).map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="group inline-flex items-center gap-2 text-sm text-white/75 hover:text-[#b6f27e] transition-colors"
                  >
                    <span>{s.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b6f27e]">
              Visit &amp; Hours
            </h3>
            <ul className="space-y-3.5 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#b6f27e]" />
                <span className="leading-snug">{siteConfig.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#7ac143]" />
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="hover:text-[#b6f27e] transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#7ac143]" />
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#b6f27e] transition-colors"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#7ac143]" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all hover:text-[#b6f27e] transition-colors"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 border-t border-white/10 pt-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#b6f27e]" />
                <div className="w-full space-y-1 text-xs text-white/75">
                  {siteConfig.hours.map((h) => (
                    <div key={h.day} className="flex items-center justify-between gap-3">
                      <span className="text-white/55">{h.day}</span>
                      <span className="font-medium text-white/90">{h.time}</span>
                    </div>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/60">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.legalName || 'Al Amanah Medical Center'}.
            All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-[#b6f27e] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#b6f27e] transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/medical-disclaimer" className="hover:text-[#b6f27e] transition-colors">
              Medical Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}