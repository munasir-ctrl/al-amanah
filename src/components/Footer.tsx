import { Link } from 'react-router-dom';
import { Phone, MessageCircle, MapPin, Mail, Clock, Facebook, ChevronRight } from 'lucide-react';
import { siteConfig, navLinks } from '@/data/siteConfig';
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/whatsapp';
import { services } from '@/data/services';

export function Footer() {
  return (
    <footer className="bg-brand-blue text-white border-t-4 border-brand-green">
      <div className="container-app py-12 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="inline-block mb-3 bg-white px-3 py-2 rounded-lg">
              <img
                src="/logo.png"
                alt={siteConfig.name || 'Al Amanah Medical Center'}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-white/85 leading-relaxed mb-4">
              Trusted healthcare in Sharjah since {siteConfig.established}. Medical and dental care
              with a patient-first approach.
            </p>
            <div className="flex gap-2">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-brand-green flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-brand-green flex items-center justify-center transition-colors"
                aria-label="Call"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={buildWhatsAppUrl(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#25D366] flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg text-white mb-3">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-white/80 hover:text-brand-greenLight inline-flex items-center gap-1"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-brand-green" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-white mb-3">Services</h4>
            <ul className="space-y-2">
              {services.slice(0, 8).map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="text-sm text-white/80 hover:text-brand-greenLight"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-white mb-3">Contact</h4>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brand-green mt-0.5 shrink-0" />
                <span>{siteConfig.address.full}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-green shrink-0" />
                <a href={`tel:${siteConfig.phoneRaw}`} className="hover:text-brand-greenLight">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-green shrink-0" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-brand-greenLight break-all">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-brand-green mt-0.5 shrink-0" />
                <div>
                  {siteConfig.hours.map((h) => (
                    <div key={h.day}>
                      {h.day}: {h.time}
                    </div>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-5 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/75">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName || 'Al Amanah Medical Center'}. All
            rights reserved.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white">
              Terms & Conditions
            </Link>
            <Link to="/medical-disclaimer" className="hover:text-white">
              Medical Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}