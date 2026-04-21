'use client';

import { useState } from 'react';
import type { InputHTMLAttributes, FormEvent } from 'react';
import { SectionLabel, Button, ArrowIcon, CheckIcon } from './primitives';

export default function CTA() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-ink-900 text-white py-24 lg:py-32"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-grid opacity-30"></div>
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full opacity-25"
          style={{ background: 'radial-gradient(closest-side, #004982, transparent 70%)' }}
        ></div>
        <div
          className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full opacity-25"
          style={{ background: 'radial-gradient(closest-side, #87bd2e, transparent 70%)' }}
        ></div>
      </div>

      <div className="relative mx-auto max-w-[1240px] px-6 lg:px-10 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 reveal">
          <SectionLabel idx="08" dark>
            Empecemos
          </SectionLabel>
          <h2 className="font-display font-semibold tracking-tightest text-[48px] lg:text-[84px] leading-[0.96] mt-5">
            Menos mermas.
            <br />
            <span className="text-brand-lime">Más rentabilidad.</span>
            <br />
            <span className="text-white/40">Cero desperdicio.</span>
          </h2>
          <p className="mt-8 text-[17px] text-white/70 max-w-[520px] leading-relaxed">
            Agenda una demo de 30 minutos. Te mostramos Jois Cam corriendo sobre un lote tuyo y
            armamos juntos el business case — sin compromiso.
          </p>

          <div className="mt-10 space-y-3 font-mono text-[12px] text-white/55">
            <div className="flex items-center gap-3">
              <span className="text-brand-lime">↳</span> Demo en español, en tu huso horario.
            </div>
            <div className="flex items-center gap-3">
              <span className="text-brand-lime">↳</span> Instalación en menos de 2 semanas.
            </div>
            <div className="flex items-center gap-3">
              <span className="text-brand-lime">↳</span> US$ 299 por línea · pago mensual.
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 reveal">
          <div className="rounded-2xl bg-white text-ink-900 p-8 lg:p-9 shadow-2xl">
            <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-900/50">
              Agendar demo
            </div>
            <div className="font-display text-[22px] font-medium mt-2">
              Hablemos con tu equipo de planta
            </div>

            {sent ? (
              <div className="mt-6 p-6 rounded-xl bg-brand-lime/15 border border-brand-lime/40">
                <CheckIcon className="text-brand-olive" />
                <div className="font-display text-[18px] font-medium mt-3">
                  Recibido. Te contactamos hoy mismo.
                </div>
                <div className="text-[13px] text-ink-900/60 mt-1">
                  Revisa tu correo — te enviamos el enlace del calendario.
                </div>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-6 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Nombre" placeholder="María Retamozo" />
                  <Field label="Empresa" placeholder="Valle Verde S.A." />
                </div>
                <Field label="Correo corporativo" type="email" placeholder="maria@valleverde.pe" />
                <div className="grid grid-cols-2 gap-3">
                  <Field label="País" placeholder="Perú" />
                  <Field label="Cultivo principal" placeholder="Arándano" />
                </div>
                <label className="block">
                  <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-ink-900/50 mb-1.5">
                    Líneas a cubrir
                  </div>
                  <select className="w-full px-4 py-3 rounded-xl border border-ink-900/10 bg-bone-50 text-[14px] focus:border-ink-900/40 outline-none">
                    <option>1–2 líneas</option>
                    <option>3–5 líneas</option>
                    <option>6+ líneas</option>
                  </select>
                </label>
                <Button variant="primary" size="lg" className="w-full mt-2" type="submit">
                  Agendar mi demo <ArrowIcon />
                </Button>
                <div className="text-[11px] text-ink-900/50 text-center pt-1">
                  Al enviar aceptas nuestra política de privacidad.
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const Field = ({
  label,
  ...rest
}: { label: string } & InputHTMLAttributes<HTMLInputElement>) => (
  <label className="block">
    <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-ink-900/50 mb-1.5">
      {label}
    </div>
    <input
      {...rest}
      className="w-full px-4 py-3 rounded-xl border border-ink-900/10 bg-bone-50 text-[14px] focus:border-ink-900/40 outline-none transition"
    />
  </label>
);
