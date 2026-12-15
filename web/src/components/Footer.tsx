export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-8 sm:py-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2.5 text-ink mb-3">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-cyan shrink-0">
              <path d="M12 3v18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M7 7v10M17 7v10M3 10v4M21 10v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span className="font-display text-[1.2rem] tracking-tight">Vozia</span>
          </div>
          <p className="text-[0.84rem] text-slate max-w-[28rem] leading-relaxed">
            Agentes virtuales de voz para negocios que no quieren perder ninguna llamada.
          </p>
        </div>
        <div className="text-[0.78rem] text-slate/80 md:text-right space-y-1 leading-relaxed">
          <p>Paleta: azul marino #0F172A · cian #06B6D4</p>
          <p>Demo local · datos en <span className="font-mono text-[0.95em]">./data/vozia.db</span></p>
        </div>
      </div>
    </footer>
  );
}
