'use client';

import type { ReactNode } from 'react';
import { useReveal } from './primitives';

export default function RevealProvider({ children }: { children: ReactNode }) {
  useReveal();
  return <>{children}</>;
}
