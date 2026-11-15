'use client';

import * as React from 'react';

export function Card({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return <div className={`rounded-2xl bg-white p-4 pt-4 pb-5 shadow shadow-slate-100/80 ${className}`}>{children}</div>;
}
