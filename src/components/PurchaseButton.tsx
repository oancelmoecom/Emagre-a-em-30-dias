import { ArrowRight, Check, Lock, ShieldCheck } from 'lucide-react';

interface PurchaseButtonProps {
  href: string;
  label: string;
  indicators?: string[];
  variant?: 'dark-bg' | 'light-bg';
  size?: 'default' | 'compact';
}

export function PurchaseButton({
  href,
  label,
  indicators,
  variant = 'dark-bg',
  size = 'default',
}: PurchaseButtonProps) {
  const indicatorTextColor = variant === 'dark-bg' ? 'text-zinc-400' : 'text-zinc-600';
  const indicatorIconColor = 'text-[#EF152D]';
  const isAnchorLink = href.startsWith('#');

  return (
    <div className="flex flex-col items-center">
      <a
        href={href}
        target={isAnchorLink ? undefined : '_blank'}
        rel={isAnchorLink ? undefined : 'noopener noreferrer'}
        className={`animate-cta-pulse group inline-flex items-center justify-center gap-3 rounded-xl bg-[#EF152D] font-display font-bold tracking-tight text-white shadow-[0_14px_36px_-10px_rgba(239,21,45,0.6)] transition-colors duration-150 hover:bg-[#D41026] focus-visible:ring-2 focus-visible:ring-[#EF152D] focus-visible:ring-offset-2 ${
          variant === 'dark-bg'
            ? 'focus-visible:ring-offset-[#080808]'
            : 'focus-visible:ring-offset-white'
        } ${
          size === 'compact'
            ? 'min-h-[44px] px-5 py-2.5 text-sm whitespace-nowrap shrink-0'
            : 'min-h-[56px] w-full sm:w-auto px-7 sm:px-9 py-4 text-sm sm:text-base text-center'
        }`}
      >
        <span>{label}</span>
        <ArrowRight
          className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </a>

      {indicators && indicators.length > 0 && (
        <ul
          className={`mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs sm:text-sm font-medium ${indicatorTextColor}`}
        >
          {indicators.map((item, idx) => {
            const Icon = idx === 0 ? Check : idx === 1 ? Lock : ShieldCheck;
            return (
              <li key={item} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <Icon className={`h-3.5 w-3.5 shrink-0 ${indicatorIconColor}`} aria-hidden="true" />
                <span>{item}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
