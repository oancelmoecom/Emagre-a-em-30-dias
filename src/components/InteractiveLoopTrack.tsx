import { type ReactNode, useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface InteractiveLoopTrackProps<T> {
  items: T[];
  getKey: (item: T, copyIndex: number, itemIndex: number) => string;
  renderItem: (item: T, itemIndex: number) => ReactNode;
  speedPxPerSec?: number;
  edgeFadeColor?: string;
  ariaLabel: string;
  controlsVariant?: 'dark' | 'light';
}

export function InteractiveLoopTrack<T>({
  items,
  getKey,
  renderItem,
  speedPxPerSec = 42,
  edgeFadeColor = '#080808',
  ariaLabel,
  controlsVariant = 'dark',
}: InteractiveLoopTrackProps<T>) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const pausedUntilRef = useRef<number>(0);
  const isHoveredRef = useRef<boolean>(false);
  const isPointerDownRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const dragStartScrollLeftRef = useRef<number>(0);
  const didDragRef = useRef<boolean>(false);

  const getSetWidth = useCallback(() => {
    const el = scrollerRef.current;
    if (!el || el.scrollWidth <= 0) {
      return 0;
    }
    return el.scrollWidth / 3;
  }, []);

  const recenterIfNeeded = useCallback(() => {
    const el = scrollerRef.current;
    const setWidth = getSetWidth();
    if (!el || setWidth <= 0) {
      return;
    }
    if (el.scrollLeft < setWidth * 0.5) {
      el.scrollLeft += setWidth;
    } else if (el.scrollLeft >= setWidth * 1.5) {
      el.scrollLeft -= setWidth;
    }
  }, [getSetWidth]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) {
      return;
    }

    const initPosition = () => {
      const setWidth = getSetWidth();
      if (setWidth > 0 && el.scrollLeft === 0) {
        el.scrollLeft = setWidth;
      }
    };

    initPosition();
    const rafInit = requestAnimationFrame(initPosition);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return () => cancelAnimationFrame(rafInit);
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const isPaused =
        isHoveredRef.current ||
        isPointerDownRef.current ||
        now < pausedUntilRef.current;

      if (!isPaused && el) {
        el.scrollLeft += speedPxPerSec * dt;
        recenterIfNeeded();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafInit);
      cancelAnimationFrame(rafId);
    };
  }, [getSetWidth, recenterIfNeeded, speedPxPerSec]);

  const pauseBriefly = (durationMs = 1200) => {
    pausedUntilRef.current = performance.now() + durationMs;
  };

  const handleScroll = () => {
    recenterIfNeeded();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) {
      pauseBriefly(1400);
      return;
    }
    const el = scrollerRef.current;
    if (!el) {
      return;
    }
    isPointerDownRef.current = true;
    didDragRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartScrollLeftRef.current = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDownRef.current || e.pointerType !== 'mouse') {
      return;
    }
    const el = scrollerRef.current;
    if (!el) {
      return;
    }
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 5) {
      didDragRef.current = true;
    }
    el.scrollLeft = dragStartScrollLeftRef.current - dx;
    recenterIfNeeded();
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDownRef.current) {
      return;
    }
    isPointerDownRef.current = false;
    pauseBriefly(1100);
    const el = scrollerRef.current;
    if (el && el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
    window.setTimeout(() => {
      didDragRef.current = false;
    }, 50);
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (didDragRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const stepBy = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) {
      return;
    }
    pauseBriefly(1600);
    el.scrollBy({
      left: direction * 340,
      behavior: 'smooth',
    });
  };

  const arrowBtnClass =
    controlsVariant === 'dark'
      ? 'border-white/15 bg-[#121212] text-white hover:border-[#EF152D] hover:bg-[#EF152D]'
      : 'border-zinc-200 bg-white text-[#080808] hover:border-[#EF152D] hover:bg-[#EF152D] hover:text-white';

  const copies = [0, 1, 2];

  return (
    <div className="relative mt-8">
      <div className="mx-auto mb-4 flex max-w-6xl items-center justify-end gap-2 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => stepBy(-1)}
          aria-label={`Rolar ${ariaLabel} para a esquerda`}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors duration-150 ${arrowBtnClass}`}
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => stepBy(1)}
          aria-label={`Rolar ${ariaLabel} para a direita`}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors duration-150 ${arrowBtnClass}`}
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="relative w-full">
        <div
          aria-hidden="true"
          style={{
            background: `linear-gradient(to right, ${edgeFadeColor}, transparent)`,
          }}
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 sm:w-16"
        />
        <div
          aria-hidden="true"
          style={{
            background: `linear-gradient(to left, ${edgeFadeColor}, transparent)`,
          }}
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 sm:w-16"
        />

        <div
          ref={scrollerRef}
          role="region"
          aria-label={ariaLabel}
          onScroll={handleScroll}
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
            pauseBriefly(400);
          }}
          onTouchStart={() => {
            pauseBriefly(2000);
          }}
          onTouchEnd={() => {
            pauseBriefly(1200);
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onClickCapture={handleClickCapture}
          className="no-scrollbar flex overflow-x-auto cursor-grab active:cursor-grabbing select-none touch-pan-x"
        >
          {copies.map((copyIndex) => (
            <div key={copyIndex} className="flex shrink-0 gap-5 pr-5">
              {items.map((item, itemIndex) => (
                <div key={getKey(item, copyIndex, itemIndex)} className="shrink-0">
                  {renderItem(item, itemIndex)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
