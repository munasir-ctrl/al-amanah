import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Search, Sparkles } from 'lucide-react';
import { SEO } from '@/components/SEO';
import {
  articles as healthArticles,
  articleCategories,
  type Article as HealthArticle,
} from '@/data/healthGuide';

type HealthArticleCard = HealthArticle & {
  category?: string;
  excerpt?: string;
  image?: string;
  readTime?: string;
};

export function HealthGuidePage() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const articles = useMemo<HealthArticleCard[]>(
    () => (Array.isArray(healthArticles) ? (healthArticles as HealthArticleCard[]) : []),
    []
  );

  const categories = useMemo(() => {
    if (Array.isArray(articleCategories) && articleCategories.length > 0) {
      return articleCategories.includes('All')
        ? articleCategories
        : ['All', ...articleCategories];
    }

    const set = new Set<string>(['All']);
    for (const item of articles) {
      if (item.category) set.add(item.category);
    }
    return Array.from(set);
  }, [articles]);

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = `${item.title} ${item.excerpt ?? ''} ${item.category ?? ''}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [articles, query, selectedCategory]);

  return (
    <>
      <SEO
        title="Health Guide — Al Amanah Medical Center Sharjah"
        description="Patient education articles covering cardiology, internal medicine, dentistry, Unani, homeopathy, and preventive care in Sharjah."
        canonical="/health-guide"
      />

      <section className="atelier-hero-bg relative overflow-x-clip border-b border-white/10 py-16 text-white sm:py-24">
        <div className="atelier-grid-line pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#b6f27e]">
              <Sparkles className="h-3.5 w-3.5 text-[#7ac143]" />
              <span>Patient Journal</span>
            </div>
            <h1 className="text-4xl font-normal leading-[1.04] tracking-[-0.035em] sm:text-6xl">
              Sharjah <span className="text-[#b6f27e]">Health Guide</span>
            </h1>
            <p className="mt-4 text-base text-white/75 sm:text-lg">
              Practical guidance from our physicians, dental specialists, and holistic
              practitioners.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f4f0] py-14 text-[#060d1f] sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
          {/* Search & Filter */}
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#060d1f]/45" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search topics, symptoms, specialties..."
                aria-label="Search health articles"
                className="min-h-[46px] w-full rounded-full border border-[#060d1f]/15 bg-white pr-4 pl-11 text-sm text-[#060d1f] placeholder:text-[#060d1f]/45 focus:border-[#25408f] focus:outline-none"
              />
            </div>

            <div className="swipe-track no-scrollbar flex gap-2 overflow-x-auto pb-1">
              {categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[40px] shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-all ${
                      active
                        ? 'bg-[#060d1f] text-[#b6f27e]'
                        : 'border border-[#060d1f]/15 bg-white text-[#060d1f]/75 hover:border-[#25408f]/40'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Articles Grid */}
          {filteredArticles.length === 0 ? (
            <div className="rounded-[1.75rem] bg-white p-10 text-center ring-1 ring-[#060d1f]/10">
              <p className="text-base font-medium text-[#060d1f]">
                No articles match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-4 inline-flex min-h-[42px] items-center rounded-full bg-[#060d1f] px-5 py-2 text-xs font-semibold text-white hover:bg-[#25408f]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article) => (
                <Link
                  key={article.slug}
                  to={`/health-guide/${article.slug}`}
                  className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-[#060d1f]/10 transition-all hover:-translate-y-0.5 hover:ring-[#25408f]/40"
                >
                  {article.image ? (
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#0d1b3e]">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                  ) : null}

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#25408f]">
                        <span>{article.category ?? 'Wellness'}</span>
                        {article.readTime ? (
                          <span className="inline-flex items-center gap-1 text-[#060d1f]/55">
                            <Clock className="h-3.5 w-3.5 text-[#7ac143]" />
                            {article.readTime}
                          </span>
                        ) : null}
                      </div>

                      <h2 className="text-xl font-normal tracking-tight text-[#060d1f] group-hover:text-[#25408f]">
                        {article.title}
                      </h2>

                      {article.excerpt ? (
                        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#060d1f]/70">
                          {article.excerpt}
                        </p>
                      ) : null}
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#060d1f]/10 pt-4 text-xs font-semibold text-[#060d1f]">
                      <span>Read article</span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#f5f4f0] text-[#060d1f] transition-colors group-hover:bg-[#7ac143]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default HealthGuidePage;
