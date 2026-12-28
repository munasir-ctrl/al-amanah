interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`reveal max-w-2xl mb-8 sm:mb-12 md:mb-14 ${
        center ? 'text-center mx-auto' : ''
      }`}
    >
      {eyebrow && (
        <div
          className={`flex items-center gap-2.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] mb-3 ${
            center ? 'justify-center' : ''
          } ${light ? 'text-[#b6f27e]' : 'text-[#25408f]'}`}
        >
          <span
            className={`h-px w-6 shrink-0 ${
              light ? 'bg-[#7ac143]' : 'bg-[#7ac143]'
            }`}
          />
          <span>{eyebrow}</span>
          {center && <span className="h-px w-6 shrink-0 bg-[#7ac143]" />}
        </div>
      )}

      <h2
        className={`text-2xl sm:text-3xl md:text-[2.75rem] font-normal tracking-[-0.035em] leading-[1.08] ${
          light ? 'text-white' : 'text-[#060d1f]'
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-3 text-sm sm:text-base md:text-lg leading-relaxed ${
            light ? 'text-white/70' : 'text-[#060d1f]/65'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}