import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Calendar,
  MessageCircle,
  Check,
  Clock,
  ArrowRight,
  Phone,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import { SEO } from '@/components/SEO';
import { services } from '@/data/services';
import { doctors } from '@/data/doctors';
import { DoctorCard } from '@/components/DoctorCard';
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/whatsapp';
import { siteConfig } from '@/data/siteConfig';
import { NotFoundPage } from './LegalPages';

export function ServiceDetailPage() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  if (!service) return <NotFoundPage />;

  const relatedDoctors = doctors.filter((d) => service.relatedDoctors?.includes(d.slug));
  const relatedServices = services
    .filter((s) => s.category === service.category && s.slug !== service.slug)
    .slice(0, 3);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: service.title,
    description: service.shortDescription,
    procedureType: service.category,
  };

  return (
    <>
      <SEO
        title={`${service.title} in Sharjah`}
        description={service.shortDescription}
        canonical={`/services/${service.slug}`}
        structuredData={serviceSchema}
      />

      {/* Breadcrumb */}
      <div className="bg-brand-blueLight/60 border-b border-slate-200/70 overflow-x-auto">
        <div className="container-app py-3 whitespace-nowrap">
          <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link to="/" className="hover:text-brand-blue transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <Link to="/services" className="hover:text-brand-blue transition-colors">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-brand-blue truncate">{service.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-blueLight/75 via-white to-white py-10 sm:py-14 md:py-20 border-b border-slate-100">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-brand-green/15 blur-3xl animate-pulse-soft" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand-blue/10 blur-3xl animate-float-slow" />

        <div className="container-app relative">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Content Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="order-2 lg:order-1"
            >
              <span className="clinic-badge mb-4 shadow-soft">
                <Sparkles className="w-3.5 h-3.5 text-brand-greenDark" />
                {service.category}
              </span>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-brand-blue mb-4 leading-tight tracking-tight">
                {service.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-7">
                {service.longDescription}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 mb-7">
                <Link
                  to={`/book?service=${service.slug}`}
                  className="btn btn-primary btn-sheen justify-center w-full sm:w-auto px-7 py-3.5"
                >
                  <Calendar className="w-4 h-4 text-brand-green shrink-0" /> Book Appointment
                </Link>
                <a
                  href={buildWhatsAppUrl(whatsappMessages.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp justify-center w-full sm:w-auto px-7 py-3.5"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" /> WhatsApp
                </a>
              </div>

              {/* Price & Duration Meta */}
              <div className="flex items-center gap-8 pt-5 border-t border-slate-200/70">
                {service.price && (
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Starting Price
                    </p>
                    <p className="text-lg sm:text-xl font-bold text-brand-greenDark">
                      {service.price}
                    </p>
                  </div>
                )}
                {service.duration && (
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Duration
                    </p>
                    <p className="text-lg sm:text-xl font-bold text-brand-blue flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-brand-greenDark shrink-0" />
                      {service.duration}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Image Column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="order-1 lg:order-2"
            >
              <div className="aspect-[16/10] rounded-3xl overflow-hidden shadow-premium border border-white bg-brand-blueLight relative group">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-blue via-primary-500 to-brand-green z-10" />
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits / What's Included Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="container-app max-w-4xl">
          <div className="mb-8">
            <span className="clinic-badge mb-2.5">Care Scope</span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-brand-blue">What&apos;s Included</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {service.benefits.map((benefit, idx) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="flex items-start gap-3.5 p-4 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/70 hover:border-brand-green/50 hover:bg-white transition-all shadow-soft"
              >
                <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-brand-greenLight border border-brand-green/30 shrink-0">
                  <Check className="w-4 h-4 text-brand-greenDark stroke-[3]" />
                </div>
                <span className="text-xs sm:text-sm text-brand-blue font-semibold leading-relaxed">
                  {benefit}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="py-12 sm:py-16 md:py-20 bg-slate-50/70 border-t border-slate-100">
          <div className="container-app max-w-3xl">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand-greenDark block mb-2">
                Patient Guide
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-brand-blue">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="space-y-3.5">
              {service.faqs.map((faq) => (
                <div key={faq.question} className="clinic-card p-5 sm:p-6">
                  <h3 className="text-base sm:text-lg font-semibold text-brand-blue mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Doctors */}
      {relatedDoctors.length > 0 && (
        <section className="py-12 sm:py-16 md:py-20 bg-white border-t border-slate-100">
          <div className="container-app">
            <div className="mb-8">
              <span className="clinic-badge mb-2.5">Specialists</span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-brand-blue">Related Doctors</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedDoctors.map((doctor) => (
                <DoctorCard key={doctor.slug} doctor={doctor} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-12 sm:py-16 md:py-20 bg-slate-50/70 border-t border-slate-100">
          <div className="container-app">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand-greenDark block mb-2">
                More in {service.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-brand-blue">Related Services</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {relatedServices.map((s) => (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className="clinic-card group p-5 sm:p-6 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-brand-blue mb-1.5 group-hover:text-brand-greenDark transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mb-4 line-clamp-2">
                      {s.shortDescription}
                    </p>
                  </div>
                  <span className="flex items-center gap-1 text-xs sm:text-sm font-bold text-brand-blue group-hover:text-brand-greenDark transition-colors">
                    Learn More{' '}
                    <ArrowRight className="w-3.5 h-3.5 text-brand-green transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="relative overflow-hidden py-14 sm:py-20 bg-gradient-to-br from-navy-950 via-brand-blue to-navy-900 text-white text-center">
        <div className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-brand-green/15 blur-3xl" />
        <div className="container-app relative max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-4 py-1 text-xs font-bold uppercase tracking-[0.16em] text-brand-green mb-4">
            Priority Scheduling
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-3">Ready to Book?</h2>
          <p className="text-sm sm:text-base text-white/80 mb-8">
            Schedule your {service.title.toLowerCase()} appointment today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3.5">
            <Link
              to={`/book?service=${service.slug}`}
              className="btn btn-accent btn-sheen justify-center px-7 py-3.5"
            >
              <Calendar className="w-4 h-4 shrink-0" /> Book Appointment
            </Link>
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="btn bg-white text-brand-blue hover:bg-brand-blueLight justify-center px-7 py-3.5"
            >
              <Phone className="w-4 h-4 text-brand-greenDark shrink-0" /> Call Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}