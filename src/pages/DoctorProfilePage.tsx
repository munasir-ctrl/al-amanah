import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  Globe,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SEO } from '@/components/SEO';
import { getDoctorBySlug, doctors } from '@/data/doctors';
import { services } from '@/data/services';
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/whatsapp';
import { siteConfig } from '@/data/siteConfig';
import { NotFoundPage } from './LegalPages';

export function DoctorProfilePage() {
  const { slug } = useParams();
  const doctor = getDoctorBySlug(slug || '');

  if (!doctor) return <NotFoundPage />;

  const relatedServices = services.filter((s) =>
    doctor.expertise.some((e) =>
      s.title.toLowerCase().includes(e.toLowerCase().split(' ')[0])
    )
  );
  const relatedDoctors = doctors.filter((d) => d.slug !== doctor.slug).slice(0, 3);
  const qual = doctor.qualification || doctor.qualifications;
  const hasRealExperience =
    doctor.experience && !doctor.experience.trim().startsWith('X+');

  const physicianSchema = {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: doctor.name,
    medicalSpecialty: doctor.title,
    worksFor: {
      '@type': 'MedicalClinic',
      name: siteConfig.legalName,
    },
  };

  return (
    <>
      <SEO
        title={`${doctor.name} — ${doctor.title} in Sharjah`}
        description={`${doctor.name} is a ${doctor.title} at Al Amanah Medical Center in Sharjah. ${doctor.overview.slice(0, 150)}`}
        canonical={`/doctors/${doctor.slug}`}
        structuredData={physicianSchema}
      />

      {/* 1. Obsidian Atelier Hero */}
      <section className="atelier-hero-bg relative pt-24 pb-12 sm:pt-32 sm:pb-20 text-white overflow-x-clip">
        <div className="atelier-grid-line pointer-events-none absolute inset-0" />

        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 relative z-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-white/50 mb-7 sm:mb-10 overflow-x-auto no-scrollbar whitespace-nowrap">
            <Link to="/" className="hover:text-[#b6f27e] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-white/30" />
            <Link to="/doctors" className="hover:text-[#b6f27e] transition-colors">
              Doctors
            </Link>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-white/30" />
            <span className="text-[#b6f27e]">{doctor.name}</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Portrait Monolith */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative aspect-[4/5] max-w-[440px] mx-auto lg:max-w-none overflow-hidden rounded-[1.75rem] sm:rounded-[2rem] bg-[#0d1b3e] border border-white/15 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)]">
                {doctor.image ? (
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-7xl font-light text-[#b6f27e]">
                    {doctor.name.replace('Dr. ', '').charAt(0)}
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050a18]/85 via-transparent to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#060d1f]/75 backdrop-blur-md px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#b6f27e] border border-white/10">
                    <Sparkles className="w-3 h-3" />
                    {doctor.category}
                  </span>
                </div>

                {qual && (
                  <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 text-xs text-white/85">
                    <Award className="w-4 h-4 text-[#b6f27e] shrink-0" />
                    <span className="truncate font-medium">{qual}</span>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Bio & Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="flex items-center gap-2.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] text-[#b6f27e] mb-4">
                <span className="h-px w-6 sm:w-8 bg-[#7ac143]" />
                {doctor.title}
              </div>

              <h1 className="text-[2.35rem] sm:text-5xl lg:text-[4.25rem] font-normal tracking-[-0.04em] leading-[1.02] text-white">
                {doctor.name}
              </h1>

              <p className="mt-5 text-sm sm:text-base lg:text-lg text-white/75 leading-relaxed max-w-2xl">
                {doctor.overview}
              </p>

              {/* Quick Meta Strip */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
                {doctor.schedule && (
                  <div className="flex items-center gap-3 rounded-2xl bg-white/[0.05] border border-white/10 px-4 py-3 backdrop-blur-sm">
                    <Clock className="w-4 h-4 text-[#b6f27e] shrink-0" />
                    <span className="text-xs text-white/85 leading-snug">{doctor.schedule}</span>
                  </div>
                )}
                {doctor.languages && (
                  <div className="flex items-center gap-3 rounded-2xl bg-white/[0.05] border border-white/10 px-4 py-3 backdrop-blur-sm">
                    <Globe className="w-4 h-4 text-[#7ac143] shrink-0" />
                    <span className="text-xs text-white/85">{doctor.languages.join(' · ')}</span>
                  </div>
                )}
              </div>

              {/* Thumb-Friendly CTAs */}
              <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <Link
                  to={`/book?doctor=${doctor.slug}`}
                  className="w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#7ac143] px-7 py-3.5 text-sm font-semibold text-[#060d1f] active:scale-[0.98] hover:bg-[#b6f27e] transition-all"
                >
                  <Calendar className="w-4 h-4" />
                  Book Appointment
                </Link>

                <div className="grid grid-cols-2 sm:flex gap-3">
                  <a
                    href={buildWhatsAppUrl(whatsappMessages.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-3 text-xs sm:text-sm font-medium text-white backdrop-blur active:scale-[0.98] hover:border-[#b6f27e]/60 transition-all"
                  >
                    <MessageCircle className="w-4 h-4 text-[#b6f27e] shrink-0" />
                    WhatsApp
                  </a>
                  <a
                    href={`tel:${siteConfig.phoneRaw}`}
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-xs sm:text-sm font-medium text-white/85 active:scale-[0.98] hover:text-white transition-all"
                  >
                    <Phone className="w-4 h-4 text-[#7ac143] shrink-0" />
                    Call Desk
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Expertise & Clinical Profile */}
      <section className="bg-[#f5f4f0] py-14 sm:py-24 text-[#060d1f]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            {/* Areas of Expertise */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 rounded-[1.75rem] bg-white p-6 sm:p-10 ring-1 ring-[#060d1f]/10"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#25408f]/10 text-[#25408f]">
                  <ShieldCheck className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#25408f]">
                    Clinical Focus
                  </p>
                  <h2 className="text-xl sm:text-2xl font-normal tracking-tight text-[#060d1f]">
                    Areas of Expertise
                  </h2>
                </div>
              </div>

              <ul className="grid sm:grid-cols-2 gap-3.5">
                {doctor.expertise.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl bg-[#f5f4f0]/80 p-4 border border-[#060d1f]/6"
                  >
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#7ac143]/20 shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-[#060d1f] stroke-[2.5]" />
                    </span>
                    <span className="text-sm font-medium text-[#060d1f] leading-snug">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Credentials Stack */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="lg:col-span-5 rounded-[1.75rem] bg-[#060d1f] p-6 sm:p-10 text-white flex flex-col justify-between"
            >
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#b6f27e] mb-2">
                  Dossier
                </p>
                <h2 className="text-xl sm:text-2xl font-normal tracking-tight mb-6">
                  Clinical Profile
                </h2>

                <div className="divide-y divide-white/10">
                  {qual && (
                    <div className="py-4 first:pt-0">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">
                        Qualifications
                      </p>
                      <p className="text-sm font-medium text-white mt-1">{qual}</p>
                    </div>
                  )}

                  {hasRealExperience && (
                    <div className="py-4">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">
                        Experience
                      </p>
                      <p className="text-sm font-medium text-[#b6f27e] mt-1">
                        {doctor.experience}
                      </p>
                    </div>
                  )}

                  {doctor.languages && (
                    <div className="py-4">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">
                        Languages Spoken
                      </p>
                      <p className="text-sm font-medium text-white mt-1">
                        {doctor.languages.join(', ')}
                      </p>
                    </div>
                  )}

                  {doctor.schedule && (
                    <div className="py-4 last:pb-0">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">
                        Consultation Hours
                      </p>
                      <p className="text-sm font-medium text-white mt-1">{doctor.schedule}</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Associated Services (Editorial Index Rows) */}
      {relatedServices.length > 0 && (
        <section className="bg-white py-14 sm:py-24 text-[#060d1f] border-t border-[#060d1f]/8">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
            <div className="pb-8 border-b border-[#060d1f]/12">
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] text-[#25408f] mb-2">
                Specialized Care
              </p>
              <h2 className="text-2xl sm:text-4xl font-normal tracking-[-0.03em]">
                Associated Services
              </h2>
            </div>

            <div className="divide-y divide-[#060d1f]/10">
              {relatedServices.map((s) => (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className="group flex items-center justify-between gap-4 py-5 sm:py-6 hover:bg-[#f5f4f0]/60 px-2 sm:px-4 transition-colors"
                >
                  <div>
                    <h3 className="text-lg sm:text-xl font-normal text-[#060d1f] group-hover:text-[#25408f] transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#060d1f]/60 mt-0.5 line-clamp-1">
                      {s.shortDescription}
                    </p>
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#060d1f]/15 group-hover:bg-[#060d1f] group-hover:text-[#b6f27e] transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Other Specialists (Swipeable on Mobile) */}
      {relatedDoctors.length > 0 && (
        <section className="bg-[#060d1f] py-16 sm:py-24 text-white overflow-x-clip">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
            <div className="flex items-end justify-between gap-4 mb-8 sm:mb-12">
              <div>
                <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] text-[#b6f27e] mb-2">
                  Medical Board
                </p>
                <h2 className="text-2xl sm:text-4xl font-normal tracking-[-0.03em]">
                  Other Specialists
                </h2>
              </div>
              <Link
                to="/doctors"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-white/75 hover:text-[#b6f27e]"
              >
                All Doctors <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="-mx-4 px-4 sm:mx-0 sm:px-0 flex md:grid md:grid-cols-3 gap-4 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
              {relatedDoctors.map((doc) => (
                <Link
                  key={doc.slug}
                  to={`/doctors/${doc.slug}`}
                  className="snap-start shrink-0 w-[76vw] sm:w-[46vw] md:w-auto group relative aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-[#0d1b3e] border border-white/10"
                >
                  <img
                    src={doc.image}
                    alt={doc.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050a18] via-[#050a18]/20 to-transparent" />
                  <div className="absolute top-3.5 left-3.5">
                    <span className="rounded-full bg-[#060d1f]/75 backdrop-blur px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#b6f27e] border border-white/10">
                      {doc.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-lg font-normal text-white">{doc.name}</h3>
                    <p className="text-xs text-white/65 line-clamp-1">{doc.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Closing CTA (extra bottom clearance on mobile for sticky bar) */}
      <section className="bg-[#f5f4f0] pt-14 pb-28 sm:py-20 text-[#060d1f]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
          <div className="atelier-hero-bg rounded-[1.75rem] sm:rounded-[2.25rem] px-6 py-10 sm:px-14 sm:py-14 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-white/10">
            <div>
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b6f27e] mb-2">
                Direct Consultation
              </p>
              <h2 className="text-2xl sm:text-4xl font-normal tracking-[-0.03em]">
                Book with {doctor.name}
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                to={`/book?doctor=${doctor.slug}`}
                className="min-h-[52px] inline-flex items-center justify-center gap-2 rounded-full bg-[#7ac143] px-7 py-3.5 text-sm font-semibold text-[#060d1f] active:scale-[0.98] hover:bg-[#b6f27e] transition-all"
              >
                <Calendar className="w-4 h-4" />
                Book Appointment
              </Link>
              <a
                href={buildWhatsAppUrl(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[52px] inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-medium text-white active:scale-[0.98] hover:bg-white/10 transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#b6f27e]" />
                WhatsApp Chat
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile-Only Sticky Bottom Thumb Action Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#060d1f]/90 backdrop-blur-xl border-t border-white/10 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={`tel:${siteConfig.phoneRaw}`}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] text-xs font-medium text-white active:scale-95"
          >
            <Phone className="w-3.5 h-3.5 text-[#b6f27e]" />
            Call
          </a>
          <a
            href={buildWhatsAppUrl(whatsappMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full border border-[#7ac143]/40 bg-[#7ac143]/15 text-xs font-medium text-[#b6f27e] active:scale-95"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp
          </a>
          <Link
            to={`/book?doctor=${doctor.slug}`}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full bg-[#7ac143] text-xs font-semibold text-[#060d1f] active:scale-95"
          >
            <Calendar className="w-3.5 h-3.5" />
            Book
          </Link>
        </div>
      </div>
    </>
  );
}