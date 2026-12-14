import { Check } from 'lucide-react';
import { DELIVERABLES, OFFER_CONTENT } from '../data/landingContent';
import { PurchaseButton } from './PurchaseButton';
import { ScrollReveal } from './ScrollReveal';

interface OfferSectionProps {
  checkoutUrl: string;
}

export function OfferSection({ checkoutUrl }: OfferSectionProps) {
  return (
    <section
      id="oferta"
      className="bg-white py-16 sm:py-24 text-[#080808]"
      aria-labelledby="oferta-heading"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl border border-zinc-900 bg-[#080808] p-7 sm:p-12 text-white shadow-[0_30px_80px_-24px_rgba(8,8,8,0.45)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#080808] via-[#EF152D] to-[#080808]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(239,21,45,0.18),transparent_72%)]"
            />

            <div className="relative text-center">
              <p className="text-xs font-semibold tracking-wide text-[#EF152D]">
                Acesso digital imediato
              </p>
              <h2
                id="oferta-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance"
              >
                {OFFER_CONTENT.title}
              </h2>

              <div className="mt-6 flex flex-col items-center justify-center">
                <p className="text-xs font-medium text-zinc-500">
                  De{' '}
                  <span className="text-[#EF152D]/80 line-through decoration-[#EF152D]/80 decoration-1 tabular-nums">
                    {OFFER_CONTENT.oldPrice}
                  </span>{' '}
                  por apenas
                </p>
                <p className="mt-1.5 font-display text-6xl sm:text-7xl font-extrabold tracking-tight text-white tabular-nums">
                  {OFFER_CONTENT.newPrice}
                </p>
                <p className="mt-3 text-sm sm:text-base font-medium text-zinc-300">
                  {OFFER_CONTENT.guaranteeTagline}
                </p>
              </div>
            </div>

            <div className="relative mt-8 grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-7 sm:grid-cols-2">
              {DELIVERABLES.map((item) => (
                <div key={item.id} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#EF152D]" aria-hidden="true" />
                  <span className="text-sm font-medium text-zinc-200">{item.title}</span>
                </div>
              ))}
              <div className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#EF152D]" aria-hidden="true" />
                <span className="text-sm font-medium text-zinc-200">
                  Acesso vitalício ao material completo
                </span>
              </div>
            </div>

            <div className="relative mt-7">
              <PurchaseButton
                href={checkoutUrl}
                label={OFFER_CONTENT.ctaLabel}
                indicators={OFFER_CONTENT.indicators}
                variant="dark-bg"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
