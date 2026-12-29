import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  MessageCircle,
  Share2,
} from 'lucide-react';
import { SEO } from '@/components/SEO';
import {
  articles as healthArticles,
  getArticleBySlug,
  type Article as HealthArticle,
} from '@/data/healthGuide';
import { whatsappMessages } from '@/lib/whatsapp';

const WHATSAPP_NUMBER = '971541442899';
const WHATSAPP_DISPLAY = '+971 54 144 2899';

type HealthGuideArticle = HealthArticle & {
  readTime?: string;
  date?: string;
  image?: string;
};

function getWhatsAppHref(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const [copied, setCopied] = useState(false);

  const articles = useMemo<HealthGuideArticle[]>(
    () => (Array.isArray(healthArticles) ? (healthArticles as HealthGuideArticle[]) : []),
    []
  );

  const article = useMemo<HealthGuideArticle | undefined>(
    () =>
      ((slug ? (getArticleBySlug(slug) as HealthGuideArticle | undefined) : undefined) ??
        articles[0]),
    [articles, slug]
  );

  const relatedArticles = useMemo(
    () => articles.filter((item) => item.slug !== article?.slug).slice(0, 3),
    [articles, article?.slug]
  );

  const whatsappHref = getWhatsAppHref(
    whatsappMessages?.general ??
      `Hello Al Amanah Medical Center, I have a question about: ${article?.title ?? 'health care'}.`
  );

  const handleShare = async () => {
    if (typeof window === 'undefined') return;
    try {
      if (navigator.share) {
        await navigator.share({
          title: article?.title ?? 'Al Amanah Health Guide',
          url: window.location.href,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // Ignore user-cancelled share sheets
    }
  };

  if (!article) {
    return (
      <section className="bg-[#f5f4f0] py-24 text-[#060d1f]">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-8">
          <h1 className="text-3xl font-normal tracking-tight">Article not found</h1>
          <p className="mt-3 text-sm text-[#060d1f]/70">
            The requested health guide could not be located.
          </p>
          <Link
            to="/health-guide"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#060d1f] px-6 py-3 text-xs font-semibold text-white hover:bg-[#25408f]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Health Guide</span>
          </Link>
        </div>
      </section>
    );
  }

  const displayDate = article.date ?? article.updatedDate ?? article.publishedDate;

  const paragraphs = Array.isArray(article.content)
    ? article.content
    : article.content
      ? article.content.split(/\n\n+/).filter(Boolean)
      : article.excerpt
        ? [article.excerpt]
        : [];

  return (
    <>
      <SEO
        title={`${article.title} — Health Guide | Al Amanah Medical Center`}
        description={article.excerpt ?? article.title}
        canonical={`/health-guide/${article.slug}`}
      />

      <article className="bg-[#f5f4f0] text-[#060d1f]">
        {/* Header */}
        <section className="atelier-hero-bg relative overflow-x-clip border-b border-white/10 py-16 text-white sm:py-24">
          <div className="atelier-grid-line pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-8">
            <Link
              to="/health-guide"
              className="mb-6 inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-medium text-[#b6f27e] hover:border-[#b6f27e]/60"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Health Guide</span>
            </Link>

            <div className="mb-4 flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">
              {article.category ? (
                <span className="rounded-full bg-[#7ac143]/15 px-3 py-1 text-[#b6f27e]">
                  {article.category}
                </span>
              ) : null}
              {article.readTime ? (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#7ac143]" />
                  {article.readTime}
                </span>
              ) : null}
              {displayDate ? <span>{displayDate}</span> : null}
            </div>

            <h1 className="text-3xl font-normal leading-[1.08] tracking-[-0.03em] sm:text-5xl">
              {article.title}
            </h1>

            {article.excerpt ? (
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
                {article.excerpt}
              </p>
            ) : null}
          </div>
        </section>

        {/* Body */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-8">
            {article.image ? (
              <div className="mb-10 aspect-[16/9] overflow-hidden rounded-[1.75rem] bg-[#0d1b3e] ring-1 ring-[#060d1f]/10">
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-full w-full object-cover"
                  loading="eager"
                  decoding="async"
                />
              </div>
            ) : null}

            <div className="space-y-5 rounded-[1.75rem] bg-white p-6 ring-1 ring-[#060d1f]/10 sm:p-10">
              {paragraphs.map((text, idx) => (
                <p key={idx} className="text-base leading-relaxed text-[#060d1f]/85">
                  {text}
                </p>
              ))}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#060d1f]/10 pt-6">
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/book"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#7ac143] px-6 py-2.5 text-xs font-semibold text-[#060d1f] hover:bg-[#b6f27e]"
                  >
                    <Calendar className="h-4 w-4" />
                    <span>Book Consultation</span>
                  </Link>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ask on WhatsApp (${WHATSAPP_DISPLAY})`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#060d1f] px-5 py-2.5 text-xs font-semibold text-[#b6f27e] hover:bg-[#25408f] hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#060d1f]/15 px-4 py-2 text-xs font-medium text-[#060d1f]/80 hover:border-[#25408f]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#7ac143]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5" />
                      <span>Share</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {relatedArticles.length > 0 ? (
              <div className="mt-14">
                <h2 className="mb-5 text-xl font-normal tracking-tight text-[#060d1f]">
                  More from Health Guide
                </h2>
                <div className="grid gap-4 sm:grid-cols-3">
                  {relatedArticles.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/health-guide/${item.slug}`}
                      className="group rounded-2xl bg-white p-5 ring-1 ring-[#060d1f]/10 transition-all hover:ring-[#25408f]/40"
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#25408f]">
                        {item.category ?? 'Wellness'}
                      </p>
                      <h3 className="mt-2 text-sm font-semibold leading-snug text-[#060d1f] group-hover:text-[#25408f]">
                        {item.title}
                      </h3>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#060d1f]/70">
                        Read <ArrowRight className="h-3.5 w-3.5 text-[#7ac143]" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </section>
      </article>
    </>
  );
}

export default ArticlePage;
