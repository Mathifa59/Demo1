'use client';

import { useEffect, useState } from 'react';
import { Logo, Button, ArrowIcon } from './primitives';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links: [string, string][] = [
    ['Producto', '#solucion'],
    ['Beneficios', '#beneficios'],
    ['Demo', '#demo'],
    ['Casos', '#casos'],
    ['Blog', '#blog'],
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-bone-50/80 backdrop-blur-xl border-b border-ink-900/[0.08]'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10 h-16 flex items-center justify-between">
        <a href="#top" className="shrink-0">
          <Logo dark={!scrolled} />
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className={`px-3.5 py-2 text-[13.5px] rounded-full transition ${
                scrolled
                  ? 'text-ink-900/75 hover:text-ink-900 hover:bg-ink-900/5'
                  : 'text-white/75 hover:text-white hover:bg-white/5'
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a
            href="#login"
            className={`text-[13.5px] px-3 py-2 transition ${
              scrolled ? 'text-ink-900/70 hover:text-ink-900' : 'text-white/70 hover:text-white'
            }`}
          >
            Ingresar
          </a>
          <Button size="sm" variant={scrolled ? 'primary' : 'lime'}>
            Agendar demo <ArrowIcon />
          </Button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className={`md:hidden p-2 -mr-2 ${scrolled ? 'text-ink-900' : 'text-white'}`}
          aria-label="Menu"
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M4 7h14M4 11h14M4 15h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-ink-900/[0.08] bg-bone-50">
          <div className="px-6 py-4 flex flex-col gap-1">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="py-2 text-[14px]"
              >
                {label}
              </a>
            ))}
            <Button size="sm" variant="primary" className="mt-2 self-start">
              Agendar demo <ArrowIcon />
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
