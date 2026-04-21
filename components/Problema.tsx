'use client';

import { SectionLabel, Card } from './primitives';

export default function Problema() {
  const stats = [
    { k: '30%', v: 'mermas promedio por selección manual en planta' },
    { k: '100+', v: 'personas por turno dedicadas al sorting visual' },
    { k: '±18%', v: 'variabilidad en estándar entre operarios' },
  ];

  return (
    <section id="problema" className="relative bg-bone-50 py-24 lg:py-32">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5 reveal">
            <SectionLabel idx="01">El problema</SectionLabel>
            <h2 className="font-display font-semibold tracking-tightest text-[38px] lg:text-[52px] leading-[1.02] mt-5">
              La selección manual <span className="text-ink-900/40">le cuesta millones</span> a la
              agroindustria.
            </h2>
            <p className="mt-6 text-[16px] text-ink-900/70 max-w-[460px] leading-relaxed">
              Calibrar calidad a ojo depende de cansancio, turnos, proveedores y criterios que
              cambian día a día. El resultado: fruta de exportación descartada, mercado
              sobrecategorizado y contenedores rechazados en destino.
            </p>
          </div>

          <div className="lg:col-span-7 reveal">
            <ProblemDiagram />
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-px bg-ink-900/[0.08] border border-ink-900/[0.08] rounded-2xl overflow-hidden">
          {stats.map(({ k, v }) => (
            <div key={k} className="bg-bone-50 p-8">
              <div className="font-display font-semibold text-[54px] leading-none tracking-tightest text-brand-blue">
                {k}
              </div>
              <div className="mt-3 text-[14px] text-ink-900/70 leading-snug max-w-[260px]">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const ProblemDiagram = () => {
  const bins = [
    { label: 'Premium', correct: 42, wrong: 18, tone: 'brand-lime' },
    { label: 'Export', correct: 55, wrong: 22, tone: 'brand-olive' },
    { label: 'Mercado', correct: 48, wrong: 28, tone: 'brand-blue' },
    { label: 'Descarte', correct: 25, wrong: 38, tone: 'ink-700' },
  ];
  const colorMap: Record<string, string> = {
    'brand-lime': '#87bd2e',
    'brand-olive': '#3b5c26',
    'brand-blue': '#004982',
    'ink-700': '#2a343b',
  };

  return (
    <Card className="relative overflow-hidden p-6 lg:p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-900/50">
            Selección manual · turno 14:00
          </div>
          <div className="font-display font-medium text-[18px] mt-1">
            Distribución real vs. clasificación
          </div>
        </div>
        <div className="flex items-center gap-3 font-mono text-[10px] text-ink-900/60">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm bg-ink-900"></span>Correcto
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm bg-[#e85c5c]"></span>Mal clasificado
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 h-[220px] items-end">
        {bins.map((b) => {
          const total = b.correct + b.wrong;
          return (
            <div key={b.label} className="flex flex-col items-center h-full justify-end">
              <div className="w-full flex flex-col justify-end h-full">
                <div
                  className="bg-[#e85c5c] w-full rounded-t-sm"
                  style={{ height: `${b.wrong * 1.6}px` }}
                ></div>
                <div
                  className="w-full"
                  style={{ height: `${b.correct * 1.6}px`, background: colorMap[b.tone] }}
                ></div>
              </div>
              <div className="mt-3 text-[12px] font-medium">{b.label}</div>
              <div className="font-mono text-[10px] text-ink-900/50">
                {total}u · ±{Math.round((b.wrong / total) * 100)}% error
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-6 border-t border-soft grid sm:grid-cols-2 gap-4">
        <div className="flex items-start gap-3">
          <div className="shrink-0 h-8 w-8 rounded-full bg-[#e85c5c]/10 text-[#c4342f] flex items-center justify-center font-display font-semibold">
            !
          </div>
          <div>
            <div className="text-[13px] font-medium">Fruta Premium → Mercado</div>
            <div className="text-[12px] text-ink-900/60 mt-0.5">
              Pérdida directa de margen por sobre‑descarte.
            </div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="shrink-0 h-8 w-8 rounded-full bg-[#e85c5c]/10 text-[#c4342f] flex items-center justify-center font-display font-semibold">
            !
          </div>
          <div>
            <div className="text-[13px] font-medium">Contenedor rechazado en destino</div>
            <div className="text-[12px] text-ink-900/60 mt-0.5">
              Calidad inconsistente detectada por el comprador.
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
