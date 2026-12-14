import { GUARANTEE_CONTENT } from '../data/landingContent';
import { ScrollReveal } from './ScrollReveal';

export function GuaranteeSection() {
  return (
    <section
      id="garantia"
      className="bg-[#080808] py-16 sm:py-20 text-white border-t border-white/10"
      aria-labelledby="garantia-heading"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col items-center gap-8 rounded-3xl border border-white/10 bg-[#121212] p-8 sm:flex-row sm:p-12">
          <div className="shrink-0" aria-hidden="true">
            <svg
              width="148"
              height="148"
              viewBox="0 0 148 148"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-32 w-32 sm:h-36 sm:w-36"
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
            <p className="text-xs font-semibold tracking-wide text-[#EF152D]">
              Segurança ao adquirir
            </p>
            <h2
              id="garantia-heading"
              className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white text-balance"
            >
              {GUARANTEE_CONTENT.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-300">
              {GUARANTEE_CONTENT.description}
            </p>
          </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
