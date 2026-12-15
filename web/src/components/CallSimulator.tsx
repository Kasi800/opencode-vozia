"use client";

import { useEffect, useRef, useState } from "react";

type Line = { from: "caller" | "agent"; text: string };
type Scenario = {
  id: string;
  label: string;
  negocio: string;
  contexto: string;
  lines: Line[];
  outcome: string;
};

const SCENARIOS: Scenario[] = [
  {
    id: "dental",
    label: "Clínica dental",
    negocio: "Clínica Dental Sonrisa Viva",
    contexto: "Un paciente llama con dolor y necesita una cita urgente.",
    lines: [
      { from: "agent", text: "Clínica Dental Sonrisa Viva, buenos días. Soy el asistente de voz de la clínica. ¿En qué puedo ayudarle?" },
      { from: "caller", text: "Hola, me duele mucho una muela desde ayer y necesito que me vean cuanto antes." },
      { from: "agent", text: "Siento que tenga dolor. Para encontrarle el hueco más pronto posible, ¿prefiere venir hoy por la tarde o mañana por la mañana?" },
      { from: "caller", text: "Hoy por la tarde, si puede ser." },
      { from: "agent", text: "Tengo disponible hoy a las 16:30 con la doctora Martín. ¿Le va bien ese horario?" },
      { from: "caller", text: "Sí, perfecto." },
      { from: "agent", text: "Queda reservada su cita de urgencia hoy a las 16:30. ¿A qué nombre la registro?" },
      { from: "caller", text: "A nombre de Laura Pérez." },
      { from: "agent", text: "Listo, Laura. Cita confirmada para hoy a las 16:30. Recibirá un mensaje de confirmación en este número. Que se mejore." },
    ],
    outcome: "Cita de urgencia agendada y registrada en el panel.",
  },
  {
    id: "legal",
    label: "Despacho de abogados",
    negocio: "Bufete Jurídico García & Asociados",
    contexto: "Un trabajador llama tras recibir una carta de despido.",
    lines: [
      { from: "agent", text: "Bufete García y Asociados, buenas tardes. Le atiende el asistente virtual del despacho. ¿En qué puedo ayudarle?" },
      { from: "caller", text: "Me acaban de despedir y me han dado una carta. Quiero saber si puedo reclamar." },
      { from: "agent", text: "Entiendo la situación. Un abogado laboralista puede revisar su carta y explicarle las opciones. ¿Cuándo recibió la carta?" },
      { from: "caller", text: "Hoy mismo." },
      { from: "agent", text: "Es importante actuar pronto porque los plazos son cortos. Puedo agendarle una cita de revisión mañana a las 10:00. ¿Le encaja?" },
      { from: "caller", text: "Sí, a las 10:00 está bien." },
      { from: "agent", text: "Perfecto. ¿Me indica su nombre para reservar la cita?" },
      { from: "caller", text: "Carlos Ruiz." },
      { from: "agent", text: "Cita reservada, Carlos, mañana a las 10:00 con el área laboral. Traiga la carta de despido y su contrato si lo tiene. Le enviaremos la confirmación." },
    ],
    outcome: "Cita de asesoría agendada y registrada en el panel.",
  },
];

