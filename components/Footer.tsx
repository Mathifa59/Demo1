'use client';

import { Logo } from './primitives';

export default function Footer() {
  const cols: [string, string[]][] = [
    ['Producto', ['Jois Cam', 'Dashboard', 'Integraciones PLC', 'Precios', 'Ficha técnica']],
    ['Industria', ['Arándano', 'Uva de mesa', 'Palta', 'Mango', 'Cítricos']],
    ['Compañía', ['Nosotros', 'Blog', 'Casos de éxito', 'Carreras', 'Prensa']],
    ['Soporte', ['Centro de ayuda', 'Contacto', 'Estado del sistema', 'Política de privacidad']],
  ];

  return (
    <footer className="relative bg-bone-50 border-t border-ink-900/[0.08] pt-20 pb-10">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 text-[14px] text-ink-900/65 max-w-[320px] leading-relaxed">
              Inteligencia visual para agroexportación. Reducimos mermas y estandarizamos calidad en
              planta.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {['in', 'ig', 'wa'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="h-9 w-9 rounded-full border border-ink-900/10 hover:bg-ink-900 hover:text-bone-50 transition flex items-center justify-center text-[11px] font-mono tracking-wider uppercase"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {cols.map(([title, items]) => (
              <div key={title}>
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-900/50">
                  {title}
                </div>
                <ul className="mt-4 space-y-2.5">
                  {items.map((i) => (
                    <li key={i}>
                      <a href="#" className="text-[13.5px] text-ink-900/75 hover:text-ink-900">
                        {i}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-ink-900/[0.08] grid md:grid-cols-3 gap-6">
          {[
            ['Oficina', 'Av. Javier Prado Este 4200\nSantiago de Surco · Lima, Perú'],
            ['Correo', 'hola@sortiva.com\nventas@sortiva.com'],
            ['Teléfono / WhatsApp', '+51 994 000 000\n+51 994 000 001'],
          ].map(([k, v]) => (
            <div key={k}>
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-900/50">
                {k}
              </div>
              <div className="text-[13.5px] text-ink-900/80 mt-2 whitespace-pre-line leading-relaxed">
                {v}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-ink-900/[0.08] flex flex-col md:flex-row justify-between gap-3 font-mono text-[10.5px] tracking-[0.14em] uppercase text-ink-900/50">
          <div>© 2026 Sortiva · Lima, Perú</div>
          <div className="flex items-center gap-4">
            <span>Políticas</span>
            <span>Términos</span>
            <span>Cookies</span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-lime"></span>Todos los sistemas
              operativos
            </span>
          </div>
        </div>
      </div>

      <div className="mt-12 overflow-hidden">
        <div className="font-display font-semibold text-[min(20vw,280px)] leading-none tracking-tightest text-ink-900/[0.06] text-center whitespace-nowrap">
          SORTIVA
        </div>
      </div>
    </footer>
  );
}
