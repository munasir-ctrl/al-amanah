import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SEO } from '@/components/SEO';
import { articles } from '@/data/articles';
import { ArrowRight, Calendar, Clock, MapPin, Phone, MessageCircle, Sparkles } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { buildWhatsAppUrl, whatsappMessages } from '@/lib/whatsapp';

export function HealthGuidePage() {
  return (
    <>
      <SEO
        title="Health Guide & Medical Articles — Al Amanah Medical Center Sharjah"
        description="Explore expert health advice, preventative care tips, and clinical insights from leading practitioners at Al Amanah Medical Center located in Al Mubarak Center, Sharjah."
        canonical="/health-guide"
      />

      {/* Editorial Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-blueLight/75 via-white to-white py-16 sm:py-20 md:py-24 border-b border-slate-100">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-brand-green/15 blur-3xl animate-pulse-soft" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand-blue/10 blur-3xl animate-float-slow" />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="container-app relative text-center px-4 max-w-3xl"
        >
          <div className="clinic-badge mb-5 shadow-soft">
            <MapPin className="w-3.5 h-3.5 text-brand-greenDark" /> Sharjah Health &amp; Wellness Hub
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-brand-blue mb-5 tracking-tight leading-tight">
            Expert Medical{' '}
            <span className="italic text-brand-greenDark">Articles &amp; Tips</span>
          </h1>
          <div className="w-20 h-1 rounded-full bg-gradient-to-r from-brand-blue to-brand-green mx-auto mb-6" />
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Trusted clinical guidance, preventative health advice, and patient education written by
            specialized practitioners serving the Sharjah and UAE community since{' '}
            {siteConfig.established}.
          </p>
        </motion.div>
      </section>

      {/* Clean Articles Grid */}
      <section className="py-16 sm:py-20 md:py-24 bg-slate-50/60">
        <div className="container-app">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {articles.map((article, i) => (
              <motion.article
                key={article.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="group clinic-card relative p-6 sm:p-8 flex flex-col justify-between overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-blue to-brand-green opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  {/* Category & Read Time Meta */}
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-4 font-medium">
                    <span className="clinic-badge">
                      <Sparkles className="w-3 h-3 text-brand-greenDark" />
                      {article.category}
                    </span>
                    <span className="flex items-center gap-1 shrink-0">
                      <Clock className="w-3.5 h-3.5 text-brand-blue/70" />
                      {article.readTime || '3 min read'}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-brand-blue group-hover:text-brand-greenDark transition-colors mb-3 tracking-tight leading-snug">
                    <Link to={`/health-guide/${article.slug}`}>
                      <span className="absolute inset-0" />
                      {article.title}
                    </Link>
                  </h2>

                  {/* Excerpt */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3 mb-6 font-normal">
                    {article.excerpt}
                  </p>
                </div>

                {/* Footer Meta & Action */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                  <span className="flex items-center gap-1.5 text-slate-500 font-normal">
                    <Calendar className="w-3.5 h-3.5 text-brand-blue/70" />
                    {article.date || 'Sharjah Medical Update'}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-brand-blue group-hover:text-brand-greenDark transition-colors">
                    Read Article{' '}
                    <ArrowRight className="w-3.5 h-3.5 text-brand-green transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Local Geo-Targeted Consultation CTA Banner */}
      <section className="relative overflow-hidden py-16 sm:py-20 bg-gradient-to-br from-navy-950 via-brand-blue to-navy-900 text-white">
        <div className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-brand-green/15 blur-3xl" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:18px_18px] pointer-events-none" />

        <div className="container-app relative max-w-4xl text-center px-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-4 py-1 text-xs font-bold uppercase tracking-[0.16em] text-brand-green mb-5">
            Direct Consultation
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-3 tracking-tight">
            Have Questions About Your Health?
          </h2>
          <p className="text-sm sm:text-base text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
            Visit our medical center at {siteConfig.address.full} or connect directly with our
            expert practitioners via phone or WhatsApp.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3.5">
            <a
              href={buildWhatsAppUrl(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp justify-center text-sm py-3.5 px-7"
            >
              <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
            </a>
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="btn btn-accent btn-sheen justify-center text-sm py-3.5 px-7"
            >
              <Phone className="w-4 h-4" /> Call: {siteConfig.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}