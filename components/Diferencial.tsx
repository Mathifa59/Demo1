'use client';

import { SectionLabel, CheckIcon } from './primitives';

export default function Diferencial() {
  const rows = [
    { label: 'Precio por línea / mes', us: '$299', manual: '$12.000+', other: '$1.500–3.000' },
    { label: 'Tiempo de implementación', us: '< 2 semanas', manual: '—', other: '6–12 semanas' },
    {
      label: 'Infraestructura requerida',
      us: 'Ninguna · se monta sobre línea actual',
      manual: 'Personal',
      other: 'Obra civil',
    },
    {
      label: 'Dataset de entrenamiento',
      us: '+5M imágenes propias',
      manual: 'Experiencia humana',
      other: 'Modelos genéricos',
    },
    { label: 'Re‑entrenamiento por cultivo', us: 'Incluido', manual: '—', other: 'Costo adicional' },
    { label: 'Soporte en español (LATAM)', us: 'Sí, 24/7', manual: 'N/A', other: 'Variable' },
  ];

  return (
    <section id="diferencial" className="relative bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 reveal">
            <SectionLabel idx="04">El diferencial</SectionLabel>
            <h2 className="font-display font-semibold tracking-tightest text-[38px] lg:text-[56px] leading-[1.02] mt-5">
              Construido desde adentro{' '}
              <span className="text-ink-900/40">de la agroindustria peruana.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 reveal">
            <p className="text-[15.5px] text-ink-900/70 leading-relaxed">
              No somos un laboratorio de IA buscando un problema. Partimos en planta, con productores
              reales, y por eso Jois Cam se instala sin obra civil, se paga solo en semanas y habla
              tu idioma operativo.
            </p>
          </div>
        </div>

        <div className="mt-14 reveal rounded-2xl border border-ink-900/10 overflow-hidden">
          <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr] bg-bone-100/60 border-b border-ink-900/10 font-mono text-[10px] tracking-[0.18em] uppercase text-ink-900/60">
            <div className="p-5">&nbsp;</div>
            <div className="p-5 bg-ink-900 text-brand-lime">Jois Cam</div>
            <div className="p-5">Selección manual</div>
            <div className="p-5">Soluciones de planta tradicionales</div>
          </div>
          {rows.map((r, i) => (
            <div
              key={i}
              className={`grid grid-cols-[1.4fr_1fr_1fr_1fr] ${
                i % 2 ? 'bg-bone-50' : 'bg-white'
              } border-b last:border-b-0 border-ink-900/[0.06]`}
            >
              <div className="p-5 text-[13.5px] text-ink-900/70">{r.label}</div>
              <div className="p-5 text-[14px] font-medium text-ink-900 bg-brand-lime/[0.08] border-x border-brand-lime/20 flex items-center gap-2">
                <CheckIcon className="text-brand-olive shrink-0" /> {r.us}
              </div>
              <div className="p-5 text-[13.5px] text-ink-900/50">{r.manual}</div>
              <div className="p-5 text-[13.5px] text-ink-900/50">{r.other}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-4">
          {[
            {
              k: '5M+',
              label: 'imágenes etiquetadas',
              sub: 'de líneas reales en Perú, Chile y Colombia',
            },
            {
              k: '14',
              label: 'cultivos soportados',
              sub: 'arándano, uva, mango, palta, cítricos y más',
            },
            { k: 'PLC', label: 'integración directa', sub: 'control de rutado sin middleware' },
          ].map((b, i) => (
            <div
              key={i}
              className="rounded-2xl border border-ink-900/10 p-6 flex items-start gap-5 bg-bone-50"
            >
              <div className="font-display font-semibold text-[40px] leading-none tracking-tightest text-brand-blue shrink-0">
                {b.k}
              </div>
              <div>
                <div className="font-medium text-[14px]">{b.label}</div>
                <div className="text-[12.5px] text-ink-900/55 mt-1">{b.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
