import { CalendarDays, Clock, Dumbbell, Home, Utensils } from 'lucide-react';
import {
  DELIVERABLES,
  PRODUCT_MOCKUP_IMAGE,
  type DeliverableItem,
} from '../data/landingContent';
import { ScrollReveal } from './ScrollReveal';

const ICON_MAP: Record<DeliverableItem['iconName'], typeof CalendarDays> = {
  calendar: CalendarDays,
  utensils: Utensils,
  dumbbell: Dumbbell,
  home: Home,
  clock: Clock,
};

export function DeliverablesSection() {
  return (
    <section
      id="receber"
      className="bg-[#080808] py-14 sm:py-20 text-white border-t border-white/10"
      aria-labelledby="receber-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#EF152D]">
            Conteúdo do material digital
          </p>
          <h2
            id="receber-heading"
            className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white text-balance"
          >
            O que você vai receber
          </h2>
        </ScrollReveal>

        <ScrollReveal className="mt-8 flex justify-center">
          <div className="relative w-full max-w-[340px] sm:max-w-[440px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(239,21,45,0.22),transparent_70%)] blur-2xl"
            />
            <img
              src={PRODUCT_MOCKUP_IMAGE}
              alt="Mockup do guia digital Emagreça em 30 Dias em notebook e celular"
              loading="lazy"
              decoding="async"
              className="relative h-auto w-full object-contain drop-shadow-[0_22px_40px_rgba(0,0,0,0.75)]"
            />
          </div>
        </ScrollReveal>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          {DELIVERABLES.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName];
            const isLead = idx === 0;
            const spanClass = isLead ? 'md:col-span-2 lg:col-span-4' : 'lg:col-span-2';

            return (
              <ScrollReveal key={item.id} delay={idx * 0.03} className={spanClass}>
                <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-7 shadow-[0_14px_34px_-20px_rgba(0,0,0,0.75)] transition-colors duration-150 hover:border-[#EF152D]/45">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#EF152D]/30 bg-[#EF152D]/10 text-[#EF152D]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-display text-xs font-bold tracking-wider text-zinc-500 tabular-nums">
                      {item.index}
                    </span>
                  </div>

                  <div className="mt-5">
                    <h3 className="font-display text-lg sm:text-xl font-bold leading-snug text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base leading-relaxed text-zinc-300">
                      {item.description}
                    </p>
                  </div>

                  {isLead && (
                    <div
                      className="mt-5 grid grid-cols-10 gap-1.5 border-t border-white/10 pt-4"
                      aria-hidden="true"
                    >
                      {Array.from({ length: 30 }, (_, dayIndex) => (
                        <div
                          key={dayIndex}
                          className={`flex h-6 sm:h-7 items-center justify-center rounded text-[10px] sm:text-[11px] font-semibold tabular-nums ${
                            dayIndex === 0 || dayIndex === 29
                              ? 'bg-[#EF152D] text-white'
                              : 'bg-white/5 text-zinc-400'
                          }`}
                        >
                          {dayIndex + 1}
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
