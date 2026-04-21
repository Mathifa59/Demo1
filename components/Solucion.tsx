'use client';

import { SectionLabel, Button, ArrowIcon } from './primitives';

export default function Solucion() {
  return (
    <section id="solucion" className="relative bg-ink-900 text-white py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none"></div>
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ background: 'radial-gradient(closest-side, #004982, transparent)' }}
      ></div>

      <div className="relative mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 reveal">
            <SectionLabel idx="02" dark>
              La solución
            </SectionLabel>
            <h2 className="font-display font-semibold tracking-tightest text-[40px] lg:text-[64px] leading-[0.98] mt-5">
              Jois Cam convierte
              <br />
              <span className="text-brand-lime">cada fruta</span> en un
              <br />
              dato accionable.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:pt-20 reveal">
            <p className="text-[17px] text-white/70 leading-relaxed max-w-[520px]">
              Un set de cámaras industriales sobre tu línea actual + un modelo visual entrenado con
              más de 5 millones de imágenes. Clasifica calidad, tamaño, color y daños —
              <span className="text-white"> sin cambiar tu infraestructura</span>.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="lime" size="md">
                Solicitar cotización <ArrowIcon />
              </Button>
              <Button variant="outlineDark" size="md">
                Ficha técnica
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-16 lg:mt-24">
          <Pipeline />
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-4">
          {[
            {
              title: 'Detección multi‑cultivo',
              body: 'Arándano, uva, mango, palta, espárrago, cítricos. Un solo modelo, múltiples líneas.',
              icon: (
                <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none">
                  <circle cx="14" cy="14" r="6" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="26" cy="18" r="5" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="18" cy="26" r="4.5" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              ),
            },
            {
              title: 'Dashboard en tiempo real',
              body: 'Volumen, mix de calidad, merma y rendimiento por turno, cuadrilla o proveedor.',
              icon: (
                <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none">
                  <path
                    d="M6 30 L 14 20 L 22 26 L 34 10"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="34" cy="10" r="2" fill="currentColor" />
                </svg>
              ),
            },
            {
              title: 'Trazabilidad por lote',
              body: 'Cada caja queda ligada a su huella visual — útil para auditoría y destino.',
              icon: (
                <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none">
                  <rect x="8" y="10" width="24" height="20" rx="1" stroke="currentColor" strokeWidth="1.5" />
                  <path
                    d="M12 14v12M16 14v12M20 14v12M24 14v12M28 14v12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              ),
            },
          ].map((f, i) => (
            <div
              key={i}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-7 hover:bg-white/[0.04] transition"
            >
              <div className="text-brand-lime">{f.icon}</div>
              <div className="font-display text-[20px] font-medium mt-6">{f.title}</div>
              <div className="text-[14px] text-white/60 mt-2 leading-relaxed">{f.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const Pipeline = () => {
  const steps = [
    { n: '01', t: 'Captura', d: 'Cámaras industriales montadas sobre tu línea actual.' },
    { n: '02', t: 'Inferencia', d: 'Modelo visual clasifica calibre, color y daños en <40 ms.' },
    { n: '03', t: 'Decisión', d: 'Rutea cada unidad al destino correcto vía señal PLC.' },
    { n: '04', t: 'Reporte', d: 'Métrica por turno, operario y proveedor en tu dashboard.' },
  ];

  return (
    <div className="relative">
      <div className="hidden md:block absolute top-10 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-lime/40 to-transparent"></div>

      <div className="grid md:grid-cols-4 gap-6">
        {steps.map((s) => (
          <div key={s.n} className="relative">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative h-10 w-10 rounded-full border border-white/15 bg-ink-800 flex items-center justify-center">
                <span className="font-mono text-[11px] text-brand-lime">{s.n}</span>
                <span className="absolute -inset-1 rounded-full border border-brand-lime/20 animate-pulse-ring"></span>
              </div>
            </div>
            <div className="font-display text-[18px] font-medium">{s.t}</div>
            <div className="text-[13.5px] text-white/55 mt-1.5 leading-relaxed">{s.d}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
