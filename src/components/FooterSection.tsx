import { FOOTER_CONTENT, OFFER_CONTENT, PRODUCT_MOCKUP_IMAGE } from '../data/landingContent';
import { PurchaseButton } from './PurchaseButton';

interface FooterSectionProps {
  checkoutUrl: string;
}

export function FooterSection({ checkoutUrl }: FooterSectionProps) {
  return (
    <footer className="bg-[#080808] py-12 sm:py-16 text-white border-t border-white/10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="mx-auto mb-6 w-full max-w-[260px] sm:max-w-[320px]">
          <img
            src={PRODUCT_MOCKUP_IMAGE}
            alt="Mockup do guia digital Emagreça em 30 Dias em notebook e celular"
            loading="lazy"
            decoding="async"
            className="mx-auto h-auto w-full object-contain drop-shadow-[0_18px_36px_rgba(239,21,45,0.18)]"
          />
        </div>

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
