'use client';

import * as React from 'react';

export function Card({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`rounded-xl bg-white p-4 shadow-md ${className ?? ""}`}>{children}</div>
  );
}
