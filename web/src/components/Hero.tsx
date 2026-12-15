export function Hero() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-12 sm:py-16 md:py-24 grid md:grid-cols-2 gap-10 md:gap-16 items-end">
        <div className="max-w-[34rem]">
          <p className="text-[0.9rem] text-slate mb-6 flex items-center gap-3">
            <span className="inline-block w-6 h-px bg-cyan shrink-0" aria-hidden="true" />
            Agentes de voz para negocios
          </p>
          <h1 className="font-display text-[clamp(2.1rem,6vw,3.8rem)] leading-[1.08] tracking-[-0.02em] text-ink text-balance">
            Tus llamadas atendidas, incluso cuando tú no puedes.
          </h1>
          <p className="mt-6 text-[1rem] sm:text-[1.05rem] leading-[1.75] text-slate max-w-[30rem]">
            Vozia pone un agente de voz al teléfono de tu clínica o despacho. Responde con naturalidad, agenda citas y deja cada conversación registrada para que nada se pierda.
          </p>
          <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <a
              href="#simulador"
              className="inline-flex items-center justify-center min-h-12 px-6 rounded-[4px] bg-cyan text-ink font-medium text-[0.92rem] hover:bg-cyan-dark transition-colors"
            >
              Escuchar una llamada
            </a>
            <a
              href="#tarifas"
              className="inline-flex items-center justify-center min-h-12 px-6 rounded-[4px] border border-ink/25 text-ink text-[0.92rem] hover:border-ink/60 transition-colors"
            >
              Ver tarifas por minuto
            </a>
          </div>
        </div>

        <div className="bg-ink text-white rounded-lg p-5 sm:p-6 md:p-8 min-w-0" aria-label="Ejemplo de llamada en curso">
          <div className="flex items-start sm:items-center justify-between gap-4 pb-5 border-b border-white/15">
            <div className="min-w-0">
              <p className="text-[0.8rem] text-white/55 tracking-wide">Llamada en curso</p>
              <p className="mt-1 text-[0.95rem] text-white/90 leading-snug">Clínica Dental Sonrisa Viva</p>
            </div>
            <div className="flex items-end gap-[3px] h-8 shrink-0" aria-hidden="true">
              {[0, 0.15, 0.3, 0.1, 0.4, 0.2, 0.35, 0.05, 0.25, 0.45, 0.18, 0.32].map((delay, i) => (
                <span
                  key={i}
                  className="wave-bar block w-[3px] rounded-full bg-cyan"
                  style={{
                    height: "100%",
                    animation: `wave 1.1s ease-in-out ${delay}s infinite`,
                    transformOrigin: "bottom",
                  }}
                />
              ))}
            </div>
          </div>

          <div className="mt-6 space-y-5 text-[0.88rem] sm:text-[0.92rem] leading-[1.7]">
            <div className="flex gap-3 sm:gap-4">
              <span className="shrink-0 w-14 sm:w-16 text-cyan text-[0.78rem] sm:text-[0.8rem] pt-0.5">Paciente</span>
              <p className="text-white/80 min-w-0">Hola, llevo dos días con dolor en una muela. ¿Tienen hueco hoy?</p>
            </div>
            <div className="flex gap-3 sm:gap-4">
              <span className="shrink-0 w-14 sm:w-16 text-white/45 text-[0.78rem] sm:text-[0.8rem] pt-0.5">Vozia</span>
              <p className="text-white/90 min-w-0">Lamento que tenga molestias. Tengo un hueco de urgencia hoy a las 16:30. ¿Le viene bien?</p>
            </div>
            <div className="flex gap-3 sm:gap-4">
              <span className="shrink-0 w-14 sm:w-16 text-cyan text-[0.78rem] sm:text-[0.8rem] pt-0.5">Paciente</span>
              <p className="text-white/80 min-w-0">Sí, perfecto.</p>
            </div>
            <div className="flex gap-3 sm:gap-4">
              <span className="shrink-0 w-14 sm:w-16 text-white/45 text-[0.78rem] sm:text-[0.8rem] pt-0.5">Vozia</span>
              <p className="text-white/90 min-w-0">Cita reservada para hoy a las 16:30. Le envío la confirmación por mensaje.</p>
            </div>
          </div>

          <div className="mt-7 pt-5 border-t border-white/15 flex flex-wrap gap-x-5 gap-y-2 text-[0.76rem] sm:text-[0.78rem] text-white/55">
            <span><span className="text-cyan">●</span> Cita agendada</span>
            <span>Duración 0:48</span>
            <span>Registrada en el panel</span>
          </div>
        </div>
      </div>
    </section>
  );
}
