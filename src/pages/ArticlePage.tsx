import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SEO } from '@/components/SEO';
import { articles } from '@/data/articles';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  Phone,
  MessageCircle,
  Sparkles,
  HeartPulse,
} from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/whatsapp';
import { NotFoundPage } from './LegalPages';

export function ArticlePage() {
  const { slug } = useParams();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return <NotFoundPage />;
  }

  const categoryLabel = article.category || 'General Health';
  const paragraphs = (article.content || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const relatedArticles = articles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name: article.title,
    description: article.excerpt,
    about: {
      '@type': 'MedicalSpecialty',
      name: categoryLabel,
    },
    publisher: {
      '@type': 'MedicalOrganization',
      name: siteConfig.name,
      address: siteConfig.address.full,
    },
  };

  return (
    <>
      <SEO
        title={`${article.title} — Al Amanah Medical Center Sharjah`}
        description={article.excerpt}
        canonical={`/health-guide/${article.slug}`}
        structuredData={articleSchema}
      />

      {/* Breadcrumb Navigation */}
      <div className="bg-brand-blueLight/60 border-b border-slate-200/70 py-3.5">
        <div className="container-app flex items-center justify-between gap-4">
          <Link
            to="/health-guide"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-brand-blue hover:text-brand-greenDark transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Health Guide
          </Link>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <HeartPulse className="w-3.5 h-3.5 text-brand-greenDark" />
            Al Amanah Editorial
          </span>
        </div>
      </div>

      {/* Article Content Section */}
      <main className="relative overflow-hidden py-12 sm:py-16 md:py-20 bg-gradient-to-b from-white via-white to-slate-50/70">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-brand-green/10 blur-3xl" />

        <motion.article
          key={article.slug}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="container-app max-w-3xl relative"
        >
          {/* Header Meta */}
          <header className="mb-9 pb-8 border-b border-slate-200/80">
            <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-500 mb-5 font-medium flex-wrap">
              <span className="clinic-badge">
                <Sparkles className="w-3 h-3 text-brand-greenDark" />
                {categoryLabel}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-brand-blue/70" />
                {article.readTime || '3 min read'}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-brand-blue/70" />
                {article.date || 'Sharjah Medical Update'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-[2.75rem] font-semibold text-brand-blue tracking-tight leading-[1.15] mb-5">
              {article.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
              {article.excerpt}
            </p>
          </header>

          {/* Body Content */}
          <div className="max-w-none text-sm sm:text-base text-slate-700 leading-relaxed space-y-6">
            {paragraphs.map((text, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:text-brand-blue first-letter:mr-2.5 first-letter:float-left first-letter:leading-none'
                    : undefined
                }
              >
                {text}
              </p>
            ))}

            <h2 className="text-2xl sm:text-3xl font-semibold text-brand-blue pt-4">
              Professional Care at Al Amanah Medical Center, Sharjah
            </h2>
            <p>
              If you or a loved one are experiencing symptoms related to{' '}
              <span className="font-semibold text-brand-blue">{categoryLabel.toLowerCase()}</span>
              , early clinical consultation ensures effective management and lasting relief. Located
              conveniently at {siteConfig.address.full}, our medical team is equipped to provide
              comprehensive, patient-centered diagnostics and treatment plans.
            </p>

            <div className="relative overflow-hidden bg-gradient-to-r from-brand-blueLight/80 to-brand-greenLight/50 border-l-4 border-brand-green p-6 rounded-r-2xl my-8 shadow-soft">
              <h3 className="text-lg font-semibold text-brand-blue mb-1.5 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-greenDark" />
                Visit Our Center in Sharjah
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {siteConfig.address.full} &bull; Open Saturday to Thursday. Walk-ins welcome or book
                your consultation directly.
              </p>
            </div>
          </div>

          {/* Local Geo-Targeted Consultation CTA Banner */}
          <div className="relative overflow-hidden mt-12 pt-8 border-t border-slate-200/70 text-center bg-gradient-to-br from-navy-950 via-brand-blue to-navy-900 text-white rounded-3xl p-7 sm:p-10 shadow-premium">
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-brand-green/20 blur-3xl" />
            <div className="relative">
              <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-2.5">
                Ready to Consult a Specialist?
              </h2>
              <p className="text-xs sm:text-sm text-white/80 mb-7 max-w-lg mx-auto leading-relaxed">
                Speak directly with our practitioners or book your appointment today via WhatsApp or
                phone.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <a
                  href={buildWhatsAppUrl(whatsappMessages.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp justify-center text-xs sm:text-sm py-3.5 px-7"
                >
                  <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
                </a>
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="btn btn-accent btn-sheen justify-center text-xs sm:text-sm py-3.5 px-7"
                >
                  <Phone className="w-4 h-4" /> Call: {siteConfig.phone}
                </a>
                <Link
                  to="/book"
                  className="btn bg-white text-brand-blue hover:bg-brand-blueLight justify-center text-xs sm:text-sm py-3.5 px-6"
                >
                  Book Online
                </Link>
              </div>
            </div>
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <section className="mt-14 pt-10 border-t border-slate-200/80">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl sm:text-2xl font-semibold text-brand-blue">
                  More From Health Guide
                </h2>
                <Link
                  to="/health-guide"
                  className="text-xs font-bold uppercase tracking-wider text-brand-greenDark hover:underline"
                >
                  View All
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {relatedArticles.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/health-guide/${item.slug}`}
                    className="clinic-card p-5 flex flex-col justify-between group"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-greenDark">
                        {item.category || 'General Health'}
                      </span>
                      <h3 className="font-serif text-lg text-brand-blue group-hover:text-brand-greenDark transition-colors mt-1 mb-2 line-clamp-2">
                        {item.title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue">
                      Read article{' '}
                      <ArrowRight className="w-3.5 h-3.5 text-brand-green transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </motion.article>
      </main>
    </>
  );
}