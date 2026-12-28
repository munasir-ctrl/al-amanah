import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SEO } from '@/components/SEO';
import { ServiceCard } from '@/components/ServiceCard';
import { services, serviceCategories } from '@/data/services';
import { Sparkles, Stethoscope } from 'lucide-react';

export function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'all';

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return services;
    return services.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const setCategory = (id: string) => {
    if (id === 'all') setSearchParams({});
    else setSearchParams({ category: id });
  };

  return (
    <>
      <SEO
        title="Our Services — Luxury Medical & Dental Care in Sharjah"
        description="Explore our full range of medical and dental services at Al Amanah Medical Center in Sharjah. Internal medicine, ENT, cardiology, pediatrics, dentistry, and more."
        canonical="/services"
      />

      {/* Editorial Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-blueLight/75 via-white to-white py-16 md:py-24 border-b border-slate-100">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-brand-green/15 blur-3xl animate-pulse-soft" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand-blue/10 blur-3xl animate-float-slow" />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="container-app relative text-center max-w-4xl mx-auto"
        >
          <div className="clinic-badge mb-6 shadow-soft">
            <Sparkles className="w-3.5 h-3.5 text-brand-greenDark" /> Comprehensive Clinical Care
          </div>
          <h1 className="text-4xl md:text-6xl font-semibold text-brand-blue mb-5 tracking-tight leading-tight">
            Our Medical &amp;{' '}
            <span className="italic text-brand-greenDark">Dental Services</span>
          </h1>
          <div className="w-20 h-1 rounded-full bg-gradient-to-r from-brand-blue to-brand-green mx-auto mb-7" />
          <p className="text-base md:text-xl text-slate-600 leading-relaxed font-normal max-w-2xl mx-auto">
            World-class healthcare services delivered by experienced specialists under one roof,
            upholding the finest standards of medical excellence in Sharjah.
          </p>
        </motion.div>
      </section>

      {/* Main Content & Filtering Section */}
      <section className="py-16 md:py-24 bg-slate-50/60">
        <div className="container-app">
          {/* Animated Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-2.5 mb-14 border-b border-slate-200/70 pb-8">
            {serviceCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  type="button"
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`relative px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold transition-colors duration-300 ${
                    isActive
                      ? 'text-white'
                      : 'text-brand-blue hover:text-brand-greenDark bg-white border border-slate-200/80 shadow-soft'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeServiceCategory"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-navy-950 via-brand-blue to-primary-500 shadow-glowBlue"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Services Grid with Layout Animations */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((service, idx) => (
                <motion.div
                  key={service.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ServiceCard service={service} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          {filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="clinic-card text-center py-16 max-w-md mx-auto px-6 mt-6"
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-blueLight text-brand-blue flex items-center justify-center mx-auto mb-4">
                <Stethoscope className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-semibold text-brand-blue mb-1.5">
                No Services Found
              </h3>
              <p className="text-sm text-slate-600">
                There are currently no procedures listed under this category. Please select an
                alternative option.
              </p>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}