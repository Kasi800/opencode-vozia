"use client";

import { useState } from "react";

const NAV = [
  { href: "#tarifas", label: "Tarifas" },
  { href: "#simulador", label: "Simulador" },
  { href: "#panel", label: "Panel" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-sm border-b border-line">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="h-16 flex items-center justify-between gap-4">
          <a
            href="#"
            className="flex items-center gap-2.5 text-ink shrink-0"
            aria-label="Vozia inicio"
            onClick={() => setOpen(false)}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="text-cyan"
            >
              <path d="M12 3v18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path
                d="M7 7v10M17 7v10M3 10v4M21 10v4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-display text-[1.35rem] tracking-tight leading-none pt-0.5">
              Vozia
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-[0.9rem] text-slate">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-ink transition-colors">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="#tarifas"
              className="inline-flex items-center justify-center h-10 px-4 sm:px-5 rounded-[4px] bg-ink !text-white text-[0.84rem] sm:text-[0.88rem] font-medium hover:bg-[#1e2d45] transition-colors whitespace-nowrap"
            >
              Calcular coste
            </a>
            <button
              type="button"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[4px] border border-line text-ink hover:border-ink/30 transition-colors"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                {open ? (
                  <path
                    d="M6 6l12 12M18 6 6 18"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M4 7h16M4 12h16M4 17h16"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-nav"
            className="md:hidden border-t border-line py-3 flex flex-col"
            aria-label="Navegación principal"
          >
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="py-2.5 text-[0.92rem] text-slate hover:text-ink transition-colors"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
