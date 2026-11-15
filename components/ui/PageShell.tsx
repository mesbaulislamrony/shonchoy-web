type PageShellProps = {
  children: React.ReactNode;
  hasBottomBar?: boolean;
};

export function PageShell({ children, hasBottomBar = false }: PageShellProps) {
  const shellClass = hasBottomBar
    ? 'mx-auto min-h-screen max-w-sm bg-slate-50 pb-24 text-slate-900'
    : 'mx-auto min-h-screen max-w-sm bg-slate-50 pb-8 text-slate-900';
  return (
    <main className={shellClass}>
      {children}
    </main>
  );
}
