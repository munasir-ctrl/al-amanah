import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { WhatsAppButton, MobileStickyBar } from './WhatsAppButton';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useScrollToTop } from '@/hooks/useScrollToTop';

export function Layout() {
  useScrollReveal();
  useScrollToTop();

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#f5f4f0] text-[#060d1f] overflow-x-clip selection:bg-[#7ac143]/30 selection:text-[#060d1f]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-[#7ac143] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#060d1f]"
      >
        Skip to content
      </a>

      <Header />

      <main id="main-content" className="flex-1 pt-16 sm:pt-[72px]">
        <Outlet />
      </main>

      <Footer />

      <div className="hidden lg:block">
        <WhatsAppButton />
      </div>

      <MobileStickyBar />
      <div className="h-16 lg:hidden" aria-hidden="true" />
    </div>
  );
}