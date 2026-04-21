'use client';

import { Button, ArrowIcon, PlayIcon, CheckIcon, Card } from './primitives';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden aurora text-white pt-32 pb-24 lg:pt-40 lg:pb-32"
    >
      <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none"></div>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#050a0d] pointer-events-none"></div>

      <div className="relative mx-auto max-w-[1240px] px-6 lg:px-10 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] pl-1 pr-3 py-1 text-[12px] text-white/80">
            <span className="rounded-full bg-brand-lime text-brand-blue-ink font-mono text-[10px] tracking-wider px-2 py-0.5">
              NUEVO
            </span>
            <span>Jois Cam v3.2 · detección multi-fruta en línea</span>
          </div>

          <h1 className="font-display font-semibold tracking-tightest mt-6 text-[46px] sm:text-[60px] lg:text-[80px] leading-[0.95]">
            Visión artificial
            <br />
            para cada{' '}
            <span className="relative inline-block">
              <span className="text-brand-lime">fruta</span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                height="8"
                viewBox="0 0 200 8"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 6 Q 50 1 100 4 T 198 3"
                  stroke="#87bd2e"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </svg>
            </span>
            <br />
            que pasa por tu línea.
          </h1>

          <p className="mt-7 max-w-[560px] text-[17px] leading-relaxed text-white/70">
            Jois Cam clasifica frutas y hortalizas en tiempo real con precisión sub‑humana. Menos
            mermas, calidad estandarizada y{' '}
            <span className="text-white">hasta 20% más de rentabilidad</span> desde el primer turno.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button variant="lime" size="lg">
              Agendar una demo <ArrowIcon />
            </Button>
            <Button variant="outlineDark" size="lg">
              <span className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-white/10">
                <PlayIcon className="text-white ml-0.5" />
              </span>
              Ver Jois Cam en planta
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 max-w-[560px]">
            {[
              ['+20%', 'rentabilidad'],
              ['5M+', 'imágenes entrenadas'],
              ['$299', 'por línea / mes'],
            ].map(([k, v]) => (
              <div key={k} className="border-l border-white/15 pl-4">
                <div className="font-display text-[28px] font-semibold tracking-tight">{k}</div>
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/50 mt-1">
                  {v}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <HeroDetectionCard />
        </div>
      </div>

      <div className="relative mt-24 lg:mt-32">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
          <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/40 mb-6">
            · Operando en plantas agroexportadoras en Perú, Chile y Colombia
          </div>
        </div>
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="flex gap-14 animate-marquee whitespace-nowrap">
            {[0, 1].map((i) => (
              <div key={i} className="flex gap-14 shrink-0">
                {[
                  'ANDEAN·FRESH',
                  'VALLE VERDE',
                  'CAMPO REAL',
                  'AGROSELVA',
                  'FRUTÍCOLA DEL SUR',
                  'EXPORTA PERÚ',
                  'BLUEBERRY CO.',
                  'GREEN HARVEST',
                  'ALTO ANDINO',
                ].map((n) => (
                  <div
                    key={n}
                    className="font-display font-medium text-[20px] text-white/40 tracking-tight"
                  >
                    {n}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const HeroDetectionCard = () => {
  const boxes = [
    { x: 8, y: 14, w: 28, h: 32, label: 'PREMIUM', grade: 'A', color: '#87bd2e' },
    { x: 40, y: 10, w: 26, h: 30, label: 'EXPORT', grade: 'A', color: '#87bd2e' },
    { x: 70, y: 18, w: 22, h: 28, label: 'MERCADO', grade: 'B', color: '#ffd24a' },
    { x: 12, y: 54, w: 24, h: 30, label: 'EXPORT', grade: 'A', color: '#87bd2e' },
    { x: 42, y: 58, w: 20, h: 24, label: 'DESCARTE', grade: 'C', color: '#e85c5c' },
    { x: 66, y: 52, w: 26, h: 32, label: 'PREMIUM', grade: 'A', color: '#87bd2e' },
  ];
  return (
    <div className="relative animate-float">
      <div className="absolute -inset-6 rounded-[28px] bg-white/[0.03] border border-white/10 rotate-[-1.5deg]"></div>

      <Card dark className="relative overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08]">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-brand-lime animate-pulse-ring"></span>
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-white/70">
              Línea 3 · en vivo
            </span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px] text-white/40">
            <span>142 fps</span>
            <span className="h-1 w-1 rounded-full bg-white/30"></span>
            <span>98.4% conf.</span>
          </div>
        </div>

        <div className="relative aspect-[4/3.2] bg-gradient-to-br from-[#0d1520] to-[#050a0f] overflow-hidden">
          <div
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[70%]"
            style={{
              background:
                'repeating-linear-gradient(90deg, rgba(255,255,255,0.02) 0 20px, transparent 20px 40px)',
            }}
          ></div>
          <div className="absolute inset-0 bg-grid opacity-40"></div>

          {boxes.map((b, i) => (
            <div
              key={i}
              className="absolute"
              style={{ left: `${b.x}%`, top: `${b.y}%`, width: `${b.w}%`, height: `${b.h}%` }}
            >
              <div
                className="absolute inset-[18%] rounded-full"
                style={{
                  background:
                    i % 3 === 1
                      ? 'radial-gradient(circle at 30% 25%, #b14a4a, #6e1f1f)'
                      : i === 4
                      ? 'radial-gradient(circle at 30% 25%, #8a5a2f, #3a2614)'
                      : 'radial-gradient(circle at 30% 25%, #a7c85a, #3f5f1f)',
                  boxShadow: '0 10px 20px rgba(0,0,0,0.5)',
                }}
              ></div>
              <div className="absolute inset-0 det-box rounded-sm" style={{ color: b.color }}></div>
              <div
                className="absolute -top-1 left-0 translate-y-[-100%] flex items-center gap-1 pl-1 pr-1.5 py-[3px] rounded-sm"
                style={{ background: b.color, color: '#001a30' }}
              >
                <span className="font-mono text-[8px] font-semibold tracking-wider">{b.label}</span>
                <span className="font-mono text-[8px] font-bold">·{b.grade}</span>
              </div>
            </div>
          ))}

          <div
            className="absolute inset-x-0 h-[1.5px] bg-brand-lime/70 animate-scan"
            style={{ boxShadow: '0 0 10px #87bd2e' }}
          ></div>

          <div className="absolute top-3 left-3 w-3 h-3 border-l border-t border-white/40"></div>
          <div className="absolute top-3 right-3 w-3 h-3 border-r border-t border-white/40"></div>
          <div className="absolute bottom-3 left-3 w-3 h-3 border-l border-b border-white/40"></div>
          <div className="absolute bottom-3 right-3 w-3 h-3 border-r border-b border-white/40"></div>
        </div>

        <div className="grid grid-cols-3 border-t border-white/[0.08] font-mono text-[10px]">
          {[
            ['PREMIUM', '62%', '#87bd2e'],
            ['MERCADO', '27%', '#ffd24a'],
            ['DESCARTE', '11%', '#e85c5c'],
          ].map(([k, v, c], i) => (
            <div key={k} className={`px-4 py-3 ${i < 2 ? 'border-r border-white/[0.08]' : ''}`}>
              <div className="flex items-center gap-2 text-white/50">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: c }}></span>
                <span className="tracking-[0.14em]">{k}</span>
              </div>
              <div className="font-display text-[18px] text-white mt-1">{v}</div>
            </div>
          ))}
        </div>
      </Card>

      <div className="absolute -left-4 top-8 hidden sm:flex items-center gap-2 rounded-full bg-white text-ink-900 pl-1 pr-3 py-1 shadow-lg rotate-[-4deg]">
        <span className="h-5 w-5 rounded-full bg-brand-lime flex items-center justify-center">
          <CheckIcon className="text-brand-blue-ink" />
        </span>
        <span className="text-[12px] font-medium">Mermas −38% vs. manual</span>
      </div>
    </div>
  );
};
