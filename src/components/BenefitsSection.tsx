import { Activity, Apple, CheckCircle2, Compass, Layers, Target } from 'lucide-react';
import { BENEFITS, type BenefitItem } from '../data/landingContent';
import { ScrollReveal } from './ScrollReveal';

const BENEFIT_ICONS: Record<BenefitItem['iconName'], typeof Layers> = {
  layers: Layers,
  compass: Compass,
  apple: Apple,
  activity: Activity,
  check: CheckCircle2,
  sparkles: Target,
};

export function BenefitsSection() {
  return (
    <section
      id="beneficios"
      className="bg-[#F6F6F7] py-14 sm:py-20 text-[#080808]"
      aria-labelledby="beneficios-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#EF152D]">
            O que muda no seu dia a dia
          </p>
          <h2
            id="beneficios-heading"
            className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#080808] text-balance"
          >
            Benefícios para sua rotina
          </h2>
        </ScrollReveal>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit, idx) => {
            const Icon = BENEFIT_ICONS[benefit.iconName];
            return (
              <ScrollReveal key={benefit.id} delay={idx * 0.03}>
                <article className="flex h-full flex-col rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-[0_8px_24px_-16px_rgba(8,8,8,0.1)] transition-colors duration-150 hover:border-zinc-300">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#080808] text-white">
                    <Icon className="h-5 w-5 text-[#EF152D]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold leading-snug text-[#080808]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {benefit.description}
                  </p>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
