import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Calendar,
  MessageCircle,
  Check,
  Phone,
  Globe,
  Clock,
  Award,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { SEO } from '@/components/SEO';
import { getDoctorBySlug, doctors } from '@/data/doctors';
import { services } from '@/data/services';
import { DoctorCard } from '@/components/DoctorCard';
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

      {/* Breadcrumb */}
      <div className="bg-brand-blueLight/60 border-b border-slate-200/70">
        <div className="container-app py-3.5">
          <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-widest">
            <Link to="/" className="hover:text-brand-blue transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link to="/doctors" className="hover:text-brand-blue transition-colors">
              Doctors
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-brand-blue">{doctor.name}</span>
          </nav>
        </div>
      </div>

      {/* Profile Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-white to-slate-50/70 py-14 md:py-24 border-b border-slate-100">
        <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-brand-green/12 blur-3xl animate-pulse-soft" />
        <div className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-brand-blue/8 blur-3xl" />

        <div className="container-app relative">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Portrait Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="aspect-[4/5] rounded-3xl bg-brand-blueLight border border-white shadow-premium relative overflow-hidden flex items-center justify-center group">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-blue via-primary-500 to-brand-green z-10" />
                {doctor.image ? (
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                ) : (
                  <div className="w-40 h-40 rounded-2xl bg-white shadow-lg border border-slate-200 flex flex-col items-center justify-center text-center p-6 relative z-10">
                    <span className="text-xs uppercase tracking-widest font-bold text-brand-greenDark mb-1">
                      Specialist
                    </span>
                    <span className="text-5xl font-serif font-semibold text-brand-blue">
                      {doctor.name.replace('Dr. ', '').charAt(0)}
                    </span>
                    <div className="w-8 h-0.5 bg-brand-green mt-2" />
                  </div>
                )}
              </div>
            </motion.div>

            {/* Profile Bio & Actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="clinic-badge mb-5 shadow-soft">
                <Sparkles className="w-3.5 h-3.5 text-brand-greenDark" />
                {doctor.category}
              </div>

              <h1 className="text-4xl md:text-5xl font-semibold text-brand-blue mb-2.5 tracking-tight">
                {doctor.name}
              </h1>
              <p className="text-lg md:text-xl text-brand-greenDark font-semibold mb-6">
                {doctor.title}
              </p>

              {(doctor.qualification || doctor.qualifications) && (
                <div className="inline-flex items-center gap-3 text-sm text-brand-blue font-semibold mb-6 bg-brand-blueLight/70 py-2.5 px-4 rounded-xl border border-brand-blue/15">
                  <Award className="w-4 h-4 text-brand-greenDark shrink-0" />
                  <span>{doctor.qualification || doctor.qualifications}</span>
                </div>
              )}

              <p className="text-base text-slate-600 leading-relaxed mb-8 max-w-2xl">
                {doctor.overview}
              </p>

              <div className="flex flex-wrap gap-3.5">
                <Link
                  to={`/book?doctor=${doctor.slug}`}
                  className="btn btn-primary btn-sheen px-7 py-3.5 text-sm"
                >
                  <Calendar className="w-4 h-4 text-brand-green" /> Book Appointment
                </Link>
                <a
                  href={buildWhatsAppUrl(whatsappMessages.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp px-7 py-3.5 text-sm"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp Chat
                </a>
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="btn btn-outline px-6 py-3.5 text-sm"
                >
                  <Phone className="w-4 h-4 text-brand-greenDark" /> Call Clinic
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Structured Information & Expertise Section */}
      <section className="py-16 md:py-24 bg-slate-50/70">
        <div className="container-app max-w-5xl">
          <div className="grid md:grid-cols-2 gap-7 items-stretch">
            {/* Expertise Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="clinic-card p-8"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-10 h-10 rounded-xl bg-brand-greenLight text-brand-greenDark flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-semibold text-brand-blue">Areas of Expertise</h2>
              </div>
              <div className="w-12 h-1 rounded-full bg-gradient-to-r from-brand-blue to-brand-green mb-6" />
              <ul className="space-y-4">
                {doctor.expertise.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-brand-greenLight border border-brand-green/35 shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-brand-greenDark stroke-[3]" />
                    </div>
                    <span className="text-sm font-semibold text-brand-blue leading-snug">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Clinical Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="clinic-card p-8"
            >
              <h2 className="text-2xl font-semibold text-brand-blue mb-4">Clinical Profile</h2>
              <div className="w-12 h-1 rounded-full bg-gradient-to-r from-brand-blue to-brand-green mb-6" />

              <div className="space-y-4">
                {doctor.experience && (
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-brand-blueLight/50 border border-slate-200/70">
                    <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-brand-blue text-brand-green shrink-0 shadow-soft">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                        Professional Tenure
                      </p>
                      <p className="text-sm font-semibold text-brand-blue">{doctor.experience}</p>
                    </div>
                  </div>
                )}

                {doctor.languages && (
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-brand-blueLight/50 border border-slate-200/70">
                    <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-brand-blue text-brand-green shrink-0 shadow-soft">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                        Languages Spoken
                      </p>
                      <p className="text-sm font-semibold text-brand-blue">
                        {doctor.languages.join(', ')}
                      </p>
                    </div>
                  </div>
                )}

                {doctor.schedule && (
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-brand-blueLight/50 border border-slate-200/70">
                    <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-brand-blue text-brand-green shrink-0 shadow-soft">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                        Clinical Schedule
                      </p>
                      <p className="text-sm font-semibold text-brand-blue">{doctor.schedule}</p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-16 md:py-24 bg-white border-t border-slate-100">
          <div className="container-app">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="clinic-badge mb-3">Specialized Treatments</span>
              <h2 className="text-3xl md:text-4xl font-semibold text-brand-blue tracking-tight">
                Associated Clinical Services
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedServices.map((s) => (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className="group clinic-card p-7 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-xl font-semibold text-brand-blue mb-2 group-hover:text-brand-greenDark transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {s.shortDescription}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-brand-greenDark">
                    View Service{' '}
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Doctors */}
      {relatedDoctors.length > 0 && (
        <section className="py-16 md:py-24 bg-slate-50/70 border-t border-slate-100">
          <div className="container-app">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand-greenDark mb-2 block">
                Our Medical Board
              </span>
              <h2 className="text-3xl md:text-4xl font-semibold text-brand-blue tracking-tight">
                Other Distinguished Specialists
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedDoctors.map((d) => (
                <DoctorCard key={d.slug} doctor={d} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Direct Consultation CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-navy-950 via-brand-blue to-navy-900 text-white relative overflow-hidden">
        <div className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-brand-green/15 blur-3xl" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:18px_18px] pointer-events-none" />

        <div className="container-app text-center relative z-10 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-4 py-1 text-xs font-bold uppercase tracking-[0.16em] text-brand-green mb-5">
            Direct Consultation
          </span>
          <h2 className="text-3xl md:text-5xl font-semibold text-white mb-4 tracking-tight">
            Book an Appointment with {doctor.name}
          </h2>
          <p className="text-white/80 text-base md:text-lg mb-9 max-w-xl mx-auto leading-relaxed">
            Schedule your appointment online or coordinate directly via our dedicated WhatsApp
            support desk.
          </p>

          <div className="flex flex-wrap justify-center gap-3.5">
            <Link
              to={`/book?doctor=${doctor.slug}`}
              className="btn btn-accent btn-sheen px-7 py-3.5"
            >
              <Calendar className="w-4 h-4" /> Book Appointment
            </Link>
            <a
              href={buildWhatsAppUrl(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp px-7 py-3.5"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Chat
            </a>
          </div>
        </div>
      </section>
    </>
  );
}