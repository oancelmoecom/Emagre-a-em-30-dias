import { HERO_CONTENT } from '../data/landingContent';
import { buildYouTubeEmbedUrl, OFFICIAL_VSL_URL } from '../utils/links';
import { PurchaseButton } from './PurchaseButton';

interface HeroVslSectionProps {
  offerAnchorHref?: string;
}

export function HeroVslSection({ offerAnchorHref = '#oferta' }: HeroVslSectionProps) {
  const embedUrl = buildYouTubeEmbedUrl(OFFICIAL_VSL_URL);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#080808] pt-5 pb-10 sm:pt-7 sm:pb-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[400px] bg-[radial-gradient(ellipse_70%_55%_at_50%_0%,rgba(239,21,45,0.2),transparent_72%)]"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="mx-auto max-w-4xl font-display text-[clamp(1.65rem,3.1vw,2.65rem)] font-extrabold leading-[1.15] tracking-tight text-white text-balance">
          Seu novo começo <span className="text-[#EF152D]">começa hoje:</span> transforme sua rotina{' '}
          <span className="text-[#EF152D]">em apenas 30 dias!</span>
        </h1>

        <p className="mx-auto mt-2.5 max-w-xl text-xs sm:text-base leading-relaxed text-zinc-300">
          {HERO_CONTENT.subtitle}
        </p>

        <div className="mt-5 sm:mt-6 mx-auto max-w-[640px]">
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/15 bg-[#121212] shadow-[0_24px_70px_-18px_rgba(239,21,45,0.32)]">
            <iframe
              src={embedUrl}
              title="Apresentação — Emagreça em 30 Dias"
              className="absolute inset-0 h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              loading="eager"
            />
          </div>
        </div>

        <div className="mt-5 sm:mt-6">
          <PurchaseButton
            href={offerAnchorHref}
            label={HERO_CONTENT.ctaLabel}
            indicators={HERO_CONTENT.trustIndicators}
            variant="dark-bg"
          />
        </div>
      </div>
    </section>
  );
}
