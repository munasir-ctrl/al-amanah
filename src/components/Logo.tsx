import { Link } from 'react-router-dom';

interface LogoProps {
  compact?: boolean;
  /** Path to your logo image file, e.g., "/logo.png" */
  logoSrc?: string;
}

export function Logo({ compact = false, logoSrc = '/logo.png' }: LogoProps) {
  return (
    <Link 
      to="/" 
      className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-lg p-0.5" 
      aria-label="Al Amanah Medical Center home"
    >
      {/* Brand Icon or Image Container */}
      <div className={`flex items-center justify-center rounded-xl overflow-hidden transition-transform group-hover:scale-105 shrink-0 ${
        logoSrc ? 'bg-white shadow-sm border border-slate-100 p-1' : 'bg-gradient-to-br from-primary-600 to-primary-800 text-white font-bold shadow-sm'
      } ${compact ? 'w-9 h-9' : 'w-10 h-10'}`}>
        {logoSrc ? (
          <img 
            src={logoSrc} 
            alt="Al Amanah Medical Center Logo" 
            className="w-full h-full object-contain" 
          />
        ) : (
          <span className={`font-sans ${compact ? 'text-base' : 'text-lg'}`}>A</span>
        )}
      </div>

      {/* Brand Text */}
      <div className="flex flex-col leading-tight">
        <span className={`font-bold text-slate-900 tracking-tight ${compact ? 'text-sm' : 'text-base'}`}>
          AL AMANAH
        </span>
        <span className={`text-primary-600 font-semibold ${compact ? 'text-[10px]' : 'text-xs'} tracking-wider uppercase`}>
          Medical Center
        </span>
      </div>
    </Link>
  );
}