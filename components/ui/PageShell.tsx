type PageShellProps = {
  children: React.ReactNode;
  hasBottomBar?: boolean;
};

export function PageShell({ children, hasBottomBar = false }: PageShellProps) {
  const shellClass = hasBottomBar
    ? 'mx-auto min-h-screen max-w-sm bg-slate-100 pb-24 text-slate-700'
    : 'mx-auto min-h-screen max-w-sm bg-slate-100 pb-8 text-slate-700';
  return (
    <main className={shellClass}>
      {children}
    </main>
  );
}
