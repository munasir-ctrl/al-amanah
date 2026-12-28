import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SEO } from '@/components/SEO';
import { DoctorCard } from '@/components/DoctorCard';
import { doctors, doctorCategories } from '@/data/doctors';
import { Users, Sparkles } from 'lucide-react';

export function DoctorsPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return doctors;
    return doctors.filter((d) => d.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <SEO
        title="Our Doctors — Distinguished Medical Board in Sharjah"
        description="Meet the experienced doctors and specialists at Al Amanah Medical Center in Sharjah. Experts in internal medicine, dentistry, cardiology, general practice, Unani, and homeo care."
        canonical="/doctors"
      />

      {/* Editorial Header Section */}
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
            <Sparkles className="w-3.5 h-3.5 text-brand-greenDark" /> Distinguished Medical Board
          </div>
          <h1 className="text-4xl md:text-6xl font-semibold text-brand-blue mb-5 tracking-tight leading-tight">
            Meet Our Expert{' '}
            <span className="italic text-brand-greenDark">Physicians</span>
          </h1>
          <div className="w-20 h-1 rounded-full bg-gradient-to-r from-brand-blue to-brand-green mx-auto mb-7" />
          <p className="text-base md:text-xl text-slate-600 leading-relaxed font-normal max-w-2xl mx-auto">
            Experienced healthcare leaders committed to upholding international standards of
            clinical excellence and compassionate, patient-first care.
          </p>
        </motion.div>
      </section>

      {/* Directory & Filtering Section */}
      <section className="py-16 md:py-24 bg-slate-50/60">
        <div className="container-app">
          {/* Animated Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-2.5 mb-14 border-b border-slate-200/70 pb-8">
            {doctorCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  type="button"
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold transition-colors duration-300 ${
                    isActive
                      ? 'text-white'
                      : 'text-brand-blue hover:text-brand-greenDark bg-white border border-slate-200/80 shadow-soft'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeDoctorCategory"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-navy-950 via-brand-blue to-primary-500 shadow-glowBlue"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Doctors Grid with Layout Animations */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((doctor, idx) => (
                <motion.div
                  key={doctor.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                >
                  <DoctorCard doctor={doctor} />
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
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-semibold text-brand-blue mb-1.5">
                No Specialists Found
              </h3>
              <p className="text-sm text-slate-600">
                There are currently no physicians listed under this category. Please select an
                alternative discipline.
              </p>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}