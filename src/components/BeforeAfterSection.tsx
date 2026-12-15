import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, ImageIcon, X } from 'lucide-react';
import { BEFORE_AFTER_ITEMS, type BeforeAfterItem } from '../data/landingContent';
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
  return (
    <article className="group snap-start flex w-[270px] sm:w-[310px] shrink-0 flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#121212] transition-colors duration-150 hover:border-[#EF152D]">
      <div className="flex items-center justify-between border-b border-white/10 bg-[#181818] px-4 py-2.5 text-xs font-semibold text-zinc-300">
        <span className="font-display font-bold text-[#EF152D] tabular-nums">{item.index}</span>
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
            loading="lazy"
            decoding="async"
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
          className="pointer-events-none absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#080808]/80 text-white backdrop-blur-sm transition-colors group-hover:bg-[#EF152D]"
        >
          <Expand className="h-4 w-4" />
        </span>
      </button>

      <div className="grid grid-cols-2 border-t border-white/10 text-center font-display text-xs font-extrabold tracking-widest uppercase">
        <div className="border-r border-white/10 bg-[#181818] py-2.5 text-zinc-200">Antes</div>
        <div className="bg-[#EF152D] py-2.5 text-white">Depois</div>
      </div>
    </article>
  );
}

export function BeforeAfterSection() {
  const [selectedItem, setSelectedItem] = useState<BeforeAfterItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const scrollerRef = useRef<HTMLDivElement>(null);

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

  const scrollByStep = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) {
      return;
    }
    el.scrollBy({
      left: direction * 330,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="resultados"
      className="bg-[#080808] py-14 sm:py-20 text-white border-t border-white/10 overflow-hidden"
      aria-labelledby="antes-depois-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <ScrollReveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#EF152D]">
              Registros ilustrativos de hábitos
            </p>
            <h2
              id="antes-depois-heading"
              className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white text-balance"
            >
              Cada jornada tem o seu próprio ritmo.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-zinc-300">
              Exemplos visuais enviados no material. Deslize horizontalmente ou toque em uma imagem
              para ampliar.
            </p>
          </ScrollReveal>

          <div className="flex items-center gap-2 shrink-0 self-end">
            <button
              type="button"
              onClick={() => scrollByStep(-1)}
              aria-label="Rolar comparativos para a esquerda"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#121212] text-white transition-colors duration-150 hover:border-[#EF152D] hover:bg-[#EF152D]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByStep(1)}
              aria-label="Rolar comparativos para a direita"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#121212] text-white transition-colors duration-150 hover:border-[#EF152D] hover:bg-[#EF152D]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          role="region"
          aria-label="Galeria de registros ilustrativos"
          className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
        >
          {BEFORE_AFTER_ITEMS.map((item) => (
            <BeforeAfterCard
              key={item.id}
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
          ))}
        </div>

        <p className="mt-6 rounded-xl border border-white/10 bg-[#121212] px-4 py-3 text-xs sm:text-sm leading-relaxed text-zinc-400">
          Aviso de transparência: não representam promessa nem garantia de resultados físicos
          específicos; cada pessoa responde de maneira individual conforme seus hábitos, rotina e
          condições de saúde.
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
