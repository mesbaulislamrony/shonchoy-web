import * as React from 'react';

type FixedCTAProps = { children: React.ReactNode };

export function FixedCTA({ children }: FixedCTAProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 mx-auto max-w-sm border-t border-slate-300 bg-white p-4">
      {children}
    </div>
  );
}
