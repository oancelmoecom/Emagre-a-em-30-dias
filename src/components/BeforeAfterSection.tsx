import { useEffect, useState } from 'react';
import { Expand, ImageIcon, X } from 'lucide-react';
import { BEFORE_AFTER_ITEMS, type BeforeAfterItem } from '../data/landingContent';
import { InteractiveLoopTrack } from './InteractiveLoopTrack';
import { ScrollReveal } from './ScrollReveal';

function BeforeAfterCard({
  item,
  hasFailed,
  onImageError,
  onSelect,
}: {
  item: BeforeAfterItem;
  hasFailed: boolean;
  onImageError: () => void;
  onSelect: () => void;
}) {
  const cardSurface: Record<BeforeAfterItem['variant'], string> = {
    'crimson-split': 'border-[#EF152D]/50 bg-[#121212]',
    'obsidian-frame': 'border-white/20 bg-[#0D0D0D]',
    'editorial-bar': 'border-white/15 bg-[#151515]',
    'contrast-edge': 'border-zinc-700 bg-[#111111]',
    'athletic-tag': 'border-[#EF152D]/35 bg-[#141414]',
  };

  const labelStyle: Record<
    BeforeAfterItem['variant'],
    { before: string; after: string; header: string }
  > = {
    'crimson-split': {
      header: 'bg-[#181818] text-zinc-300',
      before: 'bg-[#1D1D1F] text-zinc-200',
      after: 'bg-[#EF152D] text-white',
    },
    'obsidian-frame': {
      header: 'bg-black text-zinc-400',
      before: 'bg-white text-[#080808]',
      after: 'bg-[#EF152D] text-white',
    },
    'editorial-bar': {
      header: 'bg-[#EF152D] text-white',
      before: 'bg-[#18181B] text-zinc-300 border-r border-white/10',
      after: 'bg-[#080808] text-[#EF152D]',
    },
    'contrast-edge': {
      header: 'bg-[#121212] text-zinc-300',
      before: 'bg-zinc-900 text-zinc-300 border-r border-white/15',
      after: 'bg-white text-[#080808]',
    },
    'athletic-tag': {
      header: 'bg-[#19191B] text-white',
      before: 'bg-[#080808] text-zinc-300 border-r border-white/10',
      after: 'bg-[#EF152D] text-white',
    },
  };

  const styles = labelStyle[item.variant];

  return (
    <article
      className={`group flex w-[285px] sm:w-[340px] shrink-0 flex-col overflow-hidden rounded-2xl border ${cardSurface[item.variant]} transition-colors duration-150 hover:border-[#EF152D]`}
    >
      <div
        className={`flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs font-semibold ${styles.header}`}
      >
        <span className="font-display font-bold tabular-nums">{item.index}</span>
        <span>{item.caption}</span>
      </div>

      <button
        type="button"
        onClick={onSelect}
        aria-label={`Ampliar foto comparativa ${item.index}: ${item.caption}`}
        className="relative aspect-[4/4.1] w-full overflow-hidden bg-[#181818] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF152D]"
      >
        {hasFailed ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#161616] to-[#0D0D0D] p-6 text-center text-zinc-400">
            <ImageIcon className="h-8 w-8 text-[#EF152D]" aria-hidden="true" />
            <span className="text-xs font-medium">{item.caption}</span>
          </div>
        ) : (
          <img
            src={item.imageSrc}
            alt={item.alt}
            draggable={false}
            referrerPolicy="no-referrer"
            onError={onImageError}
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-white/40"
        />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#080808]/75 text-white backdrop-blur-sm transition-colors group-hover:bg-[#EF152D]"
        >
          <Expand className="h-4 w-4" />
        </span>
      </button>

      <div className="grid grid-cols-2 border-t border-white/10 text-center font-display text-xs font-extrabold tracking-widest uppercase">
        <div className={`py-2.5 ${styles.before}`}>Antes</div>
        <div className={`py-2.5 ${styles.after}`}>Depois</div>
      </div>
    </article>
  );
}

export function BeforeAfterSection() {
  const [selectedItem, setSelectedItem] = useState<BeforeAfterItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedItem) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  return (
    <section
      id="resultados"
      className="bg-[#080808] py-16 sm:py-24 text-white border-t border-white/10 overflow-hidden"
      aria-labelledby="antes-depois-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#EF152D]">
            Histórias reais de constância
          </p>
          <h2
            id="antes-depois-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance"
          >
            Cada jornada começa com uma decisão.
          </h2>
          <p className="mt-3 text-base sm:text-lg leading-relaxed text-zinc-300">
            Veja histórias de evolução e transformação de mulheres que colocaram novos hábitos em
            prática. Arraste para os lados para explorar.
          </p>
        </ScrollReveal>
      </div>

      <ScrollReveal delay={0.08}>
        <InteractiveLoopTrack
          items={BEFORE_AFTER_ITEMS}
          ariaLabel="comparativos de antes e depois"
          edgeFadeColor="#080808"
          controlsVariant="dark"
          speedPxPerSec={38}
          getKey={(item, copyIdx, itemIdx) => `${item.id}-${copyIdx}-${itemIdx}`}
          renderItem={(item) => (
            <BeforeAfterCard
              item={item}
              hasFailed={Boolean(failedImages[item.id])}
              onImageError={() =>
                setFailedImages((prev) => ({
                  ...prev,
                  [item.id]: true,
                }))
              }
              onSelect={() => setSelectedItem(item)}
            />
          )}
        />
      </ScrollReveal>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="mt-8 text-xs sm:text-sm leading-relaxed text-zinc-400">
          Registros reais divulgados com autorização. Cada corpo responde no seu próprio ritmo e os
          resultados podem variar de pessoa para pessoa conforme a aplicação individual dos hábitos.
        </p>
      </div>

      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada — ${selectedItem.caption}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#121212]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <p className="text-sm font-semibold text-white">
                {selectedItem.index} · {selectedItem.caption}
              </p>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Fechar visualização ampliada"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-300 hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex max-h-[calc(90vh-110px)] items-center justify-center bg-[#080808] p-3">
              <img
                src={selectedItem.imageSrc}
                alt={selectedItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-auto rounded-lg object-contain"
              />
            </div>
            <div className="grid grid-cols-2 border-t border-white/10 text-center font-display text-xs font-extrabold tracking-widest uppercase">
              <div className="bg-[#181818] py-2.5 text-zinc-200">Antes</div>
              <div className="bg-[#EF152D] py-2.5 text-white">Depois</div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
