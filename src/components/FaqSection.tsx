import { useState } from 'react';
import { ChevronDown, CreditCard, Layers, QrCode, Smartphone } from 'lucide-react';
import { FAQ_ITEMS, type PaymentMethodItem } from '../data/landingContent';
import { toggleFaqItem } from '../utils/faqLogic';
import { ScrollReveal } from './ScrollReveal';

const PAYMENT_ICONS: Record<PaymentMethodItem['iconName'], typeof QrCode> = {
  qr: QrCode,
  card: CreditCard,
  split: Layers,
  smartphone: Smartphone,
};

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-white py-14 sm:py-20 text-[#080808]"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#EF152D]">
            Tire suas dúvidas
          </p>
          <h2
            id="faq-heading"
            className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#080808]"
          >
            Perguntas frequentes
          </h2>
        </ScrollReveal>

        <ScrollReveal className="mt-8 divide-y divide-zinc-200 border-y border-zinc-200">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id} className="py-1">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex((prev) => toggleFaqItem(prev, idx))}
                    className="flex w-full items-center justify-between gap-4 py-4 sm:py-5 text-left font-display text-base sm:text-lg font-bold text-[#080808] transition-colors hover:text-[#EF152D]"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#EF152D] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="pb-5 text-sm sm:text-base leading-relaxed text-zinc-600"
                  >
                    <p className="pr-4 sm:pr-8">{item.answer}</p>

                    {item.paymentMethods && (
                      <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {item.paymentMethods.map((method) => {
                          const Icon = PAYMENT_ICONS[method.iconName];
                          return (
                            <li
                              key={method.id}
                              className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-[#F9F9FA] px-4 py-3 text-sm font-semibold text-[#080808]"
                            >
                              <Icon
                                className="h-4 w-4 shrink-0 text-[#EF152D]"
                                aria-hidden="true"
                              />
                              <span>{method.label}</span>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
