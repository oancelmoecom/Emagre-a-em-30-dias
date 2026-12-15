import { ShieldAlert } from 'lucide-react';
import { GUARANTEE_CONTENT, RESPONSIBILITY_CONTENT } from '../data/landingContent';
import { ScrollReveal } from './ScrollReveal';

export function GuaranteeSection() {
  return (
    <section
      id="garantia"
      className="bg-[#080808] py-14 sm:py-20 text-white border-t border-white/10"
      aria-labelledby="garantia-heading"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-5">
        <ScrollReveal>
          <div className="flex flex-col items-center gap-7 rounded-3xl border border-white/10 bg-[#121212] p-7 sm:flex-row sm:p-10">
            <div className="shrink-0" aria-hidden="true">
              <svg
                width="136"
                height="136"
                viewBox="0 0 148 148"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-28 w-28 sm:h-34 sm:w-34"
              >
                <circle cx="74" cy="74" r="70" fill="#080808" stroke="#EF152D" strokeWidth="3" />
                <circle
                  cx="74"
                  cy="74"
                  r="60"
                  stroke="#FFFFFF"
                  strokeOpacity="0.18"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <text
                  x="74"
                  y="68"
                  textAnchor="middle"
                  fill="#EF152D"
                  fontSize="38"
                  fontWeight="800"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  30
                </text>
                <text
                  x="74"
                  y="88"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontWeight="700"
                  letterSpacing="2"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  DIAS DE
                </text>
                <text
                  x="74"
                  y="104"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontWeight="700"
                  letterSpacing="2"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  GARANTIA
                </text>
              </svg>
            </div>

            <div className="text-center sm:text-left">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#EF152D]">
                Condição de reembolso
              </p>
              <h2
                id="garantia-heading"
                className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white text-balance"
              >
                {GUARANTEE_CONTENT.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-300">
                {GUARANTEE_CONTENT.description}
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <ShieldAlert className="h-5 w-5 shrink-0 text-[#EF152D]" aria-hidden="true" />
              <h3 className="font-display text-base sm:text-lg font-bold text-white">
                {RESPONSIBILITY_CONTENT.title}
              </h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-xs sm:text-sm leading-relaxed text-zinc-300">
              {RESPONSIBILITY_CONTENT.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EF152D]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
