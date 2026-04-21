'use client';

import { useEffect } from 'react';
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';

export const Logo = ({ dark = false, className = '' }: { dark?: boolean; className?: string }) => {
  const fg = dark ? '#fafaf7' : '#001a30';
  const accent = '#87bd2e';
  const blue = '#004982';
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
        <circle cx="14" cy="14" r="13" stroke={fg} strokeWidth="1.5" />
        <path
          d="M4 17 C 8 13, 12 13, 14 15 C 16 17, 20 17, 24 13"
          stroke={accent}
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="14" cy="10.5" r="2.2" fill={blue} />
        <circle cx="14" cy="10.5" r="0.9" fill={fg} />
      </svg>
      <div className="leading-none">
        <div
          className="font-display font-semibold text-[16px] tracking-tight"
          style={{ color: fg, letterSpacing: '0.02em' }}
        >
          SORTIVA
        </div>
        <div
          className="font-mono text-[9px] tracking-[0.18em] uppercase mt-1"
          style={{ color: dark ? 'rgba(250,250,247,0.55)' : 'rgba(0,26,48,0.55)' }}
        >
          Selección automatizada
        </div>
      </div>
    </div>
  );
};

export const Eyebrow = ({
  children,
  dark = false,
  accent = false,
}: {
  children: ReactNode;
  dark?: boolean;
  accent?: boolean;
}) => (
  <div
    className={`inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase ${
      dark ? 'text-white/60' : accent ? 'text-brand-olive' : 'text-ink-900/60'
    }`}
  >
    <span
      className={`h-1 w-1 rounded-full ${
        accent ? 'bg-brand-lime' : dark ? 'bg-white/50' : 'bg-ink-900/40'
      }`}
    ></span>
    {children}
  </div>
);

export const SectionLabel = ({
  idx,
  children,
  dark = false,
}: {
  idx: string;
  children: ReactNode;
  dark?: boolean;
}) => (
  <div
    className={`flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] uppercase ${
      dark ? 'text-white/55' : 'text-ink-900/55'
    }`}
  >
    <span className={dark ? 'text-brand-lime' : 'text-brand-olive'}>{idx}</span>
    <span className={`h-px w-8 ${dark ? 'bg-white/20' : 'bg-ink-900/20'}`}></span>
    <span>{children}</span>
  </div>
);

type Variant = 'primary' | 'lime' | 'ghost' | 'outline' | 'outlineDark';
type Size = 'sm' | 'md' | 'lg';

type ButtonBaseProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

type ButtonAsButton = ButtonBaseProps & { as?: 'button' } & ButtonHTMLAttributes<HTMLButtonElement>;
type ButtonAsAnchor = ButtonBaseProps & { as: 'a'; href?: string } & AnchorHTMLAttributes<HTMLAnchorElement>;

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  as = 'button',
  className = '',
  ...rest
}: ButtonAsButton | ButtonAsAnchor) => {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 rounded-full';
  const sizes: Record<Size, string> = {
    sm: 'px-4 py-2 text-[13px]',
    md: 'px-5 py-2.5 text-[14px]',
    lg: 'px-6 py-3.5 text-[15px]',
  };
  const variants: Record<Variant, string> = {
    primary: 'btn-primary',
    lime: 'btn-lime',
    ghost: 'btn-ghost',
    outline: 'border border-ink-900/15 hover:border-ink-900/30 text-ink-900',
    outlineDark: 'border border-white/20 hover:border-white/40 text-white',
  };
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (as === 'a') {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
};

export const ArrowIcon = ({ className = '' }: { className?: string }) => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className={className} aria-hidden>
    <path
      d="M3 7h8m0 0L7.5 3.5M11 7l-3.5 3.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CheckIcon = ({ className = '' }: { className?: string }) => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className={className} aria-hidden>
    <path
      d="M2.5 7.5l3 3 6-6.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const PlayIcon = ({ className = '' }: { className?: string }) => (
  <svg width="12" height="12" viewBox="0 0 12 12" className={className} aria-hidden>
    <path d="M3 2l7 4-7 4z" fill="currentColor" />
  </svg>
);

export const Card = ({
  children,
  dark = false,
  className = '',
}: {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) => (
  <div
    className={`rounded-2xl border ${
      dark ? 'bg-white/[0.03] border-white/10' : 'bg-white border-ink-900/[0.08]'
    } ${className}`}
  >
    {children}
  </div>
);

export const PhotoPlaceholder = ({
  label = 'product shot',
  dark = false,
  className = '',
  aspect = 'aspect-[4/3]',
}: {
  label?: string;
  dark?: boolean;
  className?: string;
  aspect?: string;
}) => (
  <div
    className={`${aspect} rounded-xl border ${
      dark
        ? 'border-white/10 placeholder-stripe-dark bg-white/[0.02]'
        : 'border-ink-900/10 placeholder-stripe bg-bone-100/40'
    } flex items-end p-4 ${className}`}
  >
    <span
      className={`font-mono text-[10px] tracking-[0.18em] uppercase ${
        dark ? 'text-white/50' : 'text-ink-900/50'
      }`}
    >
      ↳ {label}
    </span>
  </div>
);

export const FruitGlyph = ({
  type = 'apple',
  className = '',
}: {
  type?: 'apple' | 'lime' | 'berry' | 'mango' | 'grape';
  className?: string;
}) => {
  const colors: Record<string, string> = {
    apple: '#c73a3a',
    lime: '#87bd2e',
    berry: '#5a2b6b',
    mango: '#e08a1f',
    grape: '#3b2550',
  };
  const c = colors[type] || '#87bd2e';
  return (
    <svg viewBox="0 0 40 40" className={className}>
      <circle cx="20" cy="22" r="13" fill={c} />
      <path
        d="M20 9 c 1 -3, 4 -3, 5 -5"
        stroke="#3b5c26"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx="15" cy="18" rx="2.5" ry="1.2" fill="rgba(255,255,255,0.25)" />
    </svg>
  );
};

export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
