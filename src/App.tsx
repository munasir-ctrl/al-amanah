import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { HomePage } from '@/pages/HomePage';

const ServicesPage = lazy(() => import('@/pages/ServicesPage').then((m) => ({ default: m.ServicesPage })));
const ServiceDetailPage = lazy(() => import('@/pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage })));
const DoctorsPage = lazy(() => import('@/pages/DoctorsPage').then((m) => ({ default: m.DoctorsPage })));
const DoctorProfilePage = lazy(() => import('@/pages/DoctorProfilePage').then((m) => ({ default: m.DoctorProfilePage })));
const SpecialtiesPage = lazy(() => import('@/pages/SpecialtiesPage').then((m) => ({ default: m.SpecialtiesPage })));
const SpecialtyDetailPage = lazy(() => import('@/pages/SpecialtyDetailPage').then((m) => ({ default: m.SpecialtyDetailPage })));
const InsurancePage = lazy(() => import('@/pages/InsurancePage').then((m) => ({ default: m.InsurancePage })));
const HealthGuidePage = lazy(() => import('@/pages/HealthGuidePage').then((m) => ({ default: m.HealthGuidePage })));
const ArticlePage = lazy(() => import('@/pages/ArticlePage').then((m) => ({ default: m.ArticlePage })));
const AboutPage = lazy(() => import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const BookPage = lazy(() => import('@/pages/BookPage').then((m) => ({ default: m.BookPage })));
const PrivacyPolicyPage = lazy(() => import('@/pages/LegalPages').then((m) => ({ default: m.PrivacyPolicyPage })));
const TermsPage = lazy(() => import('@/pages/LegalPages').then((m) => ({ default: m.TermsPage })));
const MedicalDisclaimerPage = lazy(() => import('@/pages/LegalPages').then((m) => ({ default: m.MedicalDisclaimerPage })));
const NotFoundPage = lazy(() => import('@/pages/LegalPages').then((m) => ({ default: m.NotFoundPage })));

function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, search]);

  return null;
}

function RouteFallback() {
  return (
    <div className="min-h-[60svh] flex items-center justify-center bg-[#f5f4f0] text-[#060d1f]">
      <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]">
        <span className="h-2 w-2 rounded-full bg-[#7ac143] animate-pulse" />
        Loading
      </div>
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ScrollToTop />
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/services/:slug" element={<ServiceDetailPage />} />
                <Route path="/doctors" element={<DoctorsPage />} />
                <Route path="/doctors/:slug" element={<DoctorProfilePage />} />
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
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </MotionConfig>
    </HelmetProvider>
  );
}