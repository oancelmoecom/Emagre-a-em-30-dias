import { ArrowRight, Check, Lock, ShieldCheck } from 'lucide-react';

interface PurchaseButtonProps {
  href: string;
  label: string;
  indicators?: string[];
  variant?: 'dark-bg' | 'light-bg';
  size?: 'default' | 'compact';
  fullWidthOnDesktop?: boolean;
}

export function PurchaseButton({
  href,
  label,
  indicators,
  variant = 'dark-bg',
  size = 'default',
  fullWidthOnDesktop = false,
}: PurchaseButtonProps) {
  const indicatorTextColor = variant === 'dark-bg' ? 'text-zinc-400' : 'text-zinc-600';
  const indicatorIconColor = 'text-[#EF152D]';
  const isAnchorLink = href.startsWith('#');

  return (
    <div className="flex flex-col items-center lg:items-stretch">
      <a
        href={href}
        target={isAnchorLink ? undefined : '_blank'}
        rel={isAnchorLink ? undefined : 'noopener noreferrer'}
        className={`group inline-flex items-center justify-center gap-3 rounded-xl bg-[#EF152D] font-display font-bold tracking-tight text-white shadow-[0_14px_34px_-10px_rgba(239,21,45,0.58)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D41026] hover:shadow-[0_18px_40px_-10px_rgba(239,21,45,0.7)] focus-visible:ring-2 focus-visible:ring-[#EF152D] focus-visible:ring-offset-2 ${
          variant === 'dark-bg'
            ? 'focus-visible:ring-offset-[#080808]'
            : 'focus-visible:ring-offset-white'
        } ${
          size === 'compact'
            ? 'min-h-[44px] px-5 py-2.5 text-sm whitespace-nowrap shrink-0'
            : `min-h-[54px] w-full ${
                fullWidthOnDesktop ? '' : 'sm:w-auto'
              } px-6 sm:px-8 py-3.5 text-sm sm:text-base text-center`
        }`}
      >
        <span>{label}</span>
        <ArrowRight
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </a>

      {indicators && indicators.length > 0 && (
        <ul
          className={`mt-3.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs sm:text-sm font-medium ${indicatorTextColor}`}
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
