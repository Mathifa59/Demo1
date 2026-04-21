'use client';

import { SectionLabel, ArrowIcon } from './primitives';

export default function Casos() {
  const crops = [
    { name: 'Arándano', desc: 'Calibre + firmeza + daño por caída', tone: '#5a2b6b' },
    { name: 'Uva de mesa', desc: 'Color, calibre de baya y daño de racimo', tone: '#3b2550' },
    { name: 'Palta Hass', desc: 'Defectos de piel, madurez, calibre', tone: '#3b5c26' },
    { name: 'Mango', desc: 'Color externo, mancha, tamaño', tone: '#e08a1f' },
    { name: 'Cítricos', desc: 'Color, oleocelosis, calibre', tone: '#f0a42d' },
    { name: 'Espárrago', desc: 'Diámetro, largo y daño de punta', tone: '#6b8f3a' },
  ];

  return (
    <section id="casos" className="relative bg-bone-50 py-24 lg:py-32">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 reveal">
            <SectionLabel idx="06">Casos de uso</SectionLabel>
            <h2 className="font-display font-semibold tracking-tightest text-[38px] lg:text-[56px] leading-[1.02] mt-5">
              Entrenado para{' '}
              <span className="text-brand-olive">frutas y hortalizas</span> de exportación.
            </h2>
          </div>
          <div className="lg:col-span-5 reveal">
            <p className="text-[15.5px] text-ink-900/70 leading-relaxed">
              Cada cultivo se etiqueta con criterios de tu propio fundo y comprador. Si tu producto
              no está acá, lo entrenamos en{' '}
              <span className="text-ink-900">menos de 4 semanas</span>.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 reveal">
          {crops.map((c) => (
            <div
              key={c.name}
              className="group relative rounded-2xl border border-ink-900/10 bg-white p-5 hover:border-ink-900/30 transition cursor-pointer"
            >
              <div
                className="h-28 rounded-xl relative overflow-hidden mb-4 flex items-center justify-center"
                style={{
                  background: `radial-gradient(120% 80% at 50% 0%, ${c.tone}22, ${c.tone}06)`,
                }}
              >
                <div className="absolute inset-0 placeholder-stripe opacity-60"></div>
                <div
                  className="w-14 h-14 rounded-full relative"
                  style={{
                    background: `radial-gradient(circle at 30% 25%, ${c.tone}ff, ${c.tone}66)`,
                    boxShadow: '0 10px 18px rgba(0,0,0,0.15)',
                  }}
                >
                  <div className="absolute inset-0 rounded-full border border-brand-lime/60 scale-110 opacity-0 group-hover:opacity-100 transition"></div>
                </div>
              </div>
              <div className="font-display text-[15px] font-medium">{c.name}</div>
              <div className="text-[12px] text-ink-900/55 mt-1 leading-snug">{c.desc}</div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid lg:grid-cols-5 gap-4 reveal">
          <div className="lg:col-span-3 rounded-2xl bg-ink-900 text-white p-8 lg:p-12 relative overflow-hidden">
            <div
              className="absolute -top-20 -right-20 w-[340px] h-[340px] rounded-full opacity-20"
              style={{ background: 'radial-gradient(closest-side, #87bd2e, transparent)' }}
            ></div>
            <div className="relative">
              <svg
                width="28"
                height="22"
                viewBox="0 0 28 22"
                className="text-brand-lime"
                fill="currentColor"
              >
                <path d="M0 22V11C0 5 4 0 12 0v5c-4 0-7 3-7 6h7v11H0zm16 0V11c0-6 4-11 12-11v5c-4 0-7 3-7 6h7v11H16z" />
              </svg>
              <p className="font-display text-[22px] lg:text-[28px] leading-[1.25] tracking-tight mt-6">
                En una semana dejamos de discutir a ojo qué fruta era premium. El reporte por turno
                cambió cómo hablamos con nuestros compradores — y recuperamos margen que dábamos por
                perdido.
              </p>
              <div className="mt-8 flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center font-display font-semibold">
                  MR
                </div>
                <div>
                  <div className="text-[14px] font-medium">María Retamozo</div>
                  <div className="text-[12px] text-white/60">
                    Gerenta de Planta · Valle Verde Exports
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 rounded-2xl border border-ink-900/10 bg-white p-8 flex flex-col">
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-ink-900/50">
              Caso · Valle Verde
            </div>
            <div className="font-display text-[22px] mt-3 leading-tight">
              De 22% de error de clasificación a{' '}
              <span className="text-brand-olive">3.1%</span> en 6 semanas.
            </div>
            <div className="mt-auto pt-6 grid grid-cols-2 gap-4">
              <div>
                <div className="font-display text-[32px] font-semibold text-brand-blue">
                  +US$ 212k
                </div>
                <div className="font-mono text-[10px] tracking-wider uppercase text-ink-900/55 mt-1">
                  Margen recuperado / año
                </div>
              </div>
              <div>
                <div className="font-display text-[32px] font-semibold text-brand-blue">2 sem</div>
                <div className="font-mono text-[10px] tracking-wider uppercase text-ink-900/55 mt-1">
                  Payback
                </div>
              </div>
            </div>
            <a
              href="#"
              className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium text-ink-900 hover:text-brand-blue transition"
            >
              Leer el caso completo <ArrowIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
