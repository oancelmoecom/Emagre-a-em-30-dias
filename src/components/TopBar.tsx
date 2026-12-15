interface TopBarProps {
  checkoutUrl: string;
}

export function TopBar({ checkoutUrl }: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-white/10 bg-[#080808]/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className="font-display text-base sm:text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          Emagreça em <span className="text-[#EF152D]">30 Dias</span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center md:gap-4 lg:gap-6 text-sm font-medium text-zinc-300"
        >
          <a
            href="#receber"
            className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            O que inclui
          </a>
          <a
            href="#beneficios"
            className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Benefícios
          </a>
          <a
            href="#resultados"
            className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Registros
          </a>
          <a
            href="#oferta"
            className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Oferta
          </a>
          <a
            href="#faq"
            className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Dúvidas
          </a>
        </nav>

        <div className="shrink-0">
          <a
            href={checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#EF152D] px-4 py-2 font-display text-xs sm:text-sm font-bold text-white transition-colors duration-150 hover:bg-[#D41026] whitespace-nowrap shrink-0"
          >
            Garantir acesso
          </a>
        </div>
      </div>
    </header>
  );
}
