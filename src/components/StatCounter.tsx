import { useCountUp } from '@/hooks/useCountUp';

interface StatCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  visible: boolean;
  variant?: 'obsidian' | 'gallery';
}

export function StatCounter({
  value,
  suffix = '',
  prefix = '',
  label,
  visible,
  variant = 'obsidian',
}: StatCounterProps) {
  const count = useCountUp(value, 1800, visible);
  const isObsidian = variant === 'obsidian';

  return (
    <div
      className={`group relative flex flex-col justify-between rounded-[1.5rem] p-5 sm:p-6 transition-all duration-300 ${
        isObsidian
          ? 'border border-white/10 bg-[#0d1b3e]/80 text-white hover:border-[#b6f27e]/45'
          : 'bg-white text-[#060d1f] ring-1 ring-[#060d1f]/10 hover:ring-[#25408f]/35 shadow-[0_14px_34px_-24px_rgba(6,13,31,0.2)]'
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-4">
        <span className="h-px w-6 bg-[#7ac143]" aria-hidden="true" />
        <span
          className={`h-1.5 w-1.5 rounded-full transition-colors ${
            isObsidian
              ? 'bg-[#b6f27e]/70 group-hover:bg-[#7ac143]'
              : 'bg-[#25408f]/50 group-hover:bg-[#7ac143]'
          }`}
          aria-hidden="true"
        />
      </div>

      <div>
        <div
          className={`text-3xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-[-0.04em] leading-none tabular-nums ${
            isObsidian ? 'text-white' : 'text-[#060d1f]'
          }`}
        >
          {prefix}
          {count}
          {suffix && (
            <span className={isObsidian ? 'text-[#b6f27e]' : 'text-[#25408f]'}>
              {suffix}
            </span>
          )}
        </div>

        <p
          className={`mt-2.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] leading-snug ${
            isObsidian ? 'text-white/65' : 'text-[#060d1f]/65'
          }`}
        >
          {label}
        </p>
      </div>
    </div>
  );
}