'use client';

import { useEffect, useMemo, useState } from 'react';
import { SectionLabel, PlayIcon, ArrowIcon } from './primitives';

export default function Demo() {
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [t, setT] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setT((x) => (x + 1) % 400), 30 / speed);
    return () => clearInterval(id);
  }, [playing, speed]);

  const fruits = useMemo(() => {
    const arr: { i: number; x: number; grade: string; color: string; fruitType: string }[] = [];
    const count = 9;
    for (let i = 0; i < count; i++) {
      const phase = (t + i * 44) % 400;
      const x = 100 - (phase / 400) * 110;
      const grade = ['A', 'A', 'A', 'B', 'A', 'C', 'A', 'B', 'A'][i];
      const color = grade === 'A' ? '#87bd2e' : grade === 'B' ? '#ffd24a' : '#e85c5c';
      const fruitType = ['apple', 'lime', 'berry', 'mango', 'lime', 'apple', 'berry', 'mango', 'apple'][i];
      arr.push({ i, x, grade, color, fruitType });
    }
    return arr;
  }, [t]);

  const visibleFruits = fruits.filter((f) => f.x > -8 && f.x < 108);
  const detected = visibleFruits.filter((f) => f.x > 28 && f.x < 78);

  return (
    <section id="demo" className="relative bg-ink-900 text-white py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none"></div>

      <div className="relative mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 reveal">
          <div>
            <SectionLabel idx="05" dark>
              Demo visual
            </SectionLabel>
            <h2 className="font-display font-semibold tracking-tightest text-[38px] lg:text-[56px] leading-[1.02] mt-5">
              Así ve Jois Cam
              <br />
              <span className="text-brand-lime">tu línea de selección.</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setPlaying(!playing)}
              className="h-11 w-11 rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center"
            >
              {playing ? (
                <svg width="12" height="12" viewBox="0 0 12 12">
                  <rect x="2" y="2" width="3" height="8" fill="currentColor" />
                  <rect x="7" y="2" width="3" height="8" fill="currentColor" />
                </svg>
              ) : (
                <PlayIcon />
              )}
            </button>
            <div className="flex items-center bg-white/5 rounded-full p-1 text-[11px] font-mono">
              {[0.5, 1, 2].map((s) => (
                <button
                  key={s}
                  onClick={() => setSpeed(s)}
                  className={`px-3 py-1.5 rounded-full transition ${
                    speed === s
                      ? 'bg-brand-lime text-brand-blue-ink'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 reveal rounded-[20px] border border-white/10 bg-gradient-to-br from-[#0d1520] to-[#050a0f] overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.08] bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-brand-lime animate-pulse-ring"></span>
              <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-white/70">
                cam_03 · arándano · lote B2046
              </span>
            </div>
            <div className="hidden md:flex items-center gap-4 font-mono text-[10px] text-white/40">
              <span>lat 4 ms</span>
              <span>142 fps</span>
              <span>conf 98.4%</span>
              <span className="text-brand-lime">● REC</span>
            </div>
          </div>

          <div className="relative aspect-[16/8] overflow-hidden">
            <div
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[58%]"
              style={{ background: 'linear-gradient(180deg, #1a2430, #0b1219 50%, #1a2430)' }}
            ></div>
            <div
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[58%] opacity-40"
              style={{
                background: `repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0 ${
                  30 + t / 4
                }px, transparent ${30 + t / 4}px ${60 + t / 4}px)`,
              }}
            ></div>

            <div
              className="absolute top-[18%] bottom-[18%] left-[28%] right-[22%] border border-brand-lime/30 rounded-sm"
              style={{
                background:
                  'linear-gradient(180deg, rgba(135,189,46,0.04), rgba(135,189,46,0.0))',
              }}
            >
              <div className="absolute -top-5 left-0 font-mono text-[9px] tracking-[0.18em] uppercase text-brand-lime">
                ZONA DE INFERENCIA
              </div>
            </div>

            <div
              className="absolute top-[18%] bottom-[18%] w-[2px] bg-brand-lime/70"
              style={{
                left: `${50 + Math.sin(t / 16) * 18}%`,
                boxShadow: '0 0 16px #87bd2e',
              }}
            ></div>

            {visibleFruits.map((f) => {
              const inZone = f.x > 28 && f.x < 78;
              return (
                <div
                  key={f.i}
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-none"
                  style={{ left: `${f.x}%` }}
                >
                  <div className="relative">
                    <div
                      className="w-12 h-12 lg:w-14 lg:h-14 rounded-full"
                      style={{
                        background:
                          f.fruitType === 'apple'
                            ? 'radial-gradient(circle at 30% 25%, #c54a4a, #5e1a1a)'
                            : f.fruitType === 'berry'
                            ? 'radial-gradient(circle at 30% 25%, #4a2a5e, #1f0e30)'
                            : f.fruitType === 'mango'
                            ? 'radial-gradient(circle at 30% 25%, #f0a23c, #7a4312)'
                            : 'radial-gradient(circle at 30% 25%, #a7c85a, #3f5f1f)',
                        boxShadow: '0 14px 28px rgba(0,0,0,0.6)',
                      }}
                    />
                    {inZone && (
                      <>
                        <div
                          className="absolute -inset-1.5 rounded-sm det-box"
                          style={{ color: f.color }}
                        ></div>
                        <div
                          className="absolute -top-5 left-1/2 -translate-x-1/2 flex items-center gap-1 px-1.5 py-0.5 rounded-sm whitespace-nowrap"
                          style={{ background: f.color, color: '#001a30' }}
                        >
                          <span className="font-mono text-[8px] font-semibold tracking-wider">
                            {f.grade === 'A' ? 'EXPORT' : f.grade === 'B' ? 'MERCADO' : 'DESCARTE'}
                          </span>
                          <span className="font-mono text-[8px] font-bold">·{f.grade}</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}

            {[
              'top-4 left-4 border-l border-t',
              'top-4 right-4 border-r border-t',
              'bottom-4 left-4 border-l border-b',
              'bottom-4 right-4 border-r border-b',
            ].map((c, i) => (
              <div key={i} className={`absolute ${c} border-white/40 w-4 h-4`}></div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-white/[0.08]">
            {[
              { k: 'En escena', v: visibleFruits.length, sub: 'frutas/s' },
              { k: 'Clasificadas', v: detected.length, sub: 'inferencias' },
              {
                k: 'Mix exportable',
                v:
                  Math.round(
                    (detected.filter((f) => f.grade === 'A').length / Math.max(1, detected.length)) *
                      100
                  ) + '%',
                sub: 'grade A',
              },
              {
                k: 'Descarte',
                v:
                  Math.round(
                    (detected.filter((f) => f.grade === 'C').length / Math.max(1, detected.length)) *
                      100
                  ) + '%',
                sub: 'grade C',
              },
            ].map((m, i) => (
              <div
                key={m.k}
                className={`p-5 ${i < 3 ? 'border-r border-white/[0.08]' : ''} ${
                  i > 1 ? 'border-t md:border-t-0' : ''
                }`}
              >
                <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/50">
                  {m.k}
                </div>
                <div className="flex items-baseline gap-2 mt-1.5">
                  <span className="font-display text-[28px] font-semibold">{m.v}</span>
                  <span className="font-mono text-[10px] text-white/40">{m.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between flex-wrap gap-3 font-mono text-[10px] tracking-[0.18em] uppercase text-white/45">
          <div>↳ demo simulada · no es video de planta</div>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 text-brand-lime hover:text-white transition"
          >
            Ver Jois Cam en tu propia línea <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
