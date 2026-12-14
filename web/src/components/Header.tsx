export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-paper/92 backdrop-blur-sm border-b border-line">
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between gap-6">
        <a href="#" className="flex items-center gap-2.5 text-ink" aria-label="Vozia inicio">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-cyan">
            <path d="M12 3v18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M7 7v10M17 7v10M3 10v4M21 10v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span className="font-display text-[1.35rem] tracking-tight leading-none pt-0.5">Vozia</span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-[0.9rem] text-slate">
          <a href="#tarifas" className="hover:text-ink transition-colors">Tarifas</a>
          <a href="#simulador" className="hover:text-ink transition-colors">Simulador</a>
          <a href="#panel" className="hover:text-ink transition-colors">Panel</a>
        </nav>
        <a
          href="#tarifas"
          className="inline-flex items-center justify-center h-10 px-5 rounded-[4px] bg-ink text-white text-[0.88rem] font-medium hover:bg-[#1e2d45] transition-colors"
        >
          Calcular coste
        </a>
      </div>
    </header>
  );
}
