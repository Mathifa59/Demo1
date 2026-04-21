'use client';

import { useState } from 'react';
import { SectionLabel, Button, ArrowIcon } from './primitives';

export default function Beneficios() {
  const items = [
    {
      k: '+20%',
      title: 'Rentabilidad por línea',
      body: 'Recuperamos fruta Premium que hoy se descarta y evitamos sobrecalidad en mercado local.',
      color: 'bg-brand-lime text-brand-blue-ink',
    },
    {
      k: '−38%',
      title: 'Mermas operativas',
      body: 'Clasificación consistente turno tras turno — independiente del cansancio humano.',
      color: 'bg-brand-blue text-white',
    },
    {
      k: '100%',
      title: 'Estandarización de calidad',
      body: 'Un criterio único, replicable entre plantas y verificable con trazabilidad visual.',
      color: 'bg-ink-900 text-white',
    },
    {
      k: '0',
      title: 'Errores humanos recurrentes',
      body: 'La IA no se fatiga, no cambia de turno, no pierde criterio con el volumen.',
      color: 'bg-brand-olive text-white',
    },
    {
      k: 'CO₂ ↓',
      title: 'Impacto ambiental positivo',
      body: 'Menos desperdicio alimentario significa menos huella por kilo exportado.',
      color: 'bg-bone-100 text-ink-900 border border-ink-900/10',
    },
    {
      k: '24/7',
      title: 'Operación continua',
      body: 'Monitoreo remoto, alertas automáticas y soporte en sitio cuando hace falta.',
      color: 'bg-white text-ink-900 border border-ink-900/10',
    },
  ];

  return (
    <section id="beneficios" className="relative bg-bone-50 py-24 lg:py-32">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="max-w-[720px] reveal">
          <SectionLabel idx="03">Beneficios</SectionLabel>
          <h2 className="font-display font-semibold tracking-tightest text-[38px] lg:text-[56px] leading-[1.02] mt-5">
            Un sistema. <span className="text-ink-900/40">Seis resultados medibles</span> desde el
            primer turno.
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((b, i) => (
            <div
              key={i}
              className={`reveal rounded-2xl p-7 lg:p-8 min-h-[260px] flex flex-col justify-between ${b.color}`}
            >
              <div className="font-display font-semibold tracking-tightest text-[56px] leading-none">
                {b.k}
              </div>
              <div>
                <div className="font-display text-[19px] font-medium">{b.title}</div>
                <div className="text-[13.5px] opacity-75 mt-2 leading-relaxed">{b.body}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <ROIStrip />
        </div>
      </div>
    </section>
  );
}

const ROIStrip = () => {
  const [kilos, setKilos] = useState(8000);
  const price = 3.2;
  const saved = Math.round(kilos * 0.08 * price);
  const fmt = (n: number) => n.toLocaleString('es-PE');
  return (
    <div className="rounded-2xl bg-ink-900 text-white p-8 lg:p-10 grid lg:grid-cols-[1fr_auto] gap-8 items-center">
      <div>
        <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/50">
          Calculadora rápida
        </div>
        <div className="font-display text-[24px] lg:text-[28px] mt-2 tracking-tight leading-tight">
          Si tu línea procesa <span className="text-brand-lime">{fmt(kilos)} kg</span>{' '}
          al día, Jois Cam recupera{' '}
          <span className="underline decoration-brand-lime decoration-2 underline-offset-4">
            ~US$ {fmt(saved)}
          </span>{' '}
          diarios en fruta mal clasificada.
        </div>
        <input
          type="range"
          min="2000"
          max="40000"
          step="500"
          value={kilos}
          onChange={(e) => setKilos(+e.target.value)}
          className="w-full mt-6 accent-brand-lime"
        />
        <div className="flex justify-between font-mono text-[10px] text-white/40 mt-1">
          <span>2.000 kg</span>
          <span>40.000 kg</span>
        </div>
      </div>
      <Button variant="lime" size="lg">
        Ver mi ROI en detalle <ArrowIcon />
      </Button>
    </div>
  );
};
