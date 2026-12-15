import { useState } from 'react';
import { Play } from 'lucide-react';
import { HERO_CONTENT } from '../data/landingContent';
import {
  buildYouTubeEmbedUrl,
  buildYouTubeThumbnailUrl,
  OFFICIAL_VSL_URL,
} from '../utils/links';
import { PurchaseButton } from './PurchaseButton';

interface HeroVslSectionProps {
  checkoutUrl: string;
}

export function HeroVslSection({ checkoutUrl }: HeroVslSectionProps) {
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [thumbQuality, setThumbQuality] = useState<'sddefault' | 'hqdefault'>('sddefault');
  const embedUrl = `${buildYouTubeEmbedUrl(OFFICIAL_VSL_URL)}&autoplay=1`;
  const thumbnailUrl = buildYouTubeThumbnailUrl(OFFICIAL_VSL_URL, thumbQuality);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#080808] pt-8 pb-12 sm:pt-12 sm:pb-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(239,21,45,0.18),transparent_72%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Value proposition + CTA */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#EF152D]">
              {HERO_CONTENT.eyebrow}
            </p>

            <h1 className="mt-2.5 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-extrabold leading-[1.14] tracking-tight text-white text-balance">
              {HERO_CONTENT.titleStart}
              <span className="text-[#EF152D]">{HERO_CONTENT.titleHighlight}</span>
            </h1>

            <p className="mt-3.5 max-w-xl mx-auto lg:mx-0 text-sm sm:text-base leading-relaxed text-zinc-300">
              {HERO_CONTENT.subtitle}
            </p>

            <div className="mt-6 flex flex-col items-center gap-2.5 lg:items-start">
              <div className="w-full">
                <PurchaseButton
                  href={checkoutUrl}
                  label={HERO_CONTENT.ctaLabel}
                  indicators={HERO_CONTENT.trustIndicators}
                  variant="dark-bg"
                  fullWidthOnDesktop
                />
              </div>
              <a
                href="#receber"
                className="inline-flex min-h-[40px] items-center justify-center text-xs sm:text-sm font-semibold text-zinc-300 underline decoration-zinc-600 underline-offset-4 transition-colors hover:text-white hover:decoration-[#EF152D]"
              >
                {HERO_CONTENT.secondaryCtaLabel}
              </a>
            </div>
          </div>

          {/* Right column: 16:9 Video Player without channel branding overlay before play */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/15 bg-[#121212] p-2 sm:p-3 shadow-[0_24px_70px_-20px_rgba(239,21,45,0.3)]">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#0A0A0C]">
                {isPlayingVideo ? (
                  <iframe
                    src={embedUrl}
                    title="Apresentação — Emagreça em 30 Dias"
                    className="absolute inset-0 h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsPlayingVideo(true)}
                    aria-label="Assistir ao vídeo do programa Emagreça em 30 Dias"
                    className="group relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0D0D10] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF152D]"
                  >
                    <img
                      src={thumbnailUrl}
                      alt="Capa do vídeo Emagreça em 30 Dias"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => {
                        if (thumbQuality === 'sddefault') {
                          setThumbQuality('hqdefault');
                        }
                      }}
                      className="absolute inset-0 h-full w-full object-cover scale-[1.02] transition-transform duration-300 group-hover:scale-[1.05]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-black/20 transition-colors duration-200 group-hover:bg-black/10"
                    />
                    <span className="relative z-10 inline-flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-[#EF152D] text-white shadow-[0_12px_30px_rgba(239,21,45,0.7)] transition-transform duration-200 group-hover:scale-105">
                      <Play className="h-6 w-6 sm:h-7 sm:w-7 translate-x-0.5 fill-current" aria-hidden="true" />
                    </span>
                  </button>
                )}
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-2 px-2 pb-0.5 text-xs text-zinc-400">
                <span>Vídeo explicativo da proposta</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
