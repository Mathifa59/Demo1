'use client';

import { SectionLabel, ArrowIcon } from './primitives';

export default function Blog() {
  const posts = [
    {
      cat: 'Innovación',
      title: 'Cómo la visión computacional está redefiniendo la agroexportación',
      date: '14 Abr 2026',
      read: '7 min',
      tone: '#004982',
    },
    {
      cat: 'Sostenibilidad',
      title: 'Reducir desperdicio alimentario sin sacrificar volumen exportable',
      date: '02 Abr 2026',
      read: '5 min',
      tone: '#3b5c26',
    },
    {
      cat: 'Tecnología',
      title: '5M imágenes: qué aprendimos entrenando modelos en planta real',
      date: '21 Mar 2026',
      read: '9 min',
      tone: '#87bd2e',
    },
    {
      cat: 'Casos de éxito',
      title: 'Valle Verde: 22% → 3% de error en seis semanas',
      date: '12 Mar 2026',
      read: '6 min',
      tone: '#ffd24a',
    },
  ];

  return (
    <section id="blog" className="relative bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="flex items-end justify-between flex-wrap gap-6 reveal">
          <div>
            <SectionLabel idx="07">Desde el blog</SectionLabel>
            <h2 className="font-display font-semibold tracking-tightest text-[38px] lg:text-[52px] leading-[1.02] mt-5 max-w-[640px]">
              Notas de campo, producto e industria.
            </h2>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-ink-900 hover:text-brand-blue transition"
          >
            Ver todo el blog <ArrowIcon />
          </a>
        </div>

        <div className="mt-14 grid lg:grid-cols-4 md:grid-cols-2 gap-5">
          <a
            href="#"
            className="lg:col-span-2 lg:row-span-2 group rounded-2xl overflow-hidden bg-ink-900 text-white relative min-h-[440px] flex flex-col reveal"
          >
            <div className="relative flex-1 overflow-hidden">
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(160deg, ${posts[0].tone} 0%, #001a30 90%)`,
                }}
              ></div>
              <div className="absolute inset-0 bg-grid opacity-40"></div>
              <div className="absolute inset-0 p-10 flex items-end">
                <div className="font-display text-[80px] lg:text-[120px] font-semibold tracking-tightest leading-none text-white/[0.08]">
                  01
                </div>
              </div>
              <div
                className="absolute top-12 right-12 h-20 w-20 rounded-full"
                style={{
                  background: 'radial-gradient(circle at 30% 25%, #a7c85a, #3f5f1f)',
                  boxShadow: '0 14px 28px rgba(0,0,0,0.6)',
                }}
              >
                <div className="absolute -inset-2 border border-brand-lime rounded-sm"></div>
                <div className="absolute -top-5 left-0 bg-brand-lime text-brand-blue-ink font-mono text-[9px] px-1.5 py-0.5 rounded-sm">
                  EXPORT · A
                </div>
              </div>
            </div>
            <div className="p-8 lg:p-10 border-t border-white/10">
              <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] uppercase text-white/60">
                <span className="text-brand-lime">{posts[0].cat}</span>
                <span className="h-px w-6 bg-white/20"></span>
                <span>{posts[0].date}</span>
                <span>·</span>
                <span>{posts[0].read}</span>
              </div>
              <div className="font-display text-[26px] lg:text-[32px] font-medium tracking-tight mt-4 leading-tight group-hover:text-brand-lime transition">
                {posts[0].title}
              </div>
            </div>
          </a>

          {posts.slice(1).map((p, i) => (
            <a
              key={i}
              href="#"
              className="group rounded-2xl border border-ink-900/10 bg-bone-50 hover:bg-white hover:border-ink-900/20 transition overflow-hidden flex flex-col reveal"
            >
              <div
                className="relative h-32 overflow-hidden"
                style={{ background: `linear-gradient(145deg, ${p.tone}33, ${p.tone}08)` }}
              >
                <div className="absolute inset-0 placeholder-stripe opacity-60"></div>
                <div className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.18em] uppercase text-ink-900/60 bg-bone-50/80 backdrop-blur rounded-full px-2.5 py-1">
                  {p.cat}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="font-display text-[17px] font-medium leading-snug group-hover:text-brand-blue transition">
                  {p.title}
                </div>
                <div className="mt-auto pt-4 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-ink-900/50">
                  <span>{p.date}</span>
                  <span>{p.read}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
