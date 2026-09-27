import { Link } from 'react-router-dom';

interface LogoProps {
  compact?: boolean;
  /** Path to your full horizontal logo image */
  logoSrc?: string;
}

export function Logo({ compact = false, logoSrc = '/logo.png' }: LogoProps) {
  return (
    <Link 
      to="/" 
      className="flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-lg py-1 transition-opacity hover:opacity-95" 
      aria-label="Al Amanah Medical Center home"
    >
      <img 
        src={logoSrc} 
        alt="Al Amanah Medical Center" 
        className={`w-auto object-contain transition-transform group-hover:scale-[1.02] ${
          compact ? 'h-8' : 'h-10 md:h-12'
        }`} 
      />
    </Link>
  );
}