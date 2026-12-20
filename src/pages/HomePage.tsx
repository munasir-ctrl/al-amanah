import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Stethoscope,
  Ear,
  HeartPulse,
  Baby,
  ClipboardCheck,
  Smile,
  Search,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Check,
  Calendar,
  MessageCircle,
  Phone,
  MapPin,
  Shield,
  Award,
  Users,
  Building2,
  Star,
  Activity,
  Droplet,
  Sparkles,
  Brush,
  AlertCircle,
} from 'lucide-react';
import { SEO } from '@/components/SEO';
import { SectionHeading } from '@/components/SectionHeading';
import { ServiceCard } from '@/components/ServiceCard';
import { DoctorCard } from '@/components/DoctorCard';
import { StatCounter } from '@/components/StatCounter';
import { helpCards, symptomSearch } from '@/data/helpCards';
import { services } from '@/data/services';
import { doctors } from '@/data/doctors';
import { insuranceProviders, insuranceDisclaimer } from '@/data/insurance';
import { articles } from '@/data/healthGuide';
import { siteConfig } from '@/data/siteConfig';
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/whatsapp';

const iconMap: Record<string, typeof Stethoscope> = {
  Stethoscope,
  Ear,
  HeartPulse,
  Baby,
  ClipboardCheck,
  Smile,
  Activity,
  Droplet,
  Sparkles,
  Brush,
};

const trustIndicators = [
  { icon: Award, label: 'Established in 2003' },
  { icon: Users, label: 'Experienced Doctors' },
  { icon: Stethoscope, label: 'Medical & Dental Care' },
  { icon: Shield, label: 'Insurance Accepted' },
];

const whyAlAmanah = [
  {
    icon: Building2,
    title: 'Established in 2003',
    description: 'Over 20 years of trusted healthcare service to the Sharjah community.',
  },
  {
    icon: Users,
    title: 'Experienced Medical Team',
    description:
      'Specialists in internal medicine, ENT, dentistry, Unani, homeopathy, and more.',
  },
  {
    icon: Stethoscope,
    title: 'Medical + Dental Services',
    description: 'Comprehensive care under one roof — from routine checkups to specialist care.',
  },
  {
    icon: MapPin,
    title: 'Central Sharjah Location',
    description: 'Conveniently located in Al Mubarak Center for easy Northern Emirates access.',
  },
  {
    icon: Shield,
    title: 'Multiple Insurance Networks',
    description: 'We work with a wide range of insurance providers for accessible care.',
  },
  {
    icon: Calendar,
    title: 'Online Appointment Requests',
    description: 'Book online in minutes or connect directly with our reception desk.',
  },
];

