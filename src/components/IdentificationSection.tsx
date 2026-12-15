import { IDENTIFICATION_CLOSING, IDENTIFICATION_ITEMS } from '../data/landingContent';
import { ScrollReveal } from './ScrollReveal';

export function IdentificationSection() {
  return (
    <section
      id="identificacao"
      className="bg-white py-14 sm:py-20 text-[#080808]"
      aria-labelledby="identificacao-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#EF152D]">
            Para sua rotina
          </p>
          <h2
            id="identificacao-heading"
            className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#080808] text-balance"
          >
            Você se identifica comigo?
          </h2>
        </ScrollReveal>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          {IDENTIFICATION_ITEMS.map((item, idx) => {
            const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <ScrollReveal key={item.id} delay={idx * 0.03} className={spanClass}>
                <article className="flex h-full flex-col rounded-2xl border border-zinc-200/90 bg-[#F9F9FA] p-6 shadow-[0_8px_24px_-16px_rgba(8,8,8,0.12)] transition-colors duration-150 hover:border-zinc-300">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xs font-bold tracking-wider text-[#EF152D] tabular-nums">
                      {item.index}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#080808]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-zinc-600">
                    {item.question}
                  </p>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal>
          <div className="mt-6 rounded-2xl border border-zinc-900 bg-[#080808] p-6 sm:p-8 text-white shadow-[0_14px_34px_-18px_rgba(8,8,8,0.4)]">
            <div className="mx-auto max-w-3xl text-center">
              <p className="font-display text-base sm:text-xl font-bold leading-relaxed text-white text-balance">
                {IDENTIFICATION_CLOSING}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
