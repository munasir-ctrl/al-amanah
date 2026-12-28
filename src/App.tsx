import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { HomePage } from '@/pages/HomePage';

const ServicesPage = lazy(() =>
  import('@/pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const ServiceDetailPage = lazy(() =>
  import('@/pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
const DoctorsPage = lazy(() =>
  import('@/pages/DoctorsPage').then((m) => ({ default: m.DoctorsPage }))
);
const DoctorProfilePage = lazy(() =>
  import('@/pages/DoctorProfilePage').then((m) => ({ default: m.DoctorProfilePage }))
);
const SpecialtiesPage = lazy(() =>
  import('@/pages/SpecialtiesPage').then((m) => ({ default: m.SpecialtiesPage }))
);
const SpecialtyDetailPage = lazy(() =>
  import('@/pages/SpecialtyDetailPage').then((m) => ({ default: m.SpecialtyDetailPage }))
);
const InsurancePage = lazy(() =>
  import('@/pages/InsurancePage').then((m) => ({ default: m.InsurancePage }))
);
const HealthGuidePage = lazy(() =>
  import('@/pages/HealthGuidePage').then((m) => ({ default: m.HealthGuidePage }))
);
const ArticlePage = lazy(() =>
  import('@/pages/ArticlePage').then((m) => ({ default: m.ArticlePage }))
);
const AboutPage = lazy(() =>
  import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const BookPage = lazy(() =>
  import('@/pages/BookPage').then((m) => ({ default: m.BookPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('@/pages/LegalPages').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() =>
  import('@/pages/LegalPages').then((m) => ({ default: m.TermsPage }))
);
const MedicalDisclaimerPage = lazy(() =>
  import('@/pages/LegalPages').then((m) => ({ default: m.MedicalDisclaimerPage }))
);
const NotFoundPage = lazy(() =>
  import('@/pages/LegalPages').then((m) => ({ default: m.NotFoundPage }))
);

const LEGACY_DOCTOR_REDIRECTS: Array<{ from: string; to: string }> = [
  { from: '/doctors/dr-aboobacker', to: '/doctors/dr-aboobacker-nair-kunnil' },
  { from: '/doctors/dr-ibrahim', to: '/doctors/dr-ibrahim-amjad-abuji' },
  { from: '/doctors/dr-hussaini', to: '/doctors/dr-syed-hussaini' },
  { from: '/doctors/dr-boomiga', to: '/doctors/dr-boomiga-cholan' },
  { from: '/doctors/dr-juneem', to: '/doctors/dr-juneem-kassim' },
  { from: '/doctors/dr-sheharban', to: '/doctors/dr-sheharban-kochuveettil' },
  { from: '/doctors/dr-amna', to: '/doctors/dr-amna-lateef' },
  { from: '/doctors/dr-najla', to: '/doctors/dr-najla-rahmathullah' },
];

function ScrollManager() {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      let attempts = 0;
      let timerId: number | undefined;

      const tryScroll = () => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        attempts += 1;
        if (attempts < 8) {
          timerId = window.setTimeout(tryScroll, 80);
        }
      };

      const rafId = window.requestAnimationFrame(tryScroll);
      return () => {
        window.cancelAnimationFrame(rafId);
        if (timerId !== undefined) window.clearTimeout(timerId);
      };
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, search, hash]);

  return null;
}

function RouteFallback() {
  return (
    <div className="flex min-h-[65svh] items-center justify-center bg-[#060d1f] px-4 text-white">
      <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-[#0d1b3e]/90 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b6f27e] shadow-[0_14px_34px_-18px_rgba(0,0,0,0.75)]">
        <span className="h-2 w-2 rounded-full bg-[#7ac143] animate-pulse" />
        <span>Loading Atelier</span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ScrollManager />
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/services/:slug" element={<ServiceDetailPage />} />
                <Route path="/doctors" element={<DoctorsPage />} />
                <Route path="/doctors/:slug" element={<DoctorProfilePage />} />

                {LEGACY_DOCTOR_REDIRECTS.map(({ from, to }) => (
                  <Route key={from} path={from} element={<Navigate to={to} replace />} />
                ))}

                <Route path="/specialties" element={<SpecialtiesPage />} />
                <Route path="/specialties/:slug" element={<SpecialtyDetailPage />} />
                <Route path="/insurance" element={<InsurancePage />} />
                <Route path="/health-guide" element={<HealthGuidePage />} />
                <Route path="/health-guide/:slug" element={<ArticlePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/book" element={<BookPage />} />

                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="/medical-disclaimer" element={<MedicalDisclaimerPage />} />
                <Route path="/disclaimer" element={<Navigate to="/medical-disclaimer" replace />} />

                <Route path="/appointments" element={<Navigate to="/book" replace />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </MotionConfig>
    </HelmetProvider>
  );
}