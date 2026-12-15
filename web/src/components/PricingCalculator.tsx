"use client";

import { useMemo, useState } from "react";

const TIERS = [
  { upTo: 300, rate: 0.22, label: "Hasta 300 min" },
  { upTo: 1000, rate: 0.18, label: "Hasta 1.000 min" },
  { upTo: 3000, rate: 0.14, label: "Hasta 3.000 min" },
  { upTo: Infinity, rate: 0.11, label: "Más de 3.000 min" },
] as const;

function rateFor(minutes: number) {
  return TIERS.find((t) => minutes <= t.upTo) ?? TIERS[TIERS.length - 1];
}

function formatEur(value: number) {
  return value.toLocaleString("es-ES", { style: "currency", currency: "EUR" });
}

export function PricingCalculator() {
  const [minutes, setMinutes] = useState(600);
  const [agents, setAgents] = useState(1);

  const calc = useMemo(() => {
    const tier = rateFor(minutes);
    const minuteCost = minutes * tier.rate;
    const agentFee = agents * 29;
    const total = minuteCost + agentFee;
    const perCall = minutes > 0 ? (total / Math.max(1, Math.round(minutes / 3.5))).toFixed(2) : "0.00";
    return { tier, minuteCost, agentFee, total, perCall };
  }, [minutes, agents]);

  return (
    <section id="tarifas" className="border-b border-line scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-12 sm:py-16 md:py-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-[0.9rem] text-slate mb-4 flex items-center gap-3">
              <span className="inline-block w-6 h-px bg-cyan shrink-0" aria-hidden="true" />
              Tarifas claras
            </p>
            <h2 className="font-display text-[clamp(1.85rem,5vw,3rem)] leading-[1.12] tracking-[-0.02em] text-ink max-w-[28rem]">
              Paga por los minutos que tu agente habla.
            </h2>
            <p className="mt-5 text-[1rem] leading-[1.8] text-slate max-w-[28rem]">
              Sin permanencia ni paquetes opacos. El precio baja a medida que crece tu volumen. Ajusta los minutos y el número de agentes para ver tu coste mensual.
            </p>

            <div className="mt-8 sm:mt-10 space-y-3 text-[0.86rem] sm:text-[0.88rem]">
              {TIERS.map((t) => {
                const active = t === calc.tier;
                return (
                  <div
                    key={t.label}
                    className={`flex items-baseline justify-between gap-4 py-2.5 border-b ${
                      active ? "border-cyan text-ink" : "border-line text-slate"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`inline-block w-1.5 h-1.5 rounded-full shrink-0 ${active ? "bg-cyan" : "bg-line"}`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{t.label}</span>
                    </span>
                    <span className={`shrink-0 tabular-nums ${active ? "font-medium text-ink" : ""}`}>
                      {t.rate.toFixed(2)} €/min
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="mt-5 text-[0.8rem] text-slate/80 leading-relaxed max-w-[28rem]">
              Cada agente activo incluye una cuota de 29 €/mes (número, configuración y panel). Los minutos se facturan según el tramo total del mes.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-line rounded-lg p-5 sm:p-6 md:p-8">
              <div className="space-y-8">
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-3">
                    <label htmlFor="minutes" className="text-[0.9rem] font-medium text-ink">
                      Minutos al mes
                    </label>
                    <span className="font-display text-[1.6rem] sm:text-[1.75rem] text-ink tabular-nums leading-none">
                      {minutes.toLocaleString("es-ES")}
                    </span>
                  </div>
                  <input
                    id="minutes"
                    type="range"
                    min={50}
                    max={5000}
                    step={50}
                    value={minutes}
                    onChange={(e) => setMinutes(Number(e.target.value))}
                    className="w-full h-2 rounded-full appearance-none cursor-pointer bg-[#d7eaee] accent-[#06B6D4]"
                    aria-label="Minutos al mes"
                  />
                  <div className="mt-2 flex justify-between text-[0.75rem] text-slate/70">
                    <span>50</span>
                    <span>5.000</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-3">
                    <label htmlFor="agents" className="text-[0.9rem] font-medium text-ink">
                      Agentes activos
                    </label>
                    <span className="font-display text-[1.6rem] sm:text-[1.75rem] text-ink tabular-nums leading-none">
                      {agents}
                    </span>
                  </div>
                  <input
                    id="agents"
                    type="range"
                    min={1}
                    max={10}
                    step={1}
                    value={agents}
                    onChange={(e) => setAgents(Number(e.target.value))}
                    className="w-full h-2 rounded-full appearance-none cursor-pointer bg-[#d7eaee] accent-[#06B6D4]"
                    aria-label="Número de agentes"
                  />
                  <div className="mt-2 flex justify-between text-[0.75rem] text-slate/70">
                    <span>1</span>
                    <span>10</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-7 border-t border-line">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 text-[0.88rem]">
                  <div>
                    <p className="text-slate">Tarifa aplicada</p>
                    <p className="mt-1 text-ink font-medium tabular-nums">{calc.tier.rate.toFixed(2)} € / min</p>
                  </div>
                  <div>
                    <p className="text-slate">Coste por minutos</p>
                    <p className="mt-1 text-ink font-medium tabular-nums">{formatEur(calc.minuteCost)}</p>
                  </div>
                  <div>
                    <p className="text-slate">Cuota de agentes ({agents})</p>
                    <p className="mt-1 text-ink font-medium tabular-nums">{formatEur(calc.agentFee)}</p>
                  </div>
                  <div>
                    <p className="text-slate">Coste estimado por llamada</p>
                    <p className="mt-1 text-ink font-medium tabular-nums">~{calc.perCall} €</p>
                  </div>
                </div>

                <div className="mt-7 bg-ink text-white rounded-md px-5 py-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                  <div>
                    <p className="text-[0.8rem] text-white/60">Total mensual estimado</p>
                    <p className="mt-1 font-display text-[2rem] sm:text-[2.2rem] leading-none tracking-tight tabular-nums">
                      {formatEur(calc.total)}
                    </p>
                  </div>
                  <p className="text-[0.8rem] text-white/55 max-w-[16rem] sm:text-right leading-relaxed">
                    Estimación orientativa. El coste real depende de la duración de cada llamada.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