export function CallSimulator() {
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id);
  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];
  const [visibleCount, setVisibleCount] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [done, setDone] = useState(false);
  const timerRef = useRef<number | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const reset = (nextId?: string) => {
    clearTimer();
    if (nextId) setScenarioId(nextId);
    setVisibleCount(0);
    setPlaying(false);
    setDone(false);
  };

  useEffect(() => {
    return () => clearTimer();
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (visibleCount >= scenario.lines.length) {
      return;
    }
    const current = scenario.lines[visibleCount];
    const delay = Math.min(2600, 900 + current.text.length * 18);
    timerRef.current = window.setTimeout(() => {
      setVisibleCount((c) => {
        const next = c + 1;
        if (next >= scenario.lines.length) {
          setPlaying(false);
          setDone(true);
        }
        return next;
      });
    }, delay);
    return () => clearTimer();
  }, [playing, visibleCount, scenario]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [visibleCount]);

  const start = () => {
    if (done) {
      setVisibleCount(0);
      setDone(false);
    }
    setPlaying(true);
  };

  const pause = () => {
    clearTimer();
    setPlaying(false);
  };

  const shown = scenario.lines.slice(0, visibleCount);
  const progress = scenario.lines.length === 0 ? 0 : (visibleCount / scenario.lines.length) * 100;

  return (
    <section id="simulador" className="border-b border-line bg-white scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-12 sm:py-16 md:py-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-[0.9rem] text-slate mb-4 flex items-center gap-3">
              <span className="inline-block w-6 h-px bg-cyan shrink-0" aria-hidden="true" />
              Simulador
            </p>
            <h2 className="font-display text-[clamp(1.85rem,5vw,3rem)] leading-[1.12] tracking-[-0.02em] text-ink max-w-[22rem]">
              Así suena una llamada atendida por Vozia.
            </h2>
            <p className="mt-5 text-[1rem] leading-[1.8] text-slate max-w-[26rem]">
              Elige un escenario y reproduce la conversación. El agente entiende el motivo, responde con contexto y cierra con una acción concreta.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2" role="radiogroup" aria-label="Escenario">
              {SCENARIOS.map((s) => {
                const active = s.id === scenario.id;
                return (
                  <button
                    key={s.id}
                    role="radio"
                    aria-checked={active}
                    onClick={() => reset(s.id)}
                    className={`w-full text-left px-4 py-3 rounded-md border transition-colors ${
                      active
                        ? "border-cyan bg-mist text-ink"
                        : "border-line bg-transparent text-slate hover:border-ink/25 hover:text-ink"
                    }`}
                  >
                    <span className="block text-[0.92rem] font-medium">{s.label}</span>
                    <span className="block text-[0.8rem] mt-0.5 opacity-80 leading-snug">{s.negocio}</span>
                  </button>
                );
              })}
            </div>

            <p className="mt-6 text-[0.82rem] text-slate/80 leading-relaxed max-w-[26rem]">
              {scenario.contexto}
            </p>
          </div>

          <div className="lg:col-span-8 min-w-0">
            <div className="border border-line rounded-lg bg-paper overflow-hidden">
              <div className="px-4 sm:px-5 py-4 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`inline-block w-2 h-2 rounded-full shrink-0 ${
                      playing ? "bg-cyan" : done ? "bg-ink/30" : "bg-[#cbd5c9]"
                    }`}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-[0.88rem] font-medium text-ink truncate">{scenario.negocio}</p>
                    <p className="text-[0.75rem] text-slate">
                      {playing ? "Reproduciendo conversación" : done ? "Llamada finalizada" : "Lista para reproducir"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  {!playing ? (
                    <button
                      onClick={start}
                      className="inline-flex items-center gap-2 h-9 px-4 rounded-[4px] bg-ink text-white text-[0.82rem] font-medium hover:bg-[#1e2d45] transition-colors"
                    >
                      <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor" aria-hidden="true">
                        <path d="M1 1l8 5-8 5V1z" />
                      </svg>
                      {done ? "Repetir" : visibleCount > 0 ? "Continuar" : "Reproducir"}
                    </button>
                  ) : (
                    <button
                      onClick={pause}
                      className="inline-flex items-center gap-2 h-9 px-4 rounded-[4px] border border-ink/25 text-ink text-[0.82rem] hover:border-ink/60 transition-colors"
                    >
                      <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor" aria-hidden="true">
                        <rect x="1" y="1" width="2.5" height="10" />
                        <rect x="6.5" y="1" width="2.5" height="10" />
                      </svg>
                      Pausar
                    </button>
                  )}
                  <button
                    onClick={() => reset()}
                    className="inline-flex items-center h-9 px-3 sm:px-4 rounded-[4px] text-slate text-[0.82rem] hover:text-ink transition-colors"
                  >
                    Reiniciar
                  </button>
                </div>
              </div>

              <div className="h-1 bg-[#e6eff1]" aria-hidden="true">
                <div className="h-full bg-cyan transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>

              <div ref={listRef} className="p-4 sm:p-5 md:p-6 min-h-[300px] sm:min-h-[340px] max-h-[420px] overflow-y-auto space-y-4">
                {shown.length === 0 ? (
                  <div className="min-h-[260px] sm:min-h-[300px] flex items-center justify-center text-center px-4">
                    <p className="text-[0.9rem] text-slate/70 max-w-[20rem] leading-relaxed">
                      Pulsa reproducir para escuchar cómo el agente gestiona la llamada paso a paso.
                    </p>
                  </div>
                ) : (
                  shown.map((line, i) => {
                    const isAgent = line.from === "agent";
                    return (
                      <div
                        key={i}
                        className={`reveal-line flex ${isAgent ? "justify-start" : "justify-end"}`}
                      >
                        <div className="max-w-[92%] sm:max-w-[85%] md:max-w-[75%] min-w-0">
                          <p className={`text-[0.72rem] mb-1.5 ${isAgent ? "text-slate" : "text-slate text-right"}`}>
                            {isAgent ? "Agente Vozia" : "Persona que llama"}
                          </p>
                          <div
                            className={`px-4 py-3 rounded-lg text-[0.88rem] sm:text-[0.9rem] leading-[1.7] ${
                              isAgent
                                ? "bg-ink text-white/90 rounded-tl-[2px]"
                                : "bg-mist text-ink border border-[#cfe7eb] rounded-tr-[2px]"
                            }`}
                          >
                            {line.text}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="px-4 sm:px-5 py-4 border-t border-line bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
                <p className="text-[0.78rem] text-slate">
                  {visibleCount} de {scenario.lines.length} intervenciones
                </p>
                {done && (
                  <p className="text-[0.8rem] text-ink flex items-start sm:items-center gap-2">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan shrink-0 mt-1.5 sm:mt-0" aria-hidden="true" />
                    <span>{scenario.outcome}</span>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
