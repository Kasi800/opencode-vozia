"use client";

import { useMemo, useState } from "react";

export type CallRow = {
  id: number;
  empresa_cliente: string;
  telefono_origen: string;
  motivo: string;
  cita_agendada: number;
  transcripcion: string | null;
  fecha: string;
};

export type FaqRow = {
  id: number;
  pregunta: string;
  respuesta: string;
  categoria: string;
  creada_en: string;
};

function formatDate(value: string) {
  const d = new Date(value.replace(" ", "T"));
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleString("es-ES", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function Dashboard({
  initialCalls,
  initialFaqs,
}: {
  initialCalls: CallRow[];
  initialFaqs: FaqRow[];
}) {
  const [calls, setCalls] = useState<CallRow[]>(initialCalls);
  const [faqs, setFaqs] = useState<FaqRow[]>(initialFaqs);
  const [filter, setFilter] = useState<"todas" | "agendada" | "pendiente">("todas");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(initialCalls[0]?.id ?? null);

  const [pregunta, setPregunta] = useState("");
  const [respuesta, setRespuesta] = useState("");
  const [categoria, setCategoria] = useState("General");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveOk, setSaveOk] = useState(false);

  const filteredCalls = useMemo(() => {
    return calls.filter((c) => {
      if (filter === "agendada" && !c.cita_agendada) return false;
      if (filter === "pendiente" && c.cita_agendada) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${c.empresa_cliente} ${c.motivo} ${c.telefono_origen}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [calls, filter, query]);

  const selected = calls.find((c) => c.id === selectedId) ?? filteredCalls[0] ?? null;

  async function refreshCalls() {
    const res = await fetch("/api/calls", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      setCalls(data.calls ?? []);
    }
  }

  async function handleAddFaq(e: React.FormEvent) {
    e.preventDefault();
    setSaveError(null);
    setSaveOk(false);
    const p = pregunta.trim();
    const r = respuesta.trim();
    if (!p || !r) {
      setSaveError("Escribe una pregunta y una respuesta.");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/faqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pregunta: p, respuesta: r, categoria: categoria.trim() || "General" }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "No se pudo guardar.");
      }
      setFaqs((prev) => [data.faq, ...prev]);
      setPregunta("");
      setRespuesta("");
      setCategoria("General");
      setSaveOk(true);
      window.setTimeout(() => setSaveOk(false), 2500);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "No se pudo guardar.");
    } finally {
      setSaving(false);
    }
  }

  const total = calls.length;
  const agendadas = calls.filter((c) => c.cita_agendada).length;
  const pendientes = total - agendadas;

  return (
    <section id="panel" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-12 sm:py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-[40rem]">
            <p className="text-[0.9rem] text-slate mb-4 flex items-center gap-3">
              <span className="inline-block w-6 h-px bg-cyan shrink-0" aria-hidden="true" />
              Panel de operaciones
            </p>
            <h2 className="font-display text-[clamp(1.85rem,5vw,3rem)] leading-[1.12] tracking-[-0.02em] text-ink">
              Cada llamada, registrada. Cada respuesta, a mano.
            </h2>
            <p className="mt-5 text-[1rem] leading-[1.8] text-slate max-w-[36rem]">
              Este panel lee las llamadas desde la base de datos local <span className="font-mono text-[0.88em] text-ink/80">./data/vozia.db</span>. Aquí también puedes añadir preguntas frecuentes para que el agente sepa cómo responder.
            </p>
          </div>
          <button
            onClick={refreshCalls}
            className="self-start inline-flex items-center gap-2 min-h-10 px-4 rounded-[4px] border border-line text-[0.84rem] text-slate hover:text-ink hover:border-ink/25 transition-colors bg-white"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M20 7v5h-5M4 17v-5h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M20 12a8 8 0 0 0-13.66-5.66L4 9m0 3a8 8 0 0 0 13.66 5.66L20 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Actualizar llamadas
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-line border border-line rounded-lg overflow-hidden mb-8">
          <div className="bg-white px-5 py-5">
            <p className="text-[0.78rem] text-slate mb-2">Llamadas registradas</p>
            <p className="font-display text-[1.85rem] sm:text-[2rem] leading-none text-ink tabular-nums">{total}</p>
          </div>
          <div className="bg-white px-5 py-5">
            <p className="text-[0.78rem] text-slate mb-2">Con cita agendada</p>
            <p className="font-display text-[1.85rem] sm:text-[2rem] leading-none text-ink tabular-nums">{agendadas}</p>
          </div>
          <div className="bg-white px-5 py-5">
            <p className="text-[0.78rem] text-slate mb-2">Pendientes de confirmar</p>
            <p className="font-display text-[1.85rem] sm:text-[2rem] leading-none text-ink tabular-nums">{pendientes}</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-7 min-w-0">
            <div className="bg-white border border-line rounded-lg overflow-hidden">
              <div className="px-4 sm:px-5 py-4 border-b border-line flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                <div className="flex items-center gap-2 flex-wrap">
                  {(["todas", "agendada", "pendiente"] as const).map((f) => {
                    const active = filter === f;
                    const label = f === "todas" ? "Todas" : f === "agendada" ? "Con cita" : "Pendientes";
                    return (
                      <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`h-8 px-3 rounded-[4px] text-[0.78rem] transition-colors ${
                          active ? "bg-ink text-white" : "text-slate hover:text-ink hover:bg-paper"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
                <label className="block w-full sm:w-auto">
                  <span className="sr-only">Buscar llamada</span>
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Buscar por empresa o motivo..."
                    className="h-10 sm:h-9 w-full sm:w-64 px-3 rounded-[4px] border border-line bg-paper text-[0.82rem] placeholder:text-slate/55 focus:border-cyan"
                  />
                </label>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-[0.84rem] min-w-[640px]">
                  <thead>
                    <tr className="border-b border-line text-slate text-[0.76rem]">
                      <th className="font-medium px-4 sm:px-5 py-3">Empresa</th>
                      <th className="font-medium px-4 py-3">Motivo</th>
                      <th className="font-medium px-4 py-3">Fecha</th>
                      <th className="font-medium px-4 py-3">Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCalls.map((c) => {
                      const active = selected?.id === c.id;
                      return (
                        <tr
                          key={c.id}
                          onClick={() => setSelectedId(c.id)}
                          className={`border-b border-line last:border-b-0 cursor-pointer transition-colors ${
                            active ? "bg-mist" : "hover:bg-paper"
                          }`}
                        >
                          <td className="px-4 sm:px-5 py-3.5 align-top">
                            <p className="text-ink font-medium leading-snug">{c.empresa_cliente}</p>
                            <p className="text-[0.75rem] text-slate mt-0.5">{c.telefono_origen}</p>
                          </td>
                          <td className="px-4 py-3.5 text-slate align-top leading-snug">{c.motivo}</td>
                          <td className="px-4 py-3.5 text-slate align-top whitespace-nowrap">{formatDate(c.fecha)}</td>
                          <td className="px-4 py-3.5 align-top">
                            <span
                              className={`inline-flex items-center gap-1.5 text-[0.74rem] whitespace-nowrap ${
                                c.cita_agendada ? "text-[#0a7a6a]" : "text-[#9a6700]"
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${c.cita_agendada ? "bg-[#0a9a85]" : "bg-[#d4a017]"}`}
                                aria-hidden="true"
                              />
                              {c.cita_agendada ? "Cita agendada" : "Pendiente"}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                    {filteredCalls.length === 0 && (
                      <tr>
                        <td colSpan={4} className="px-5 py-10 text-center text-slate text-[0.88rem]">
                          No hay llamadas que coincidan con el filtro.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-4 bg-white border border-line rounded-lg p-4 sm:p-5">
              <p className="text-[0.76rem] text-slate mb-2">Transcripción de la llamada seleccionada</p>
              {selected ? (
                <div>
                  <p className="text-[0.9rem] font-medium text-ink mb-1">{selected.empresa_cliente}</p>
                  <p className="text-[0.78rem] text-slate mb-3">{formatDate(selected.fecha)} · {selected.telefono_origen}</p>
                  <p className="text-[0.88rem] leading-[1.75] text-slate">
                    {selected.transcripcion || "Sin transcripción registrada."}
                  </p>
                </div>
              ) : (
                <p className="text-[0.88rem] text-slate">Selecciona una llamada para ver su transcripción.</p>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0">
            <div className="bg-ink text-white rounded-lg p-5 sm:p-6">
              <p className="text-[0.76rem] text-cyan mb-2">Base de conocimientos</p>
              <h3 className="font-display text-[1.45rem] sm:text-[1.6rem] leading-[1.15] tracking-[-0.01em] mb-2">
                Añadir una pregunta frecuente
              </h3>
              <p className="text-[0.84rem] text-white/65 leading-relaxed mb-6">
                Guarda respuestas que el agente podrá usar cuando reciba consultas habituales.
              </p>

              <form onSubmit={handleAddFaq} className="space-y-4">
                <div>
                  <label htmlFor="faq-categoria" className="block text-[0.78rem] text-white/70 mb-1.5">
                    Categoría
                  </label>
                  <input
                    id="faq-categoria"
                    type="text"
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}
                    placeholder="General, Citas, Precios..."
                    className="w-full h-10 px-3 rounded-[4px] bg-white/8 border border-white/15 text-[0.88rem] text-white placeholder:text-white/30 focus:border-cyan"
                  />
                </div>
                <div>
                  <label htmlFor="faq-pregunta" className="block text-[0.78rem] text-white/70 mb-1.5">
                    Pregunta
                  </label>
                  <input
                    id="faq-pregunta"
                    type="text"
                    value={pregunta}
                    onChange={(e) => setPregunta(e.target.value)}
                    placeholder="¿Cuál es el horario de atención?"
                    className="w-full h-10 px-3 rounded-[4px] bg-white/8 border border-white/15 text-[0.88rem] text-white placeholder:text-white/30 focus:border-cyan"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="faq-respuesta" className="block text-[0.78rem] text-white/70 mb-1.5">
                    Respuesta
                  </label>
                  <textarea
                    id="faq-respuesta"
                    value={respuesta}
                    onChange={(e) => setRespuesta(e.target.value)}
                    placeholder="Atendemos de lunes a viernes de 9:00 a 20:00..."
                    rows={4}
                    className="w-full px-3 py-2.5 rounded-[4px] bg-white/8 border border-white/15 text-[0.88rem] text-white placeholder:text-white/30 focus:border-cyan resize-y leading-relaxed"
                    required
                  />
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center justify-center min-h-10 px-5 rounded-[4px] bg-cyan text-ink text-[0.86rem] font-medium hover:bg-cyan-dark transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {saving ? "Guardando..." : "Guardar"}
                  </button>
                  {saveOk && <span className="text-[0.8rem] text-cyan">Guardada.</span>}
                </div>
                {saveError && <p className="text-[0.8rem] text-[#ff9b9b]">{saveError}</p>}
              </form>
            </div>

            <div className="mt-4 bg-white border border-line rounded-lg overflow-hidden">
              <div className="px-4 sm:px-5 py-4 border-b border-line flex items-baseline justify-between gap-4">
                <p className="text-[0.9rem] font-medium text-ink">Preguntas guardadas</p>
                <span className="text-[0.75rem] text-slate tabular-nums">{faqs.length}</span>
              </div>
              <div className="max-h-[340px] overflow-y-auto divide-y divide-line">
                {faqs.length === 0 ? (
                  <p className="px-4 sm:px-5 py-8 text-[0.86rem] text-slate leading-relaxed">
                    Aún no hay preguntas frecuentes. Añade la primera para empezar a construir la base de conocimientos.
                  </p>
                ) : (
                  faqs.map((faq) => (
                    <div key={faq.id} className="px-4 sm:px-5 py-4">
                      <p className="text-[0.72rem] text-cyan-dark mb-1.5">{faq.categoria}</p>
                      <p className="text-[0.88rem] text-ink font-medium leading-snug">{faq.pregunta}</p>
                      <p className="mt-1.5 text-[0.82rem] text-slate leading-relaxed">{faq.respuesta}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
