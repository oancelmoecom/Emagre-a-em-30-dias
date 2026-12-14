import { MARQUEE_BANNER_ITEMS } from '../data/landingContent';

export function MarqueeBanner() {
  const repeatedItems = [...MARQUEE_BANNER_ITEMS, ...MARQUEE_BANNER_ITEMS];

  return (
    <div
      className="marquee-group overflow-hidden border-y border-white/15 bg-[#EF152D] py-3 text-white select-none"
      aria-label="Aviso de oportunidade Emagreça em 30 Dias"
    >
      <div className="animate-marquee-fast flex items-center">
        {repeatedItems.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex shrink-0 items-center">
            <span className="px-6 font-display text-xs sm:text-sm font-extrabold uppercase tracking-wider whitespace-nowrap">
              {item}
            </span>
            <span aria-hidden="true" className="text-white/60 text-xs">
              /
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
