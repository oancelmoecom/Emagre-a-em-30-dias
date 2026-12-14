import { IDENTIFICATION_CLOSING, IDENTIFICATION_ITEMS } from '../data/landingContent';
import { ScrollReveal } from './ScrollReveal';

export function IdentificationSection() {
  return (
    <section
      id="identificacao"
      className="bg-white py-16 sm:py-24 text-[#080808]"
      aria-labelledby="identificacao-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#EF152D]">
            Antes de dar o próximo passo
          </p>
          <h2
            id="identificacao-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#080808] text-balance"
          >
            Você se identifica com isso?
          </h2>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          {IDENTIFICATION_ITEMS.map((item, idx) => {
            const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <ScrollReveal key={item.id} delay={idx * 0.06} className={spanClass}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-zinc-200 bg-[#F9F9FA] p-6 sm:p-7 transition-colors duration-150 hover:border-zinc-300">
                  <span className="font-display text-xs font-bold tracking-wider text-[#EF152D] tabular-nums">
                    {item.index}
                  </span>
                  <p className="mt-4 font-display text-lg sm:text-xl font-bold leading-snug text-[#080808]">
                    {item.question}
                  </p>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal delay={0.12}>
          <div className="mt-8 rounded-2xl border border-zinc-900 bg-[#080808] p-7 sm:p-10 text-white">
            <div className="mx-auto max-w-3xl text-center">
              <p className="font-display text-lg sm:text-2xl font-bold leading-relaxed text-white text-balance">
                {IDENTIFICATION_CLOSING}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