export function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statsVisible, setStatsVisible] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const statsRef = useRef<HTMLDivElement>(null);

  const visibleCount = 4;
  const maxCarouselIndex = Math.max(0, services.length - visibleCount);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const filteredSymptoms = searchQuery
    ? symptomSearch.filter((s) => s.label.toLowerCase().includes(searchQuery.toLowerCase()))
    : symptomSearch;

  const carouselServices = services.slice(carouselIndex, carouselIndex + visibleCount);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I book an appointment at Al Amanah Medical Center?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'You can book an appointment online through our website, via WhatsApp, or by calling us at 06 561 55 45.',
        },
      },
      {
        '@type': 'Question',
        name: 'What insurance providers do you accept?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We work with a wide range of insurance providers including Nextcare, ADNIC, AXA, Daman, NAS, MSH, and many more. Please confirm your coverage with our team.',
        },
      },
      {
        '@type': 'Question',
        name: 'Where is Al Amanah Medical Center located?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We are located at Suite #308, Al Mubarak Center, Sharjah, UAE.',
        },
      },
    ],
  };

  return (
    <>
      <SEO
        title="Best Physician & Medical Center in Sharjah"
        description="Al Amanah Medical Center in Sharjah — trusted healthcare since 2003. Internal medicine, cardiology, general practice, Unani, homeopathy, dental care. Book an appointment online today."
        structuredData={faqSchema}
      />

      {/* Editorial Hero + Split Showcase (tight, single band) */}
      <section className="bg-white py-8 sm:py-12 border-b border-slate-100">
        <div className="container-app">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-greenLight border border-brand-green/30 mb-4">
                <MapPin className="w-3.5 h-3.5 text-brand-greenDark" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-blue">
                  Sharjah, UAE • Est. 2003
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl text-brand-blue mb-4">
                Healthcare You Can Trust.{' '}
                <span className="text-brand-greenDark">Care You Can Feel.</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6 max-w-2xl">
                Al Amanah Medical Center is a multi-specialty medical and dental clinic in Sharjah
                offering internal medicine, cardiology, general practice, ENT, pediatrics,
                dentistry, Unani, and homeopathy under one roof.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 mb-6">
                <Link to="/book" className="btn btn-primary px-6 py-3">
                  <Calendar className="w-4 h-4 text-brand-green" /> Book Appointment
                </Link>
                <a
                  href={buildWhatsAppUrl(whatsappMessages.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp px-6 py-3"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp Desk
                </a>
                <Link to="/doctors" className="btn btn-outline px-5 py-3">
                  Find a Doctor <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100">
                {trustIndicators.map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-brand-greenLight text-brand-greenDark flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <span className="text-xs font-semibold text-brand-blue leading-tight">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-premium aspect-[16/11] lg:aspect-[4/3] bg-brand-blueLight">
                <img
                  src="/amanah.webp"
                  alt="Doctor consulting a patient at Al Amanah Medical Center in Sharjah"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dr. Joy-style Services Carousel (Logo Blue + Green) */}
      <section className="py-10 sm:py-14 bg-brand-blueLight/55 border-b border-slate-200/70">
        <div className="container-app">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-greenDark">
                Core Specialties
              </p>
              <h2 className="text-2xl sm:text-3xl text-brand-blue">Our Services</h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCarouselIndex((p) => Math.max(0, p - 1))}
                disabled={carouselIndex === 0}
                className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-brand-blue hover:border-brand-green disabled:opacity-35"
                aria-label="Previous services"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setCarouselIndex((p) => Math.min(maxCarouselIndex, p + 1))}
                disabled={carouselIndex >= maxCarouselIndex}
                className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-brand-blue hover:border-brand-green disabled:opacity-35"
                aria-label="Next services"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {carouselServices.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="bg-white rounded-xl border border-slate-200/90 hover:border-brand-green shadow-card p-6 flex flex-col items-center text-center transition-all group"
              >
                <div className="w-14 h-14 rounded-full bg-brand-blue text-white group-hover:bg-brand-green flex items-center justify-center mb-4 transition-colors">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg text-brand-blue group-hover:text-brand-greenDark transition-colors">
                  {service.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section ref={statsRef} className="bg-brand-blue text-white py-8">
        <div className="container-app">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatCounter value={20} suffix="+" label="Years of Service" visible={statsVisible} />
            <StatCounter value={9} label="Expert Doctors" visible={statsVisible} />
            <StatCounter value={12} label="Services Offered" visible={statsVisible} />
            <StatCounter value={14} suffix="+" label="Insurance Partners" visible={statsVisible} />
          </div>
        </div>
      </section>

      {/* How Can We Help */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container-app">
          <SectionHeading
            eyebrow="Departments"
            title="How Can We Help You Today?"
            subtitle="Select a department to explore care options and specialists."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {helpCards.map((card) => {
              const Icon = iconMap[card.icon] || Stethoscope;
              return (
                <Link
                  key={card.id}
                  to={card.link}
                  className="p-6 rounded-xl bg-slate-50/70 hover:bg-white border border-slate-200/80 hover:border-brand-green shadow-card transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-full bg-brand-greenLight text-brand-greenDark group-hover:bg-brand-blue group-hover:text-white flex items-center justify-center mb-4 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-xl text-brand-blue mb-2">{card.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {card.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-greenDark">
                    Explore Care <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Symptom Search */}
      <section className="py-12 sm:py-14 bg-brand-greenLight/55 border-y border-brand-green/20">
        <div className="container-app max-w-3xl">
          <SectionHeading
            eyebrow="Quick Navigation"
            title="Tell Us What You Need"
            subtitle="Search a symptom or condition to route directly to the right department."
          />
          <div className="relative mb-5">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search: tooth pain, diabetes, joint pain..."
              className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-blue focus:border-brand-green outline-none"
              aria-label="Search symptoms or conditions"
            />
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {filteredSymptoms.map((symptom) => (
              <Link
                key={symptom.label}
                to={`/services/${symptom.serviceSlug}`}
                className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-brand-blue hover:border-brand-green hover:text-brand-greenDark transition-colors"
              >
                {symptom.label}
              </Link>
            ))}
          </div>
          <div className="flex items-start gap-2 mt-5 bg-white p-3.5 rounded-lg border border-slate-200/80 text-xs text-slate-600">
            <AlertCircle className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
            <span>
              Orientation only — does not replace professional clinical evaluation.
            </span>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container-app">
          <SectionHeading
            eyebrow="Featured Services"
            title="Comprehensive Care, Under One Roof"
            subtitle="Modern medicine, dentistry, Unani, and homeopathy in Sharjah."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.slice(0, 9).map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/services" className="btn btn-outline px-7 py-3">
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Doctors */}
      <section className="py-12 sm:py-16 bg-slate-50 border-t border-slate-200/70">
        <div className="container-app">
          <SectionHeading
            eyebrow="Our Team"
            title="Meet Our Doctors & Practitioners"
            subtitle="Experienced medical, dental, and holistic professionals."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {doctors.slice(0, 8).map((doctor) => (
              <DoctorCard key={doctor.slug} doctor={doctor} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/doctors" className="btn btn-outline px-7 py-3">
              View All Doctors <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Insurance */}
      <section className="py-12 sm:py-16 bg-brand-blue text-white">
        <div className="container-app">
          <SectionHeading
            eyebrow="Insurance Network"
            title="Your Insurance. Your Care. Made Simple."
            subtitle="We coordinate with major UAE insurance providers."
            light
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-8">
            {insuranceProviders.map((provider) => (
              <div
                key={provider}
                className="flex items-center justify-center px-3 py-4 rounded-lg bg-white/10 border border-white/15 text-center"
              >
                <span className="text-xs font-bold uppercase tracking-wider">{provider}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-white/75 text-center max-w-2xl mx-auto mb-6 italic">
            {insuranceDisclaimer}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/insurance" className="btn btn-accent px-6 py-3">
              <Shield className="w-4 h-4" /> Check My Insurance
            </Link>
            <a
              href={buildWhatsAppUrl(whatsappMessages.insurance)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp px-6 py-3"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Insurance Desk
            </a>
          </div>
        </div>
      </section>

      {/* Why Al Amanah */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container-app">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Al Amanah Medical Center"
            subtitle="Over two decades of trusted clinical excellence in Sharjah."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyAlAmanah.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-xl bg-slate-50/70 border border-slate-200/80"
              >
                <div className="w-11 h-11 rounded-full bg-brand-blue text-brand-green flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl text-brand-blue mb-1.5">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-12 sm:py-16 bg-slate-50 border-t border-slate-200/70">
        <div className="container-app">
          <SectionHeading
            eyebrow="Patient Reviews"
            title="Trusted by Patients Across Sharjah"
            subtitle="Verified patient feedback on our medical and dental care."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {[
              {
                text: 'The doctor was very thorough and took the time to explain everything clearly. Highly recommended for anyone looking for a premier physician in Sharjah.',
                author: 'Verified Patient',
                source: 'Google',
              },
              {
                text: 'Excellent dental service. The staff were professional and the clinic was exceptionally clean. My root canal treatment was completely painless.',
                author: 'Verified Patient',
                source: 'Google',
              },
              {
                text: 'I visited the clinic for specialized care. Very experienced practitioners and the treatment was highly effective. Thank you Al Amanah.',
                author: 'Verified Patient',
                source: 'Google',
              },
            ].map((review, i) => (
              <div
                key={i}
                className="p-6 rounded-xl bg-white border border-slate-200/80 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 text-brand-green fill-brand-green" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed mb-5">"{review.text}"</p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs font-bold uppercase tracking-wider text-brand-blue">
                  <span>{review.author}</span>
                  <span className="text-brand-greenDark">{review.source}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline px-7 py-3"
            >
              Read More Reviews <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Urgent Care CTA */}
      <section className="py-12 sm:py-14 bg-white border-t border-slate-200/70">
        <div className="container-app">
          <div className="grid md:grid-cols-2 gap-5">
            <div className="p-7 sm:p-8 rounded-xl bg-brand-blue text-white flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <HeartPulse className="w-6 h-6 text-brand-green" />
                  <h3 className="font-serif text-2xl text-white">Need Medical Attention?</h3>
                </div>
                <p className="text-sm text-white/85 mb-6">
                  Contact our desk immediately to check the earliest available consultation slot.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={`tel:${siteConfig.phoneRaw}`} className="btn btn-accent px-5 py-2.5">
                  <Phone className="w-4 h-4" /> Call Now
                </a>
                <a
                  href={buildWhatsAppUrl(whatsappMessages.medical)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp px-5 py-2.5"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
              </div>
            </div>

            <div className="p-7 sm:p-8 rounded-xl bg-brand-green text-white flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <Smile className="w-6 h-6 text-brand-blue" />
                  <h3 className="font-serif text-2xl text-white">Having Dental Pain?</h3>
                </div>
                <p className="text-sm text-white/90 mb-6">
                  Coordinate directly with our dental department for priority scheduling.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={`tel:${siteConfig.phoneRaw}`} className="btn btn-primary px-5 py-2.5">
                  <Phone className="w-4 h-4 text-brand-green" /> Call Now
                </a>
                <a
                  href={buildWhatsAppUrl(whatsappMessages.dental, siteConfig.whatsapp.dental)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn bg-white text-brand-blue hover:bg-slate-100 px-5 py-2.5"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" /> Dental Desk
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Health Guide */}
      <section className="py-12 sm:py-16 bg-slate-50 border-t border-slate-200/70">
        <div className="container-app">
          <SectionHeading
            eyebrow="Health Guide"
            title="Latest Health Articles & Tips"
            subtitle="Clinical guidance and preventive advice from our team."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {articles.slice(0, 3).map((article) => (
              <Link
                key={article.slug}
                to={`/health-guide/${article.slug}`}
                className="group bg-white rounded-xl border border-slate-200/80 hover:border-brand-green p-6 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold text-brand-greenDark uppercase tracking-wider px-2.5 py-1 rounded-full bg-brand-greenLight">
                      {article.category}
                    </span>
                    <span className="text-xs text-slate-500">{article.publishedDate}</span>
                  </div>
                  <h3 className="font-serif text-xl text-brand-blue mb-2 group-hover:text-brand-greenDark transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 mb-5">
                    {article.excerpt}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                  <span className="text-slate-500">{article.author || 'Al Amanah Team'}</span>
                  <span className="inline-flex items-center gap-1 text-brand-blue">
                    Read <ArrowRight className="w-3.5 h-3.5 text-brand-green" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link to="/health-guide" className="btn btn-outline px-7 py-3">
              View All Articles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}