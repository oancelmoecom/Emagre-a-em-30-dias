import { Check, Info, Mail, ShieldCheck } from 'lucide-react';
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
      className="bg-white py-14 sm:py-20 text-[#080808]"
      aria-labelledby="oferta-heading"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl border border-zinc-900 bg-[#080808] p-6 sm:p-11 text-white shadow-[0_24px_70px_-24px_rgba(8,8,8,0.45)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#080808] via-[#EF152D] to-[#080808]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(239,21,45,0.16),transparent_72%)]"
            />

            <div className="relative text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#EF152D]">
                {OFFER_CONTENT.eyebrow}
              </p>
              <h2
                id="oferta-heading"
                className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white text-balance"
              >
                {OFFER_CONTENT.productName}
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-zinc-300">{OFFER_CONTENT.title}</p>

              <div className="mt-6 flex flex-col items-center justify-center">
                <p className="text-xs font-medium text-zinc-400">{OFFER_CONTENT.priceLabel}</p>
                <p className="mt-1 font-display text-5xl sm:text-7xl font-extrabold tracking-tight text-white tabular-nums">
                  {OFFER_CONTENT.price}
                </p>
              </div>
            </div>

            <div className="relative mt-7 rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-7">
              <p className="font-display text-sm font-bold text-white">O que está incluído no material:</p>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {DELIVERABLES.map((item) => (
                  <li key={item.id} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#EF152D]" aria-hidden="true" />
                    <span className="text-sm font-medium text-zinc-200">{item.title}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mt-7">
              <PurchaseButton
                href={checkoutUrl}
                label={OFFER_CONTENT.ctaLabel}
                indicators={OFFER_CONTENT.indicators}
                variant="dark-bg"
              />
            </div>

            <div className="relative mt-7 grid grid-cols-1 gap-3 border-t border-white/10 pt-6 sm:grid-cols-2 text-left">
              <div className="flex items-start gap-3 rounded-xl bg-[#121212] p-4 border border-white/10">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#EF152D]" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-zinc-300">{OFFER_CONTENT.accessNote}</p>
              </div>
              <div className="flex items-start gap-3 rounded-xl bg-[#121212] p-4 border border-white/10">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#EF152D]" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-zinc-300">
                  {OFFER_CONTENT.paymentRefundNote}
                </p>
              </div>
            </div>

            <p className="relative mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-zinc-400">
              <Info className="h-3.5 w-3.5 shrink-0 text-[#EF152D]" aria-hidden="true" />
              <span>Taxa única de R$ 0,99 no pagamento, sem assinatura recorrente.</span>
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
