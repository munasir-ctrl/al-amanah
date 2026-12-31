import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Header } from './Header';
import { Footer } from './Footer';
import { WhatsAppButton, MobileStickyBar } from './WhatsAppButton';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useScrollToTop } from '@/hooks/useScrollToTop';

const GA_MEASUREMENT_ID = 'G-RWM5RT4P3D';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function Layout() {
  const { pathname, search, hash } = useLocation();
  const isFirstRender = useRef(true);

  useScrollReveal();
  useScrollToTop();

  useEffect(() => {
    // Skip the initial mount since index.html already sends the first page_view
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (typeof window.gtag !== 'function') return;

    const pagePath = `${pathname}${search}${hash}`;
    window.gtag('config', GA_MEASUREMENT_ID, {
      page_path: pagePath,
      page_title: document.title,
      page_location: window.location.href,
    });
  }, [pathname, search, hash]);

  return (
    <div className="relative flex min-h-[100dvh] flex-col overflow-x-clip bg-[#060d1f] text-[#060d1f] selection:bg-[#7ac143]/30 selection:text-[#060d1f]">
      <a
        href="#main-content"
        className="sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:not-sr-only focus:rounded-full focus:bg-[#7ac143] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#060d1f]"
      >
        Skip to content
      </a>

      <Header />

      <motion.main
        id="main-content"
        initial={{ opacity: 0.96 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1 bg-[#f5f4f0] pt-16 sm:pt-[72px]"
      >
        <Outlet />
      </motion.main>

      <Footer />

      <div className="hidden lg:block">
        <WhatsAppButton />
      </div>

      <MobileStickyBar />
    </div>
  );
}