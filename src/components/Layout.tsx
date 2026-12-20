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
    <div className="min-h-screen flex flex-col bg-white text-navy-900">
      <Header />
      <main className="flex-1 pt-16 sm:pt-[72px] lg:pt-[116px]">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileStickyBar />
      <div className="h-16 lg:hidden" />
    </div>
  );
}