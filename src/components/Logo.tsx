import { Link } from 'react-router-dom';

interface LogoProps {
  compact?: boolean;
  /** Path to your logo image file, e.g., "/logo.png" */
  logoSrc?: string;
  /** Surface variant: dark obsidian header/footer or light gallery surfaces */
  tone?: 'dark' | 'light';
}

export function Logo({
  compact = false,
  logoSrc = '/logo.png',
  tone = 'dark',
}: LogoProps) {
  const isDark = tone === 'dark';

  return (
    <Link
      to="/"
      className="group inline-flex items-center gap-2.5 rounded-2xl p-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7ac143]"
      aria-label="Al Amanah Medical Center home"
    >
      {/* Brand Mark Container */}
      <div
        className={`flex shrink-0 items-center justify-center overflow-hidden rounded-xl transition-transform duration-300 group-hover:scale-[1.03] ${
          logoSrc
            ? isDark
              ? 'bg-[#f5f4f0] p-1 ring-1 ring-white/15 shadow-[0_8px_24px_-10px_rgba(0,0,0,0.6)]'
              : 'bg-white p-1 ring-1 ring-[#060d1f]/12 shadow-[0_6px_18px_-10px_rgba(6,13,31,0.25)]'
            : 'bg-gradient-to-br from-[#25408f] via-[#0b1736] to-[#060d1f] text-[#b6f27e] font-medium ring-1 ring-white/15'
        } ${compact ? 'h-9 w-9' : 'h-10 w-10 sm:h-11 sm:w-11'}`}
      >
        {logoSrc ? (
          <img
            src={logoSrc}
            alt="Al Amanah Medical Center Logo"
            className="h-full w-full object-contain"
          />
        ) : (
          <span className={compact ? 'text-sm' : 'text-base'}>A</span>
        )}
      </div>

      {/* Atelier Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-medium tracking-[-0.02em] transition-colors ${
            compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'
          } ${isDark ? 'text-white' : 'text-[#060d1f]'}`}
        >
          AL AMANAH
        </span>
        <span
          className={`mt-1 font-semibold uppercase tracking-[0.2em] ${
            compact ? 'text-[9px]' : 'text-[10px]'
          } ${isDark ? 'text-[#b6f27e]' : 'text-[#25408f]'}`}
        >
          Medical Center
        </span>
      </div>
    </Link>
  );
}