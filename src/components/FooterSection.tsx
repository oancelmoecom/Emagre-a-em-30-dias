import { FOOTER_CONTENT, HERO_CONTENT } from '../data/landingContent';
import { PurchaseButton } from './PurchaseButton';
import { ScrollReveal } from './ScrollReveal';

interface FooterSectionProps {
  checkoutUrl: string;
}

export function FooterSection({ checkoutUrl }: FooterSectionProps) {
  return (
    <footer className="bg-[#080808] py-14 sm:py-20 text-white border-t border-white/10">
      <ScrollReveal yOffset={16} className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white">
          Emagreça em <span className="text-[#EF152D]">30 Dias</span>
        </p>

        <p className="mx-auto mt-3 max-w-lg text-sm sm:text-base text-zinc-300">
          {FOOTER_CONTENT.encouragement}
        </p>

        <div className="mt-7">
          <PurchaseButton
            href={checkoutUrl}
            label={HERO_CONTENT.ctaLabel}
            variant="dark-bg"
          />
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-xs leading-relaxed text-zinc-400">
          <p className="text-xs font-semibold text-zinc-300">
            {FOOTER_CONTENT.copyrightLine}
          </p>
        </div>
      </ScrollReveal>
    </footer>
  );
}
