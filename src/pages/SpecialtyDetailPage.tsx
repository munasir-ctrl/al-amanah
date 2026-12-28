import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Calendar,
  MessageCircle,
  Check,
  ArrowRight,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { SEO } from '@/components/SEO';
import { getSpecialtyBySlug, specialtyPages } from '@/data/specialties';
import { services } from '@/data/services';
import { ServiceCard } from '@/components/ServiceCard';
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/whatsapp';
import { NotFoundPage } from './LegalPages';

export function SpecialtyDetailPage() {
  const { slug } = useParams();
  const specialty = getSpecialtyBySlug(slug || '');

  if (!specialty) return <NotFoundPage />;

  const relatedServices = services.filter((s) => specialty.services.includes(s.slug));
  const otherSpecialties = specialtyPages.filter((s) => s.slug !== specialty.slug).slice(0, 4);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.alamanahmedicalcenter.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Specialties',
        item: 'https://www.alamanahmedicalcenter.com/specialties',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: specialty.h1,
        item: `https://www.alamanahmedicalcenter.com/specialties/${specialty.slug}`,
      },
    ],
  };

  const content = specialty.content.split('\n\n').map((block, i) => {
    if (block.startsWith('## ')) {
      return (
        <h2
          key={i}
          className="text-2xl sm:text-3xl font-semibold text-brand-blue mt-9 mb-4 tracking-tight"
        >
          {block.replace('## ', '')}
        </h2>
      );
    }
    if (block.startsWith('- ')) {
      const items = block
        .split('\n')
        .filter((l) => l.startsWith('- '))
        .map((l) => l.replace('- ', ''));
      return (
        <ul key={i} className="space-y-3 my-5">
          {items.map((item, j) => (
            <li
              key={j}
              className="flex items-start gap-3 text-sm sm:text-base text-slate-600 leading-relaxed"
            >
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-brand-greenLight border border-brand-green/35 shrink-0 mt-0.5">
                <Check className="w-3.5 h-3.5 text-brand-greenDark stroke-[3]" />
              </div>
              <span>{item.replace(/\*\*/g, '')}</span>
            </li>
          ))}
        </ul>
      );
    }
    return (
      <p key={i} className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
        {block.replace(/\*\*/g, '')}
      </p>
    );
  });

  return (
    <>
      <SEO
        title={specialty.title}
        description={specialty.metaDescription}
        canonical={`/specialties/${specialty.slug}`}
        structuredData={breadcrumbSchema}
      />

      {/* Breadcrumb */}
      <div className="bg-brand-blueLight/60 border-b border-slate-200/70">
        <div className="container-app py-3">
          <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link to="/" className="hover:text-brand-blue transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link to="/specialties" className="hover:text-brand-blue transition-colors">
              Specialties
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-brand-blue">{specialty.h1}</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-blueLight/75 via-white to-white py-14 md:py-20 border-b border-slate-100">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-brand-green/15 blur-3xl animate-pulse-soft" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand-blue/10 blur-3xl animate-float-slow" />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="container-app relative max-w-3xl text-center"
        >
          <span className="clinic-badge mb-4 shadow-soft">
            <Sparkles className="w-3.5 h-3.5 text-brand-greenDark" /> Specialty Overview
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-brand-blue mb-4 tracking-tight leading-tight">
            {specialty.h1}
          </h1>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed mb-7">
            {specialty.intro}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/book" className="btn btn-primary btn-sheen px-7 py-3.5">
              <Calendar className="w-4 h-4 text-brand-green" /> Book Appointment
            </Link>
            <a
              href={buildWhatsAppUrl(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp px-7 py-3.5"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
          </div>
        </motion.div>
      </section>

      {/* Content */}
      <section className="py-14 md:py-20 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="container-app max-w-3xl"
        >
          <div className="clinic-card p-7 sm:p-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-blue via-primary-500 to-brand-green" />
            <div>{content}</div>
          </div>
        </motion.div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-14 md:py-20 bg-slate-50/70 border-t border-slate-100">
          <div className="container-app">
            <div className="mb-8">
              <span className="clinic-badge mb-2.5">Clinical Offerings</span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-brand-blue">
                Related Services
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedServices.map((s) => (
                <ServiceCard key={s.slug} service={s} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other Specialties */}
      <section className="py-14 md:py-20 bg-white border-t border-slate-100">
        <div className="container-app">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand-greenDark block mb-2">
              More Departments
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-brand-blue">
              Explore Other Specialties
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherSpecialties.map((sp) => (
              <Link
                key={sp.slug}
                to={`/specialties/${sp.slug}`}
                className="clinic-card group p-6 flex flex-col justify-between"
              >
                <h3 className="font-serif text-lg font-semibold text-brand-blue group-hover:text-brand-greenDark transition-colors mb-3">
                  {sp.h1}
                </h3>
                <span className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-brand-blue group-hover:text-brand-greenDark transition-colors">
                  Learn More{' '}
                  <ArrowRight className="w-3.5 h-3.5 text-brand-green transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-16 md:py-20 bg-gradient-to-br from-navy-950 via-brand-blue to-navy-900 text-white">
        <div className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-brand-green/15 blur-3xl" />
        <div className="container-app relative text-center max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-4 py-1 text-xs font-bold uppercase tracking-[0.16em] text-brand-green mb-4">
            Priority Scheduling
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold text-white mb-3">
            Book Your Appointment
          </h2>
          <p className="text-white/80 mb-7">
            Our team is ready to help. Book online or reach out via WhatsApp.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5">
            <Link to="/book" className="btn btn-accent btn-sheen px-7 py-3.5">
              <Calendar className="w-4 h-4" /> Book Appointment
            </Link>
            <a
              href={buildWhatsAppUrl(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp px-7 py-3.5"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}