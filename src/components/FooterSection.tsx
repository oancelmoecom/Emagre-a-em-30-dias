import { FOOTER_CONTENT, OFFER_CONTENT } from '../data/landingContent';
import { PurchaseButton } from './PurchaseButton';

interface FooterSectionProps {
  checkoutUrl: string;
}

export function FooterSection({ checkoutUrl }: FooterSectionProps) {
  return (
    <footer className="bg-[#080808] py-12 sm:py-16 text-white border-t border-white/10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white">
          Emagreça em <span className="text-[#EF152D]">30 Dias</span>
        </p>

        <p className="mx-auto mt-2.5 max-w-lg text-sm sm:text-base text-zinc-300">
          {FOOTER_CONTENT.encouragement}
        </p>

        <div className="mt-6 flex justify-center">
          <PurchaseButton
            href={checkoutUrl}
            label={OFFER_CONTENT.ctaLabel}
            variant="dark-bg"
          />
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs leading-relaxed text-zinc-400">
          <p className="font-semibold text-zinc-300">{FOOTER_CONTENT.copyrightLine}</p>
        </div>
      </div>
    </footer>
  );
}
